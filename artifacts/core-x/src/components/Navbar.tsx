import React, { useState, useEffect } from "react";
import { Link } from "wouter";
import { Menu, X, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Features", href: "/#features" },
    { name: "Pricing", href: "/#pricing" },
    { name: "FAQ", href: "/#faq" },
    { name: "Contact", href: "/#contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white/80 backdrop-blur-md border-b border-gray-200 shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center">
            <Link href="/">
              <div className="flex items-center gap-2 cursor-pointer">
                <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
                  <span className="text-white font-black text-xl leading-none">X</span>
                </div>
                <span className={`font-black text-2xl tracking-tight ${isScrolled ? "text-slate-900" : "text-white"}`}>
                  Core X
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm font-medium hover:text-blue-600 transition-colors ${
                  isScrolled ? "text-slate-600" : "text-slate-200"
                }`}
              >
                {link.name}
              </a>
            ))}
            <div className="flex items-center space-x-4">
              <Link href="/demo">
                <Button variant="outline" className={!isScrolled ? "bg-white/10 text-white border-white/20 hover:bg-white/20" : ""}>
                  Book Demo
                </Button>
              </Link>
              <Link href="/free-trial">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white">Start Free Trial</Button>
              </Link>
            </div>
          </div>

          {/* Mobile Nav */}
          <div className="md:hidden flex items-center">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className={!isScrolled ? "text-white" : "text-slate-900"}>
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <div className="flex flex-col gap-8 mt-8">
                  <div className="flex flex-col gap-4">
                    {navLinks.map((link) => (
                      <a
                        key={link.name}
                        href={link.href}
                        className="text-lg font-medium text-slate-900 hover:text-blue-600 transition-colors"
                      >
                        {link.name}
                      </a>
                    ))}
                  </div>
                  <div className="flex flex-col gap-4">
                    <Link href="/demo">
                      <Button variant="outline" className="w-full justify-between">
                        Book Demo <ChevronRight className="h-4 w-4" />
                      </Button>
                    </Link>
                    <Link href="/free-trial">
                      <Button className="w-full justify-between bg-blue-600 hover:bg-blue-700 text-white">
                        Start Free Trial <ChevronRight className="h-4 w-4" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
}
