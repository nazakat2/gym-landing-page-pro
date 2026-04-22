import React from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { CheckCircle2, ArrowRight, Shield, Clock, Zap, Ban, DollarSign } from "lucide-react";

export default function FreeTrialSection() {
  const benefits = [
    { icon: <Clock className="h-5 w-5 text-blue-400" />, text: "14-day free trial" },
    { icon: <Zap className="h-5 w-5 text-blue-400" />, text: "No setup hassle" },
    { icon: <CheckCircle2 className="h-5 w-5 text-blue-400" />, text: "Fast onboarding — live in 30 minutes" },
    { icon: <Ban className="h-5 w-5 text-blue-400" />, text: "Cancel anytime, no penalties" },
    { icon: <DollarSign className="h-5 w-5 text-blue-400" />, text: "No hidden fees, ever" },
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900" />
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full bg-blue-600/10 blur-[80px]" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full bg-indigo-600/10 blur-[80px]" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-8">
            <Shield className="h-4 w-4" />
            No credit card required
          </div>

          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight">
            Try Core X Free for{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
              14 Days
            </span>
          </h2>
          <p className="text-xl text-slate-300 mb-12 max-w-2xl mx-auto leading-relaxed">
            Get full access to all features. No commitment required. See why gym owners across the country trust Core X to run their business.
          </p>

          <div className="flex flex-wrap justify-center gap-6 mb-12">
            {benefits.map((benefit, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-2 text-slate-300"
              >
                {benefit.icon}
                <span className="text-sm font-medium">{benefit.text}</span>
              </motion.div>
            ))}
          </div>

          <Link href="/free-trial">
            <Button
              size="lg"
              className="bg-blue-600 hover:bg-blue-700 text-white h-14 px-10 text-lg font-semibold shadow-lg shadow-blue-900/40"
            >
              Start Your Free Trial <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
          <p className="mt-4 text-sm text-slate-500">No credit card required. Full access for 14 days.</p>
        </motion.div>
      </div>
    </section>
  );
}
