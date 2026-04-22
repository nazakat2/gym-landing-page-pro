import React from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { FileText, ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const sections = [
  {
    title: "1. Acceptance of Terms",
    body: "By accessing or using Core X (the \"Services\"), you agree to be bound by these Terms of Service. If you do not agree, you may not use the Services. These Terms form a legally binding agreement between you and Core X.",
  },
  {
    title: "2. Eligibility",
    body: "You must be at least 18 years old and capable of entering into a binding contract to use the Services. By using Core X, you represent and warrant that you meet these requirements.",
  },
  {
    title: "3. Accounts",
    body: "You are responsible for maintaining the confidentiality of your account credentials and for all activity that occurs under your account. Notify us immediately of any unauthorized use. We may suspend or terminate accounts that violate these Terms.",
  },
  {
    title: "4. Subscriptions and Billing",
    body: "Paid plans are billed in advance on a recurring basis (monthly or annually) until cancelled. Fees are non-refundable except as required by law. You authorize us to charge your selected payment method for all applicable fees. We may change pricing with at least 30 days' notice.",
  },
  {
    title: "5. Free Trial",
    body: "We may offer a free trial period. At the end of the trial, your account will convert to a paid plan unless you cancel beforehand. Trial features may differ from paid plans.",
  },
  {
    title: "6. Acceptable Use",
    body: "You agree not to misuse the Services, including by: (a) violating any law or third-party right; (b) uploading malicious code; (c) attempting to access data not intended for you; (d) reverse engineering the Services; or (e) using the Services to send spam or unsolicited communications.",
  },
  {
    title: "7. Customer Data",
    body: "You retain ownership of all data you upload (\"Customer Data\"). You grant us a limited license to host, process, and display your Customer Data solely to provide the Services. You are responsible for the accuracy and legality of your Customer Data and for obtaining all necessary consents from your members.",
  },
  {
    title: "8. Intellectual Property",
    body: "The Services, including all software, designs, logos, and content (excluding Customer Data), are owned by Core X or our licensors and are protected by intellectual property laws. We grant you a limited, non-exclusive, non-transferable license to use the Services for your internal business purposes.",
  },
  {
    title: "9. Third-Party Services",
    body: "The Services may integrate with third-party services (e.g., Stripe for payments, Resend for email). Your use of those services is governed by their own terms and privacy policies. We are not responsible for third-party services.",
  },
  {
    title: "10. Disclaimers",
    body: "The Services are provided \"as is\" and \"as available\" without warranties of any kind, whether express or implied, including warranties of merchantability, fitness for a particular purpose, or non-infringement. We do not warrant that the Services will be uninterrupted, error-free, or secure.",
  },
  {
    title: "11. Limitation of Liability",
    body: "To the maximum extent permitted by law, Core X shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits or revenues. Our total liability for any claim arising out of these Terms shall not exceed the amount you paid us in the 12 months preceding the claim.",
  },
  {
    title: "12. Termination",
    body: "You may cancel your account at any time from your dashboard. We may suspend or terminate your access to the Services if you breach these Terms. Upon termination, your right to use the Services ceases immediately. Sections that by their nature should survive will survive termination.",
  },
  {
    title: "13. Changes to These Terms",
    body: "We may modify these Terms from time to time. We will notify you of material changes through the Services or by email. Continued use after changes take effect constitutes acceptance of the updated Terms.",
  },
  {
    title: "14. Governing Law",
    body: "These Terms are governed by the laws of the Islamic Republic of Pakistan, without regard to conflict-of-law principles. Any disputes shall be resolved in the courts located in Karachi, Pakistan.",
  },
  {
    title: "15. Contact Us",
    body: "Questions about these Terms? Contact us at legal@corex.app.",
  },
];

export default function Terms() {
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
                <FileText className="h-6 w-6 text-blue-400" />
              </div>
              <span className="text-sm uppercase tracking-wider text-blue-400 font-semibold">
                Legal
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-black mb-4">
              Terms of Service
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
