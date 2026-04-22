import React from "react";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";

export default function TestimonialsSection() {
  const testimonials = [
    {
      name: "Ahmed Raza",
      role: "Owner",
      gym: "EliteFit Gym, Lahore",
      quote:
        "Core X transformed how we run our gym. Member management and billing used to take hours — now it's fully automated. I get reports in seconds that used to take me half a day to compile.",
      initials: "AR",
      color: "bg-blue-600",
    },
    {
      name: "Sarah Johnson",
      role: "Manager",
      gym: "PowerHouse Fitness, Dubai",
      quote:
        "The mobile app for members is a game changer. Members love tracking their workouts and booking classes from their phones. Our retention improved by 40% in the first quarter.",
      initials: "SJ",
      color: "bg-indigo-600",
    },
    {
      name: "Muhammad Ali",
      role: "Director",
      gym: "Champions Club, Karachi",
      quote:
        "Worth every rupee. The analytics alone helped us identify peak hours and optimize our class schedule. We increased revenue by 28% without adding a single new member.",
      initials: "MA",
      color: "bg-cyan-600",
    },
  ];

  return (
    <section className="py-24 bg-slate-900 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/3 w-[500px] h-[500px] rounded-full bg-blue-900/40 blur-[80px]" />
        <div className="absolute bottom-0 right-1/3 w-[400px] h-[400px] rounded-full bg-indigo-900/40 blur-[80px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4 tracking-tight">
            Trusted by Gym Owners
          </h2>
          <p className="text-lg text-slate-400">
            See what fitness professionals are saying about Core X.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className="relative bg-slate-800/60 border border-slate-700 rounded-2xl p-8 flex flex-col gap-6 hover:border-blue-500/40 transition-colors duration-300"
            >
              <Quote className="h-8 w-8 text-blue-500/40 absolute top-6 right-6" />

              <p className="text-slate-300 text-base leading-relaxed flex-1">
                "{t.quote}"
              </p>

              <div className="flex items-center gap-4 pt-4 border-t border-slate-700">
                <div
                  className={`w-12 h-12 rounded-full ${t.color} flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}
                >
                  {t.initials}
                </div>
                <div>
                  <div className="font-bold text-white text-sm">{t.name}</div>
                  <div className="text-slate-400 text-xs">
                    {t.role} · {t.gym}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
