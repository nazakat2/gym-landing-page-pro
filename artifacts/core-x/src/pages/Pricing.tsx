import React from "react";
import Navbar from "@/components/Navbar";
import PricingSection from "@/components/PricingSection";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Pricing() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div className="pt-20">
        <PricingSection />
        <FinalCTA />
        <Footer />
      </div>
    </div>
  );
}
