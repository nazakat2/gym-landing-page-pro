import React from "react";
import { motion } from "framer-motion";
import { Users, CalendarCheck, CreditCard, ShoppingBag, BarChart3, Smartphone } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function FeaturesSection() {
  const features = [
    {
      title: "Member Management",
      description: "Complete profiles, membership status, progress tracking, and communication history in one place.",
      icon: <Users className="h-6 w-6" />,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      title: "Attendance Tracking",
      description: "Quick check-ins using QR codes, biometrics, or manual entry. Monitor peak hours easily.",
      icon: <CalendarCheck className="h-6 w-6" />,
      color: "text-indigo-600",
      bgColor: "bg-indigo-100",
    },
    {
      title: "Billing & Invoices",
      description: "Automated recurring payments, custom invoicing, and payment reminders. Never miss a due date.",
      icon: <CreditCard className="h-6 w-6" />,
      color: "text-emerald-600",
      bgColor: "bg-emerald-100",
    },
    {
      title: "POS & Sales",
      description: "Sell supplements, gear, and day passes directly. Manage inventory with low-stock alerts.",
      icon: <ShoppingBag className="h-6 w-6" />,
      color: "text-orange-600",
      bgColor: "bg-orange-100",
    },
    {
      title: "Reports & Analytics",
      description: "Deep insights into revenue, member retention, popular classes, and overall business health.",
      icon: <BarChart3 className="h-6 w-6" />,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
    },
    {
      title: "Member Mobile App",
      description: "A dedicated app for your members to book classes, track workouts, and manage their subscription.",
      icon: <Smartphone className="h-6 w-6" />,
      color: "text-cyan-600",
      bgColor: "bg-cyan-100",
    },
  ];

  return (
    <section id="features" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 tracking-tight">Everything Your Gym Needs</h2>
          <p className="text-lg text-slate-600">
            A comprehensive suite of tools designed to handle the heavy lifting of gym management, so you can focus on your members.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Card className="h-full border-slate-200 shadow-sm hover:shadow-md transition-shadow duration-300 group cursor-default">
                <CardHeader>
                  <div className={`w-12 h-12 rounded-xl ${feature.bgColor} ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    {feature.icon}
                  </div>
                  <CardTitle className="text-xl text-slate-900">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-slate-600 text-base leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
