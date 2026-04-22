import React, { useState } from "react";
import { Link } from "wouter";
import { Check, Loader2 } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { startCheckout, type PlanKey } from "@/lib/stripe";

export default function PricingSection() {
  const [isYearly, setIsYearly] = useState(true);
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSubscribe(planKey: PlanKey) {
    setError(null);
    setLoadingPlan(planKey);
    try {
      await startCheckout(planKey, isYearly ? "year" : "month");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not start checkout.");
      setLoadingPlan(null);
    }
  }

  const plans = [
    {
      name: "Starter",
      planKey: "starter" as const,
      description: "For small setups just getting started.",
      monthlyPrice: 12000,
      yearlyPrice: 9600,
      features: [
        "Member Management",
        "Attendance Tracking",
        "Billing & Invoices",
        "Basic Reports",
        "Admin Panel",
        "Up to 300 members"
      ],
      cta: "Get Started",
      popular: false
    },
    {
      name: "Growth",
      planKey: "growth" as const,
      description: "For growing gyms that need more power.",
      monthlyPrice: 25000,
      yearlyPrice: 20000,
      features: [
        "Everything in Starter",
        "POS & Sales",
        "Inventory Management",
        "Employee Management",
        "Workout & Diet Plans",
        "Member Mobile App",
        "Up to 1000 members"
      ],
      cta: "Start Free Trial",
      popular: true
    },
    {
      name: "Pro",
      planKey: "pro" as const,
      description: "For established gyms scaling up.",
      monthlyPrice: 45000,
      yearlyPrice: 36000,
      features: [
        "Everything in Growth",
        "Advanced Analytics",
        "PDF Custom Reports",
        "Admin Roles & Permissions",
        "Priority Support",
        "Custom Branding",
        "Unlimited members"
      ],
      cta: "Get Started",
      popular: false
    },
    {
      name: "Enterprise",
      planKey: null,
      description: "For multi-branch gym chains.",
      monthlyPrice: "Custom",
      yearlyPrice: "Custom",
      features: [
        "Multi-branch Support",
        "Custom Integrations",
        "Dedicated Account Manager",
        "Custom Onboarding",
        "SLA Support Guarantee"
      ],
      cta: "Contact Sales",
      popular: false
    }
  ];

  return (
    <section id="pricing" className="py-24 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 tracking-tight">Simple, Transparent Pricing</h2>
          <p className="text-lg text-slate-600 mb-8">
            Choose the plan that fits your gym's size and needs. No hidden fees.
          </p>
          
          <div className="flex items-center justify-center gap-4">
            <span className={`text-sm font-medium ${!isYearly ? 'text-slate-900' : 'text-slate-500'}`}>Monthly</span>
            <Switch 
              checked={isYearly} 
              onCheckedChange={setIsYearly} 
              className="data-[state=checked]:bg-blue-600"
            />
            <span className={`text-sm font-medium flex items-center gap-2 ${isYearly ? 'text-slate-900' : 'text-slate-500'}`}>
              Yearly <Badge variant="secondary" className="bg-blue-100 text-blue-700 hover:bg-blue-100">Save ~20%</Badge>
            </span>
          </div>
        </div>

        {error && (
          <div className="max-w-2xl mx-auto mb-8 p-4 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm text-center">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {plans.map((plan, index) => (
            <Card 
              key={index} 
              className={`relative flex flex-col h-full ${plan.popular ? 'border-blue-600 shadow-lg scale-105 z-10' : 'border-slate-200'}`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <span className="bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    Most Popular
                  </span>
                </div>
              )}
              
              <CardHeader>
                <h3 className="text-2xl font-bold text-slate-900">{plan.name}</h3>
                <p className="text-sm text-slate-500 h-10">{plan.description}</p>
                <div className="mt-4 flex items-baseline text-slate-900">
                  {typeof plan.monthlyPrice === 'number' ? (
                    <>
                      <span className="text-sm font-semibold tracking-wide mr-1">PKR</span>
                      <span className="text-4xl font-black tracking-tight">
                        {isYearly ? plan.yearlyPrice.toLocaleString() : plan.monthlyPrice.toLocaleString()}
                      </span>
                      <span className="ml-1 text-slate-500 font-medium">/mo</span>
                    </>
                  ) : (
                    <span className="text-4xl font-black tracking-tight">{plan.monthlyPrice}</span>
                  )}
                </div>
                {typeof plan.monthlyPrice === 'number' && (
                  <div className="text-xs text-slate-400 mt-1">
                    {isYearly ? 'Billed annually' : 'Billed monthly'}
                  </div>
                )}
              </CardHeader>
              
              <CardContent className="flex-1">
                <ul className="space-y-4 mt-4">
                  {plan.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex gap-3 text-sm text-slate-700">
                      <Check className={`h-5 w-5 flex-shrink-0 ${plan.popular ? 'text-blue-600' : 'text-slate-400'}`} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              
              <CardFooter>
                {plan.planKey ? (
                  <Button
                    onClick={() => handleSubscribe(plan.planKey as PlanKey)}
                    disabled={loadingPlan !== null}
                    className={`w-full font-semibold ${plan.popular ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-slate-100 hover:bg-slate-200 text-slate-900'}`}
                    variant={plan.popular ? "default" : "secondary"}
                  >
                    {loadingPlan === plan.planKey ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Redirecting...
                      </>
                    ) : (
                      plan.cta
                    )}
                  </Button>
                ) : (
                  <Link href="/demo" className="w-full">
                    <Button
                      className="w-full font-semibold bg-slate-100 hover:bg-slate-200 text-slate-900"
                      variant="secondary"
                    >
                      {plan.cta}
                    </Button>
                  </Link>
                )}
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
