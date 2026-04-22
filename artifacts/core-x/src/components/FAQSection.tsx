import React from "react";
import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function FAQSection() {
  const faqs = [
    {
      question: "Do you offer a free trial?",
      answer:
        "Yes! Core X offers a full 14-day free trial with complete access to all features. No credit card required. You can start managing your gym immediately and only subscribe when you're confident it's the right fit.",
    },
    {
      question: "Is the mobile app included?",
      answer:
        "The Member Mobile App is included in the Growth plan and above. Members can download it to book classes, view workout and diet plans, track their progress, and receive push notifications — all branded to your gym.",
    },
    {
      question: "Can I change my subscription plan later?",
      answer:
        "Absolutely. You can upgrade or downgrade your plan at any time from the billing settings. Upgrades take effect immediately, and downgrades apply at the end of your current billing cycle. No penalties or hidden charges.",
    },
    {
      question: "Does Core X support multiple branches?",
      answer:
        "Multi-branch support is available on the Enterprise plan. You can manage all your locations from a single admin panel, with branch-level reporting and staff permissions. Contact our sales team to learn more.",
    },
    {
      question: "Is the setup difficult?",
      answer:
        "Not at all. Our onboarding wizard walks you through every step — from adding your gym details to importing existing member data. Most gyms are fully set up and running within 30 minutes. Our support team is available if you need any help.",
    },
    {
      question: "Do you support custom branding?",
      answer:
        "Yes. Custom branding — including your logo, colors, and domain — is available on the Pro plan and above. This applies to both the admin panel and the Member Mobile App, giving your members a fully branded experience.",
    },
  ];

  return (
    <section id="faq" className="py-24 bg-slate-50 border-t border-slate-100">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-slate-600">
            Everything you need to know about Core X.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="bg-white border border-slate-200 rounded-xl px-6 shadow-sm data-[state=open]:border-blue-200 data-[state=open]:shadow-md transition-all duration-200"
              >
                <AccordionTrigger className="text-left font-bold text-slate-900 hover:no-underline py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-slate-600 leading-relaxed pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
