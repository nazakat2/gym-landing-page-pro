import React from "react";
import { motion } from "framer-motion";
import { UserPlus, Mail, Building2, CreditCard, LayoutDashboard } from "lucide-react";

export default function OnboardingSteps() {
  const steps = [
    {
      step: 1,
      title: "Create Account",
      description: "Sign up with your email in under a minute. No credit card needed.",
      icon: <UserPlus className="h-6 w-6" />,
    },
    {
      step: 2,
      title: "Verify Email",
      description: "Confirm your email address to secure your account.",
      icon: <Mail className="h-6 w-6" />,
    },
    {
      step: 3,
      title: "Add Gym Details",
      description: "Enter your gym name, location, and basic information.",
      icon: <Building2 className="h-6 w-6" />,
    },
    {
      step: 4,
      title: "Choose a Plan",
      description: "Select the plan that fits your gym size. Start free for 14 days.",
      icon: <CreditCard className="h-6 w-6" />,
    },
    {
      step: 5,
      title: "Access Dashboard",
      description: "You're live. Start managing members, billing, and more.",
      icon: <LayoutDashboard className="h-6 w-6" />,
    },
  ];

  return (
    <section className="py-24 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 tracking-tight">
            Get Started in Minutes
          </h2>
          <p className="text-lg text-slate-600">
            Our guided onboarding gets your gym up and running faster than you'd expect.
          </p>
        </div>

        <div className="relative">
          {/* Connecting line */}
          <div className="hidden lg:block absolute top-14 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-blue-200 to-transparent mx-24" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.5 }}
                className="flex flex-col items-center text-center"
              >
                <div className="relative mb-6">
                  <div className="w-28 h-28 rounded-full bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-blue-100 flex items-center justify-center shadow-sm">
                    <div className="w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center text-white">
                      {step.icon}
                    </div>
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-slate-900 text-white text-xs font-black flex items-center justify-center border-2 border-white shadow">
                    {step.step}
                  </div>
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{step.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
