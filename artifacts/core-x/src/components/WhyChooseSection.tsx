import React from "react";
import { motion } from "framer-motion";
import { Zap, Clock, TrendingUp, Heart, CheckCircle2, ShieldCheck } from "lucide-react";

export default function WhyChooseSection() {
  const reasons = [
    {
      title: "All-in-one gym system",
      description: "Replace 5 different tools with one unified platform.",
      icon: <Zap className="h-5 w-5 text-blue-600" />,
    },
    {
      title: "Mobile app included",
      description: "Branded experience for your members at no extra cost.",
      icon: <Heart className="h-5 w-5 text-blue-600" />,
    },
    {
      title: "Real-time analytics",
      description: "Make data-driven decisions with live dashboards.",
      icon: <TrendingUp className="h-5 w-5 text-blue-600" />,
    },
    {
      title: "Easy billing and attendance",
      description: "Automate the tedious tasks and reduce errors.",
      icon: <CheckCircle2 className="h-5 w-5 text-blue-600" />,
    },
    {
      title: "Faster operations",
      description: "Streamlined workflows designed for high-volume gyms.",
      icon: <Clock className="h-5 w-5 text-blue-600" />,
    },
    {
      title: "Better member experience",
      description: "Keep members engaged and improve retention rates.",
      icon: <ShieldCheck className="h-5 w-5 text-blue-600" />,
    },
  ];

  return (
    <section className="py-24 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          <div className="lg:w-1/3">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-6 tracking-tight">Why Choose Core X</h2>
            <p className="text-lg text-slate-600 mb-8">
              We built Core X because we were tired of clunky, outdated software. It's designed specifically for modern gym owners who demand excellence.
            </p>
            <div className="hidden lg:block relative p-6 bg-slate-900 rounded-2xl text-white">
              <div className="text-4xl font-black text-blue-400 mb-2">"</div>
              <p className="text-lg font-medium leading-snug mb-4">
                Core X is the unfair advantage we needed. It feels like software from the future compared to what we used before.
              </p>
              <p className="text-sm text-slate-400">Manager at IronWorks Gym</p>
            </div>
          </div>

          <div className="lg:w-2/3">
            <div className="grid sm:grid-cols-2 gap-x-8 gap-y-12">
              {reasons.map((reason, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="flex gap-4"
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center border border-blue-100">
                    {reason.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">{reason.title}</h3>
                    <p className="text-slate-600">{reason.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
