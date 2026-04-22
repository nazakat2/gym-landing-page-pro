import React from "react";
import { Link } from "wouter";
import { FaTwitter, FaLinkedinIn, FaInstagram, FaFacebookF } from "react-icons/fa";

export default function Footer() {
  const links = {
    Product: [
      { name: "Features", href: "/#features" },
      { name: "Pricing", href: "/#pricing" },
      { name: "FAQ", href: "/#faq" },
      { name: "Free Trial", href: "/free-trial" },
    ],
    Company: [
      { name: "Contact", href: "/#contact" },
      { name: "Book Demo", href: "/demo" },
    ],
    Legal: [
      { name: "Privacy Policy", href: "/privacy" },
      { name: "Terms of Service", href: "/terms" },
    ],
  };

  return (
    <footer className="bg-slate-950 text-slate-400 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/">
              <div className="flex items-center gap-2 mb-4 cursor-pointer">
                <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
                  <span className="text-white font-black text-xl leading-none">X</span>
                </div>
                <span className="font-black text-xl text-white tracking-tight">Core X</span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed mb-6">
              The all-in-one gym management platform built for serious fitness operators. Manage smarter, grow faster.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-9 h-9 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition-colors duration-200">
                <FaTwitter className="h-4 w-4 text-slate-400 hover:text-white" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition-colors duration-200">
                <FaLinkedinIn className="h-4 w-4 text-slate-400 hover:text-white" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition-colors duration-200">
                <FaInstagram className="h-4 w-4 text-slate-400 hover:text-white" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition-colors duration-200">
                <FaFacebookF className="h-4 w-4 text-slate-400 hover:text-white" />
              </a>
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([group, items]) => (
            <div key={group}>
              <h4 className="text-white font-semibold text-sm mb-4">{group}</h4>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item.name}>
                    <a
                      href={item.href}
                      className="text-sm hover:text-white transition-colors duration-200"
                    >
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm">© 2025 Core X. All rights reserved.</p>
          <p className="text-xs text-slate-600">
            Built for gym owners who mean business.
          </p>
        </div>
      </div>
    </footer>
  );
}
