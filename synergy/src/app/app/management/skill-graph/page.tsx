"use client";

import { useEffect, useRef } from "react";
import * as d3 from "d3";
import { nodes as rawNodes, edges as rawEdges } from "@/mock/skillGraph";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { ZoomIn, ZoomOut, Maximize } from "lucide-react";

export default function SkillGraphPage() {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    // Deep copy to prevent mutating the original
    const nodes = rawNodes.map(d => Object.assign({}, d));
    const links = rawEdges.map(d => Object.assign({}, d));

    const width = 800;
    const height = 600;

    d3.select(svgRef.current).selectAll("*").remove();

    const svg = d3.select(svgRef.current)
      .attr("viewBox", [0, 0, width, height]);

    // Zoom setup
    const zoomGroup = svg.append("g");
    
    const zoom = d3.zoom()
      .scaleExtent([0.5, 3])
      .on("zoom", (event) => {
        zoomGroup.attr("transform", event.transform);
      });

    svg.call(zoom as any);

    // Filter backdrop for the glow effect
    const defs = svg.append("defs");
    const filter = defs.append("filter")
      .attr("id", "glow")
      .attr("x", "-20%")
      .attr("y", "-20%")
      .attr("width", "140%")
      .attr("height", "140%");
    
    filter.append("feGaussianBlur")
      .attr("stdDeviation", "3")
      .attr("result", "blur");
    
    const feMerge = filter.append("feMerge");
    feMerge.append("feMergeNode").attr("in", "blur");
    feMerge.append("feMergeNode").attr("in", "SourceGraphic");

    // Simulation
    const simulation = d3.forceSimulation(nodes as any)
      .force("link", d3.forceLink(links).id((d: any) => d.id).distance(120))
      .force("charge", d3.forceManyBody().strength(-400))
      .force("center", d3.forceCenter(width / 2, height / 2))
      .force("collide", d3.forceCollide().radius((d: any) => d.radius + 15));

    // Links container
    const link = zoomGroup.append("g")
      .selectAll("line")
      .data(links)
      .join("line")
      .attr("class", "graph-link")
      .attr("stroke", "#3E3E3E")
      .attr("stroke-opacity", 0.6)
      .attr("stroke-width", (d: any) => Math.max(1, Math.sqrt(d.value)));

    // Nodes container
    const node = zoomGroup.append("g")
      .attr("stroke", "#131313")
      .attr("stroke-width", 2)
      .selectAll("circle")
      .data(nodes)
      .join("circle")
      .attr("class", "graph-node cursor-pointer transition-colors")
      .attr("r", (d: any) => d.radius)
      // Skill: Gold, Student: Teal
      .attr("fill", (d: any) => d.group === "skill" ? "#D4A373" : "#6B9080")
      .call(drag(simulation) as any)
      .on("click", handleNodeClick)
      .on("mouseover", function() {
        d3.select(this as SVGElement).attr("stroke", "#ffffff").attr("stroke-width", 3);
      })
      .on("mouseout", function() {
        d3.select(this as SVGElement).attr("stroke", "#131313").attr("stroke-width", 2);
      });

    // Labels
    const label = zoomGroup.append("g")
      .selectAll("text")
      .data(nodes)
      .join("text")
      .attr("dx", 14)
      .attr("dy", ".35em")
      .attr("font-size", "11px")
      .attr("fill", "#A3A3A3")
      .attr("font-weight", 600)
      .attr("font-family", "Inter, sans-serif")
      .style("pointer-events", "none")
      .text((d: any) => d.id);

    // Wavy Animation Function
    function handleNodeClick(this: any, event: any, d: any) {
      // Find all interconnected links
      const connectedLinks = link.filter((l: any) => l.source.id === d.id || l.target.id === d.id);
      
      const connectedNodeIds = new Set();
      connectedLinks.each(function(l: any) {
         connectedNodeIds.add(l.source.id);
         connectedNodeIds.add(l.target.id);
      });

      // Highlight the links temporarily without electric shock
      connectedLinks
         .transition()
         .duration(300)
         .attr("stroke", "#D4A373")
         .attr("stroke-opacity", 1)
         .attr("stroke-width", (l: any) => Math.max(2, Math.sqrt(l.value) * 1.5))
         .transition()
         .duration(1500)
         .attr("stroke", "#3E3E3E")
         .attr("stroke-opacity", 0.6)
         .attr("stroke-width", (l: any) => Math.max(1, Math.sqrt(l.value)));

      // Wave the connected nodes
      node.filter((n: any) => connectedNodeIds.has(n.id))
        .transition()
        .duration(150)
        .attr("transform", "translate(0, -12)")
        .attr("r", (n: any) => n.radius + 3)
        .transition()
        .duration(150)
        .attr("transform", "translate(0, 8)")
        .attr("r", (n: any) => n.radius - 1)
        .transition()
        .duration(150)
        .attr("transform", "translate(0, -4)")
        .attr("r", (n: any) => n.radius + 1)
        .transition()
        .duration(150)
        .attr("transform", "translate(0, 0)")
        .attr("r", (n: any) => n.radius);

      // Wave the labels
      label.filter((n: any) => connectedNodeIds.has(n.id))
        .transition()
        .duration(150)
        .attr("transform", "translate(0, -12)")
        .transition()
        .duration(150)
        .attr("transform", "translate(0, 8)")
        .transition()
        .duration(150)
        .attr("transform", "translate(0, -4)")
        .transition()
        .duration(150)
        .attr("transform", "translate(0, 0)");

      // Flash and wave the actual clicked node
      d3.select(this as SVGElement)
        .style("filter", "url(#glow)")
        .attr("fill", "#ffffff")
        .transition()
        .duration(150)
        .attr("transform", "translate(0, -15)")
        .attr("r", d.radius + 6)
        .transition()
        .duration(150)
        .attr("transform", "translate(0, 10)")
        .attr("r", d.radius - 2)
        .transition()
        .duration(150)
        .attr("transform", "translate(0, -5)")
        .attr("r", d.radius + 2)
        .transition()
        .duration(150)
        .attr("transform", "translate(0, 0)")
        .attr("r", d.radius)
        .transition()
        .duration(300)
        .attr("fill", d.group === "skill" ? "#D4A373" : "#6B9080")
        .style("filter", null);
    }

    simulation.on("tick", () => {
      link
        .attr("x1", (d: any) => d.source.x)
        .attr("y1", (d: any) => d.source.y)
        .attr("x2", (d: any) => d.target.x)
        .attr("y2", (d: any) => d.target.y);

      node
        .attr("cx", (d: any) => d.x)
        .attr("cy", (d: any) => d.y);

      label
        .attr("x", (d: any) => d.x + (d.radius / 2))
        .attr("y", (d: any) => d.y);
    });

    function drag(simulation: any) {
      function dragstarted(event: any) {
        if (!event.active) simulation.alphaTarget(0.3).restart();
        event.subject.fx = event.subject.x;
        event.subject.fy = event.subject.y;
      }
      
      function dragged(event: any) {
        event.subject.fx = event.x;
        event.subject.fy = event.y;
      }
      
      function dragended(event: any) {
        if (!event.active) simulation.alphaTarget(0);
        event.subject.fx = null;
        event.subject.fy = null;
      }
      
      return d3.drag()
        .on("start", dragstarted)
        .on("drag", dragged)
        .on("end", dragended);
    }

    return () => {
      simulation.stop();
    };
  }, []);

  return (
    <div className="space-y-6">
       <div className="flex justify-between items-end">
         <div>
           <h1 className="text-3xl font-display font-bold text-text-primary mb-2 tracking-tight">University Skill Graph</h1>
           <p className="text-muted font-medium">Interactive node-edge mapping of skills verified vs. students. Drag to organize, click nodes for power flow, scroll to zoom.</p>
         </div>
       </div>

       <Card className="glass-card p-6 relative bg-obsidian-900 border-obsidian-750/50 shadow-[0_8px_32px_rgba(0,0,0,0.4)] min-h-[600px] flex flex-col">
          {/* Legend and Controls */}
          <div className="absolute top-6 left-6 right-6 flex justify-between gap-3 z-10 pointer-events-none">
             
             {/* Legend */}
             <div className="bg-obsidian-800/80 p-3 rounded-xl border border-obsidian-750/50 shadow-lg backdrop-blur flex gap-4 pointer-events-auto">
                <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-muted hover:text-gold transition-colors cursor-default">
                   <span className="w-3 h-3 rounded-full bg-gold inline-block shadow-[0_0_8px_rgba(212,163,115,0.5)]"></span> Skills
                </div>
                <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-muted hover:text-teal transition-colors cursor-default">
                   <span className="w-3 h-3 rounded-full bg-teal inline-block shadow-[0_0_8px_rgba(107,144,128,0.5)]"></span> Students
                </div>
             </div>
             
             {/* Instruction pill */}
             <div className="bg-gold/10 text-gold border border-gold/20 p-3 rounded-xl shadow-lg backdrop-blur flex items-center gap-2 pointer-events-auto">
               <span className="text-[11px] font-bold uppercase tracking-wider flex items-center gap-2">
                 <Maximize className="w-3.5 h-3.5" /> Scroll to Pan/Zoom
               </span>
             </div>
          </div>
          
          <div className="flex-1 w-full flex items-center justify-center overflow-hidden rounded-xl border border-obsidian-800 bg-[#121212]/50 shadow-inner group">
             {/* Empty graph state handling */}
            <svg ref={svgRef} className="w-full h-full cursor-grab active:cursor-grabbing transition-colors group-hover:bg-[#121212]" style={{ minHeight: '600px' }}></svg>
          </div>
       </Card>
    </div>
  );
}

