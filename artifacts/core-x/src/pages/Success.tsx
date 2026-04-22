import React, { useEffect, useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { CheckCircle2, LayoutDashboard, Loader2 } from "lucide-react";
import { getSession } from "@/lib/stripe";

type SessionInfo = Awaited<ReturnType<typeof getSession>>;

export default function Success() {
  const [session, setSession] = useState<SessionInfo | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("session_id");
    if (!id) {
      setLoading(false);
      return;
    }
    getSession(id)
      .then(setSession)
      .catch(() => undefined)
      .finally(() => setLoading(false));
  }, []);

  const planLabel = session?.metadata?.plan
    ? session.metadata.plan.charAt(0).toUpperCase() + session.metadata.plan.slice(1)
    : null;
  const intervalLabel = session?.metadata?.interval === "year" ? "Yearly" : "Monthly";
  const amount =
    session?.amount_total != null && session.currency
      ? `${session.currency.toUpperCase()} ${(session.amount_total / 100).toLocaleString()}`
      : null;

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center px-4 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-green-600/10 blur-[80px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-lg relative z-10"
      >
        <div className="w-24 h-24 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center mx-auto mb-8">
          <CheckCircle2 className="h-12 w-12 text-green-400" />
        </div>
        <h1 className="text-4xl font-black text-white mb-4">Payment Successful!</h1>
        <p className="text-slate-400 text-lg mb-6 leading-relaxed">
          Your Core X subscription is now active. Welcome aboard — let's get your gym running at full power.
        </p>

        {loading && (
          <div className="flex justify-center text-slate-400 mb-6">
            <Loader2 className="h-5 w-5 animate-spin" />
          </div>
        )}

        {!loading && planLabel && (
          <div className="mb-8 inline-block rounded-xl border border-slate-700 bg-slate-800/50 px-6 py-4 text-left">
            <div className="text-xs uppercase tracking-wider text-slate-500 mb-2">Subscription Details</div>
            <div className="text-white font-semibold">Core X — {planLabel}</div>
            <div className="text-slate-400 text-sm">{intervalLabel} billing</div>
            {amount && <div className="text-slate-300 text-sm mt-1">{amount}</div>}
            {session?.customer_email && (
              <div className="text-slate-500 text-xs mt-2">{session.customer_email}</div>
            )}
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/signup">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white h-12 px-8">
              <LayoutDashboard className="mr-2 h-4 w-4" /> Go to Dashboard
            </Button>
          </Link>
          <Link href="/">
            <Button variant="outline" className="border-slate-700 text-white hover:bg-slate-800 h-12 px-8">
              Back to Home
            </Button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
