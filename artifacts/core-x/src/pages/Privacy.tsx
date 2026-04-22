import React from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Shield, ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const sections = [
  {
    title: "1. Introduction",
    body: "Core X (\"we\", \"us\", \"our\") provides gym management software to fitness businesses. This Privacy Policy explains how we collect, use, store, and disclose information when you use our website, applications, and services (collectively, the \"Services\").",
  },
  {
    title: "2. Information We Collect",
    body: "We collect information you provide directly to us, such as your name, email address, gym name, phone number, billing details, and any content you upload. We also automatically collect technical information like IP address, browser type, device identifiers, and usage data through cookies and similar technologies.",
  },
  {
    title: "3. How We Use Your Information",
    body: "We use your information to operate and improve the Services, process payments and subscriptions, send transactional and marketing communications, provide customer support, ensure security, prevent fraud, and comply with legal obligations.",
  },
  {
    title: "4. Sharing Your Information",
    body: "We do not sell your personal information. We share data with trusted service providers (such as payment processors, email providers, and cloud hosting partners) strictly to deliver the Services. We may also disclose information when required by law or to protect our rights and users.",
  },
  {
    title: "5. Data Retention",
    body: "We retain your information for as long as your account is active or as needed to provide the Services. You may request deletion of your data at any time by contacting us, subject to legal and accounting requirements.",
  },
  {
    title: "6. Security",
    body: "We implement industry-standard administrative, technical, and physical safeguards to protect your data, including encryption in transit, access controls, and regular security reviews. No system is 100% secure, but we work hard to keep your information safe.",
  },
  {
    title: "7. Your Rights",
    body: "Depending on your location, you may have the right to access, correct, export, or delete your personal data, and to object to or restrict certain processing. To exercise these rights, contact us at privacy@corex.app.",
  },
  {
    title: "8. International Transfers",
    body: "Your information may be processed and stored in countries outside your own. We take appropriate steps to ensure your data is treated securely and in accordance with this Privacy Policy.",
  },
  {
    title: "9. Children's Privacy",
    body: "Our Services are not directed to children under 16. We do not knowingly collect personal information from children. If you believe a child has provided us with information, please contact us.",
  },
  {
    title: "10. Changes to This Policy",
    body: "We may update this Privacy Policy from time to time. We will notify you of material changes through the Services or by email. Your continued use of the Services after changes take effect constitutes acceptance of the updated policy.",
  },
  {
    title: "11. Contact Us",
    body: "If you have any questions about this Privacy Policy or our practices, contact us at privacy@corex.app.",
  },
];

export default function Privacy() {
  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col">
      <Navbar />

      <main className="flex-1 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] rounded-full bg-blue-600/10 blur-[100px]" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 text-sm mb-8"
            >
              <ArrowLeft className="h-4 w-4" /> Back to home
            </Link>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                <Shield className="h-6 w-6 text-blue-400" />
              </div>
              <span className="text-sm uppercase tracking-wider text-blue-400 font-semibold">
                Legal
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-black mb-4">
              Privacy Policy
            </h1>
            <p className="text-slate-400 mb-12">
              Last updated: April 22, 2026
            </p>

            <div className="space-y-10">
              {sections.map((section, idx) => (
                <motion.section
                  key={section.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.03 }}
                >
                  <h2 className="text-xl md:text-2xl font-bold text-white mb-3">
                    {section.title}
                  </h2>
                  <p className="text-slate-300 leading-relaxed">
                    {section.body}
                  </p>
                </motion.section>
              ))}
            </div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
