import React, { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { motion } from "framer-motion";
import { Calendar, CheckCircle2, ArrowRight, Users, BarChart3, Shield, Loader2 } from "lucide-react";
import { submitDemo } from "@/lib/leads";

export default function Demo() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    gymName: "",
    phone: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const update = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await submitDemo(form);
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  const highlights = [
    { icon: <Users className="h-5 w-5 text-blue-400" />, text: "See how member management works" },
    { icon: <BarChart3 className="h-5 w-5 text-blue-400" />, text: "Live dashboard walkthrough" },
    { icon: <Shield className="h-5 w-5 text-blue-400" />, text: "Q&A with our product team" },
  ];

  if (submitted) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center px-4 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-blue-600/10 blur-[80px]" />
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-md relative z-10"
        >
          <div className="w-24 h-24 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center mx-auto mb-8">
            <CheckCircle2 className="h-12 w-12 text-green-400" />
          </div>
          <h1 className="text-4xl font-black text-white mb-4">Demo Booked!</h1>
          <p className="text-slate-400 text-lg mb-2">
            We sent a confirmation to <span className="text-white">{form.email}</span>.
          </p>
          <p className="text-slate-400 text-sm mb-8">
            Our team will reach out within 24 hours to confirm your demo time.
          </p>
          <Link href="/">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white h-12 px-8">
              Back to Home
            </Button>
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center px-4 py-16 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full bg-blue-600/10 blur-[80px]" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-indigo-600/10 blur-[80px]" />
      </div>

      <div className="w-full max-w-5xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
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
              See Core X
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                In Action
              </span>
            </h1>
            <p className="text-lg text-slate-400 mb-8 leading-relaxed">
              Book a 30-minute personalized demo with our team. We'll show you exactly how Core X can work for your gym.
            </p>
            <div className="space-y-4">
              {highlights.map((h, i) => (
                <div key={i} className="flex items-center gap-3 text-slate-300">
                  {h.icon}
                  <span>{h.text}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <form
              onSubmit={handleSubmit}
              className="bg-slate-800/60 border border-slate-700 rounded-2xl p-8 shadow-2xl backdrop-blur-sm"
            >
              <h2 className="text-2xl font-black text-white mb-6">Book a Demo</h2>
              <div className="space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-slate-300">First Name</Label>
                    <Input required value={form.firstName} onChange={update("firstName")} placeholder="Ahmed" className="bg-slate-900/50 border-slate-600 text-white placeholder:text-slate-500" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-slate-300">Last Name</Label>
                    <Input required value={form.lastName} onChange={update("lastName")} placeholder="Raza" className="bg-slate-900/50 border-slate-600 text-white placeholder:text-slate-500" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-slate-300">Work Email</Label>
                  <Input required type="email" value={form.email} onChange={update("email")} placeholder="ahmed@gym.com" className="bg-slate-900/50 border-slate-600 text-white placeholder:text-slate-500" />
                </div>
                <div className="space-y-2">
                  <Label className="text-slate-300">Gym Name</Label>
                  <Input required value={form.gymName} onChange={update("gymName")} placeholder="EliteFit Gym" className="bg-slate-900/50 border-slate-600 text-white placeholder:text-slate-500" />
                </div>
                <div className="space-y-2">
                  <Label className="text-slate-300">Phone</Label>
                  <Input value={form.phone} onChange={update("phone")} placeholder="+92 300 0000000" className="bg-slate-900/50 border-slate-600 text-white placeholder:text-slate-500" />
                </div>
                {error && (
                  <div className="rounded-lg bg-red-500/10 border border-red-500/30 text-red-300 text-sm p-3">
                    {error}
                  </div>
                )}
                <Button type="submit" disabled={loading} className="w-full bg-blue-600 hover:bg-blue-700 text-white h-12 font-semibold">
                  {loading ? (
                    <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Submitting...</>
                  ) : (
                    <><Calendar className="mr-2 h-4 w-4" /> Book Demo <ArrowRight className="ml-2 h-4 w-4" /></>
                  )}
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
