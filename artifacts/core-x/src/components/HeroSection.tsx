import React from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ShieldCheck, Cloud, Users, ArrowRight, Activity, TrendingUp, CheckCircle2 } from "lucide-react";

export default function HeroSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 300, damping: 24 },
    },
  };

  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-slate-900 min-h-screen flex items-center">
      {/* Background Gradients */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-1/2 -right-1/4 w-[1000px] h-[1000px] rounded-full bg-blue-600/20 blur-[120px]" />
        <div className="absolute -bottom-1/2 -left-1/4 w-[800px] h-[800px] rounded-full bg-indigo-600/20 blur-[100px]" />
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-cyan-500/10 blur-[80px]" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="lg:grid lg:grid-cols-12 lg:gap-16 items-center">
          
          {/* Text Content */}
          <motion.div 
            className="lg:col-span-6 text-center lg:text-left mb-16 lg:mb-0"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-6">
              <span className="flex h-2 w-2 rounded-full bg-blue-500"></span>
              Core X is now available globally
            </motion.div>
            
            <motion.h1 variants={itemVariants} className="text-5xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight leading-[1.1] mb-6">
              All-in-One Gym <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                Management Platform
              </span>
            </motion.h1>
            
            <motion.p variants={itemVariants} className="text-lg sm:text-xl text-slate-300 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Manage members, billing, attendance, classes, and grow your gym with Core X — the smartest way to run your fitness business.
            </motion.p>
            
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10">
              <Link href="/free-trial">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white w-full sm:w-auto h-14 px-8 text-base">
                  Start Free Trial <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/demo">
                <Button size="lg" variant="outline" className="border-slate-700 text-white hover:bg-slate-800 w-full sm:w-auto h-14 px-8 text-base">
                  Book Demo
                </Button>
              </Link>
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-wrap items-center justify-center lg:justify-start gap-6 text-sm text-slate-400 font-medium">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-blue-400" /> Secure & Reliable
              </div>
              <div className="flex items-center gap-2">
                <Cloud className="h-5 w-5 text-cyan-400" /> Cloud Based
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-indigo-400" /> Trusted by Gyms
              </div>
            </motion.div>
          </motion.div>

          {/* Visual/Mockup */}
          <motion.div 
            className="lg:col-span-6"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative rounded-2xl bg-slate-800/50 border border-slate-700 p-2 shadow-2xl backdrop-blur-sm overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/10 to-transparent pointer-events-none" />
              
              {/* Mockup Top Bar */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-slate-700/50 bg-slate-900/50 rounded-t-xl">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <div className="mx-auto bg-slate-800 text-slate-400 text-xs px-3 py-1 rounded-md">corex.app/dashboard</div>
              </div>

              {/* Mockup Content */}
              <div className="p-4 sm:p-6 bg-slate-900 rounded-b-xl grid gap-4">
                <div className="flex justify-between items-end mb-2">
                  <div>
                    <h3 className="text-white font-semibold">Dashboard Overview</h3>
                    <p className="text-slate-400 text-sm">Welcome back, Admin</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-green-400 bg-green-400/10 px-2 py-1 rounded">+12% this month</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2 bg-blue-500/20 rounded-lg">
                        <Users className="h-5 w-5 text-blue-400" />
                      </div>
                      <span className="text-slate-300 text-sm">Active Members</span>
                    </div>
                    <div className="text-2xl font-bold text-white mb-1">1,248</div>
                    <div className="text-xs text-slate-400 flex items-center gap-1">
                      <TrendingUp className="h-3 w-3 text-green-400" /> <span className="text-green-400">24 new</span> this week
                    </div>
                  </div>
                  <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2 bg-indigo-500/20 rounded-lg">
                        <Activity className="h-5 w-5 text-indigo-400" />
                      </div>
                      <span className="text-slate-300 text-sm">Monthly Revenue</span>
                    </div>
                    <div className="text-2xl font-bold text-white mb-1">$42.5k</div>
                    <div className="text-xs text-slate-400 flex items-center gap-1">
                      <TrendingUp className="h-3 w-3 text-green-400" /> <span className="text-green-400">8% up</span> vs last month
                    </div>
                  </div>
                </div>

                {/* Fake Chart area */}
                <div className="bg-slate-800 p-4 rounded-xl border border-slate-700 h-40 flex items-end gap-2 pt-8">
                  {[40, 70, 45, 90, 65, 85, 100].map((h, i) => (
                    <div key={i} className="flex-1 bg-gradient-to-t from-blue-600 to-cyan-400 rounded-t-sm" style={{ height: `${h}%`, opacity: 0.8 + (i * 0.05) }} />
                  ))}
                </div>

                {/* Recent Activity */}
                <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
                  <h4 className="text-sm font-medium text-slate-300 mb-3">Recent Signups</h4>
                  <div className="space-y-3">
                    {[1, 2].map((i) => (
                      <div key={i} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-xs font-bold text-white">
                            U{i}
                          </div>
                          <div>
                            <div className="text-sm text-white font-medium">New User {i}</div>
                            <div className="text-xs text-slate-400">Pro Plan • 2 mins ago</div>
                          </div>
                        </div>
                        <CheckCircle2 className="h-4 w-4 text-green-400" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
