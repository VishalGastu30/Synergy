import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from "recharts";

interface SkillData {
  subject: string;
  A: number;
  fullMark: number;
}

interface SkillRadarChartProps {
  data: SkillData[];
  height?: number;
}

export function SkillRadarChart({ data, height = 300 }: SkillRadarChartProps) {
  return (
    <div style={{ width: "100%", height }}>
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
          <PolarGrid stroke="#232323" strokeWidth={1} />
          <PolarAngleAxis 
            dataKey="subject" 
            tick={{ fill: '#94A3B8', fontSize: 11, fontWeight: 500, letterSpacing: '0.05em' }} 
          />
          <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'rgba(28, 28, 28, 0.8)', // Obsidian 800
              borderColor: 'rgba(212, 163, 115, 0.2)', // Gold
              borderRadius: '8px',
              color: '#F8FAFC',
              backdropFilter: 'blur(12px)',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.37)'
            }} 
            itemStyle={{ color: '#D4A373', fontWeight: 600 }}
          />
          <Radar
            name="Skill Proficiency"
            dataKey="A"
            stroke="#D4A373"
            strokeWidth={2}
            fill="#D4A373"
            fillOpacity={0.15}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
