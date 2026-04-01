"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export default function SignupPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const router = useRouter();

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    
    // Auto redirect to login after a few seconds
    setTimeout(() => {
      router.push("/login");
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-obsidian-900 flex flex-col justify-center items-center p-6 relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-gold/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-teal/5 rounded-full blur-[120px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-md z-10"
      >
        <Link href="/" className="flex items-center gap-3 mb-10 justify-center group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold to-gold-deep flex items-center justify-center shadow-[0_0_20px_rgba(212,163,115,0.3)] group-hover:gold-glow transition-all">
            <span className="text-obsidian-900 font-bold text-xl">S</span>
          </div>
          <span className="text-2xl font-bold text-text-primary tracking-tight">
            Synergy
          </span>
        </Link>

        {isSubmitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <Card className="glass-card p-10 text-center border border-gold/30 !bg-gold/5">
              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", delay: 0.2 }}
                className="w-16 h-16 bg-gold/10 border border-gold/20 rounded-full flex items-center justify-center mx-auto mb-6 text-gold shadow-[0_0_20px_rgba(212,163,115,0.2)]"
              >
                <CheckCircle2 className="w-8 h-8" />
              </motion.div>
              <h2 className="text-2xl font-display font-semibold text-text-primary mb-2">Application Received</h2>
              <p className="text-muted font-medium mb-6 relative">
                You're officially on the waitlist. We'll send you an email when a spot opens up.
              </p>
              <p className="text-[10px] text-muted uppercase tracking-widest font-bold">Redirecting to login...</p>
            </Card>
          </motion.div>
        ) : (
          <Card className="glass-card p-8 relative overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.6)]">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-teal via-gold to-teal" />
            
            <div className="text-center mb-8">
              <h1 className="text-2xl font-display font-semibold text-text-primary mb-2 tracking-tight">Create Account</h1>
              <p className="text-muted text-sm font-medium">Select your role to begin the onboarding process.</p>
            </div>

            <div className="space-y-4">
              <Link href="/signup/student" className="block">
                <Button variant="outline" fullWidth className="h-auto py-4 flex flex-col items-center justify-center gap-1.5 group hover:border-gold hover:gold-glow hover:bg-gold/5 transition-all">
                  <span className="font-semibold text-lg text-text-primary group-hover:text-gold transition-colors">Student</span>
                  <span className="text-xs text-muted font-medium">Track skills & request mentorship</span>
                </Button>
              </Link>
              <Link href="/signup/faculty" className="block">
                <Button variant="outline" fullWidth className="h-auto py-4 flex flex-col items-center justify-center gap-1.5 group hover:border-teal hover:bg-teal/5 transition-all shadow-none hover:shadow-[0_0_15px_rgba(107,144,128,0.2)] border-obsidian-750/50">
                  <span className="font-semibold text-lg text-text-primary group-hover:text-teal transition-colors">Faculty Advisor</span>
                  <span className="text-xs text-muted font-medium">Verify students & mentor matches</span>
                </Button>
              </Link>
              <Link href="/signup/management" className="block">
                <Button variant="outline" fullWidth className="h-auto py-4 flex flex-col items-center justify-center gap-1.5 group hover:border-text-primary hover:bg-obsidian-800 transition-all border-obsidian-750/50">
                  <span className="font-semibold text-lg text-text-primary transition-colors">Management</span>
                  <span className="text-xs text-muted font-medium">Approve faculty & view analytics</span>
                </Button>
              </Link>
            </div>

            <div className="mt-8 pt-6 border-t border-obsidian-750/50 text-center">
              <p className="text-sm text-muted">
                Already have an account?{" "}
                <Link href="/login" className="text-gold hover:text-gold-soft transition-colors font-medium">
                  Log in
                </Link>
              </p>
            </div>
          </Card>
        )}
      </motion.div>
    </div>
  );
}
