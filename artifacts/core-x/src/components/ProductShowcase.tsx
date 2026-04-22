import React from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

export default function ProductShowcase() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Admin Panel Feature */}
        <div className="lg:grid lg:grid-cols-2 gap-16 items-center mb-32">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-6 tracking-tight">The Ultimate Admin Panel</h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Take complete control of your facility with a dashboard that gives you real-time insights and lightning-fast workflows.
            </p>
            
            <ul className="space-y-4 mb-8">
              {["Dashboard analytics", "Members & Staff management", "Billing & Invoicing", "Inventory & POS", "Custom Reports"].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                  <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
                    <Check className="h-3.5 w-3.5" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            {/* Abstract background shape */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-blue-50 rounded-full blur-3xl -z-10" />
            
            {/* Dashboard Mockup */}
            <div className="bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden">
              <div className="flex items-center h-12 bg-slate-50 border-b border-slate-200 px-4">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-slate-300" />
                  <div className="w-3 h-3 rounded-full bg-slate-300" />
                  <div className="w-3 h-3 rounded-full bg-slate-300" />
                </div>
              </div>
              <div className="flex h-[400px]">
                {/* Sidebar */}
                <div className="w-48 bg-slate-900 p-4 flex flex-col gap-2">
                  <div className="h-6 w-24 bg-slate-800 rounded mb-4" />
                  {[1,2,3,4,5].map(i => (
                    <div key={i} className={`h-8 rounded ${i === 1 ? 'bg-blue-600' : 'bg-slate-800'}`} />
                  ))}
                </div>
                {/* Main Content */}
                <div className="flex-1 p-6 bg-slate-50">
                  <div className="flex justify-between mb-6">
                    <div className="h-6 w-32 bg-slate-200 rounded" />
                    <div className="h-8 w-8 bg-slate-200 rounded-full" />
                  </div>
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    {[1,2,3].map(i => (
                      <div key={i} className="bg-white p-4 rounded-lg shadow-sm border border-slate-100">
                        <div className="h-4 w-16 bg-slate-100 rounded mb-2" />
                        <div className="h-8 w-24 bg-slate-200 rounded" />
                      </div>
                    ))}
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-100 h-48 flex items-end gap-2">
                    {[...Array(12)].map((_, i) => (
                      <div key={i} className="flex-1 bg-blue-100 rounded-t" style={{ height: `${Math.max(20, Math.random() * 100)}%` }} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Mobile App Feature */}
        <div className="lg:grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-2 lg:order-1 relative"
          >
            {/* Abstract background shape */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[120%] bg-indigo-50 rounded-full blur-3xl -z-10" />
            
            {/* Phone Mockup */}
            <div className="mx-auto w-[280px] h-[580px] bg-slate-900 rounded-[3rem] p-3 shadow-2xl border-4 border-slate-800 relative">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-900 rounded-b-2xl z-20" />
              <div className="bg-white w-full h-full rounded-[2.25rem] overflow-hidden flex flex-col">
                {/* App Header */}
                <div className="bg-blue-600 text-white pt-12 pb-6 px-6 rounded-b-3xl">
                  <div className="flex justify-between items-center mb-6">
                    <div className="w-10 h-10 bg-white/20 rounded-full" />
                    <div className="w-8 h-8 bg-white/20 rounded-full" />
                  </div>
                  <div className="text-sm text-blue-100">Welcome back</div>
                  <div className="text-2xl font-bold">Alex Johnson</div>
                </div>
                {/* App Content */}
                <div className="flex-1 p-6 space-y-6 bg-slate-50">
                  <div className="bg-white p-4 rounded-2xl shadow-sm">
                    <div className="flex justify-between items-center mb-2">
                      <div className="text-sm font-semibold">Today's Class</div>
                      <div className="text-xs text-blue-600 font-medium">18:00</div>
                    </div>
                    <div className="text-xs text-slate-500 mb-3">HIIT Bootcamp with Sarah</div>
                    <div className="h-10 bg-slate-100 rounded-xl flex items-center justify-center text-sm font-medium text-slate-500">Booked</div>
                  </div>
                  
                  <div>
                    <div className="text-sm font-semibold mb-3">Weekly Progress</div>
                    <div className="flex justify-between gap-2">
                      {['M','T','W','T','F','S','S'].map((day, i) => (
                        <div key={i} className="flex flex-col items-center gap-2">
                          <div className={`w-8 h-12 rounded-full ${i < 3 ? 'bg-blue-600' : 'bg-slate-200'}`} />
                          <div className="text-[10px] text-slate-400">{day}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-1 lg:order-2 mb-16 lg:mb-0"
          >
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-6 tracking-tight">Member Mobile App</h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Give your members a premium experience. They can book classes, track their progress, and stay engaged from anywhere.
            </p>
            
            <ul className="space-y-4 mb-8">
              {["Membership status tracking", "Workout & Diet plans", "Class booking & scheduling", "Progress tracking", "Push Notifications"].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                  <div className="w-6 h-6 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 flex-shrink-0">
                    <Check className="h-3.5 w-3.5" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
