import React from "react";
import {
  Bot,
  ShieldCheck,
  Wrench,
  Github,
  Linkedin,
  Twitter,
} from "lucide-react";

export default function ChecksSection() {
  return (
    <div className="bg-[#f5f5f5]">
      <div className="max-w-[1400px] mx-auto px-4 md:px-6 py-16 md:py-24">
        {/* FEATURE SECTION */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-16 text-gray-600">
          <div>
            <h3 className="font-semibold text-gray-800 mb-3 text-lg">
              Scales with your factory
            </h3>

            <p className="text-sm md:text-base leading-relaxed">
              Your factory gets faster every week. Checks keep pace. Every PR
              checked against your engineering standards, automatically. Quality
              control that never falls behind, no matter how fast the factory
              runs.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-gray-800 mb-3 text-lg">
              Consistency over breadth
            </h3>

            <p className="text-sm md:text-base leading-relaxed">
              Only enforce what you told them to catch, and never miss it. No
              surprise bugs. No unsolicited opinions. The opposite of generic AI
              review.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-gray-800 mb-3 text-lg">
              Focus on designing, not reviewing
            </h3>

            <p className="text-sm md:text-base leading-relaxed">
              You're building a factory, not running a review queue. Checks
              handle the mechanical enforcement so you focus on direction,
              architecture, and making the system better.
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t my-16 md:my-20"></div>

        {/* RUN AI CHECKS SECTION */}
        <div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-light mb-6 leading-tight">
            Run <span className="text-green-500">AI checks</span> on every pull
            request
          </h1>

          <p className="text-gray-600 max-w-2xl mb-6 text-sm md:text-base">
            Write checks as markdown in your repo. Codeguardrails runs them as
            native GitHub status checks with suggested fixes when code misses
            the mark.
          </p>

          <p className="text-sm text-gray-500 mb-3">
            Try on one of your pull requests (GitHub auth required)
          </p>

          {/* INPUT */}
          <div className="flex items-center border rounded-xl px-4 py-3 bg-white w-full max-w-xl mb-6">
            <input
              className="flex-1 outline-none text-gray-600 text-sm md:text-base"
              placeholder="github.com/codeguardrails/codeguardrails/pull/123"
            />

            <span className="text-gray-400 text-lg">→</span>
          </div>

          {/* BUTTON PILLS */}
          <div className="flex flex-wrap gap-3">
            <button className="flex items-center gap-2 border rounded-full px-4 py-2 text-sm hover:bg-gray-100 transition">
              <Bot size={16} />
              Anti-Slop
            </button>

            <button className="flex items-center gap-2 border rounded-full px-4 py-2 text-sm hover:bg-gray-100 transition">
              <ShieldCheck size={16} />
              Code Security Review
            </button>

            <button className="flex items-center gap-2 border rounded-full px-4 py-2 text-sm hover:bg-gray-100 transition">
              <Wrench size={16} />
              Reinventing the Wheel
            </button>
          </div>
        </div>

        {/* FOOTER */}
        <footer className="mt-20 md:mt-28">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-gray-500">
            {/* Left Links */}
            <div className="flex flex-wrap justify-center md:justify-start gap-6 md:gap-8">
              <a className="hover:text-black cursor-pointer">Docs</a>
              <a className="hover:text-black cursor-pointer">Pricing</a>
              <a className="hover:text-black cursor-pointer">About Us</a>
              <a className="hover:text-black cursor-pointer">Blog</a>
              <a className="hover:text-black cursor-pointer">Continuous AI</a>
            </div>

            {/* Social Icons */}
            <div className="flex gap-5 text-gray-400">
              <Twitter size={18} className="hover:text-black cursor-pointer" />
              <Linkedin size={18} className="hover:text-black cursor-pointer" />
              <Github size={18} className="hover:text-black cursor-pointer" />
              <span className="cursor-pointer">🦋</span>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t mt-8 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-400">
            <p>© 2026 Codeguardrails, Inc.</p>

            <div className="flex gap-6">
              <a className="hover:text-black cursor-pointer">Terms</a>
              <a className="hover:text-black cursor-pointer">Privacy</a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
