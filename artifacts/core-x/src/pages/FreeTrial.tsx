import React, { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Shield } from "lucide-react";

export default function FreeTrial() {
  const benefits = [
    "Full access to all features",
    "No credit card required",
    "Setup in under 30 minutes",
    "Cancel anytime",
    "Dedicated onboarding support",
  ];

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center px-4 py-16 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full bg-blue-600/10 blur-[80px]" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-indigo-600/10 blur-[80px]" />
      </div>

      <div className="w-full max-w-5xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link href="/">
              <div className="inline-flex items-center gap-2 mb-8 cursor-pointer">
                <div className="w-9 h-9 bg-blue-600 rounded flex items-center justify-center">
                  <span className="text-white font-black text-xl leading-none">X</span>
                </div>
                <span className="font-black text-2xl text-white tracking-tight">Core X</span>
              </div>
            </Link>
            <h1 className="text-4xl font-black text-white mb-4 tracking-tight">
              14 Days Free.
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                No Strings Attached.
              </span>
            </h1>
            <p className="text-lg text-slate-400 mb-8 leading-relaxed">
              Experience the full power of Core X with zero commitment. Get your gym up and running in minutes.
            </p>
            <ul className="space-y-4">
              {benefits.map((b, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-300">
                  <CheckCircle2 className="h-5 w-5 text-blue-400 flex-shrink-0" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Right: form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-slate-800/60 border border-slate-700 rounded-2xl p-8 shadow-2xl backdrop-blur-sm">
              <h2 className="text-2xl font-black text-white mb-6">Start Your Free Trial</h2>
              <div className="space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-slate-300">First Name</Label>
                    <Input placeholder="Ahmed" className="bg-slate-900/50 border-slate-600 text-white placeholder:text-slate-500" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-slate-300">Last Name</Label>
                    <Input placeholder="Raza" className="bg-slate-900/50 border-slate-600 text-white placeholder:text-slate-500" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-slate-300">Work Email</Label>
                  <Input type="email" placeholder="ahmed@elitefitgym.com" className="bg-slate-900/50 border-slate-600 text-white placeholder:text-slate-500" />
                </div>
                <div className="space-y-2">
                  <Label className="text-slate-300">Gym Name</Label>
                  <Input placeholder="EliteFit Gym" className="bg-slate-900/50 border-slate-600 text-white placeholder:text-slate-500" />
                </div>
                <div className="space-y-2">
                  <Label className="text-slate-300">Phone Number</Label>
                  <Input type="tel" placeholder="+92 300 0000000" className="bg-slate-900/50 border-slate-600 text-white placeholder:text-slate-500" />
                </div>
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white h-12 font-semibold">
                  Start Free Trial <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
              <div className="flex items-center gap-2 mt-4 justify-center text-slate-500 text-xs">
                <Shield className="h-3 w-3" />
                No credit card required. Free for 14 days.
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
