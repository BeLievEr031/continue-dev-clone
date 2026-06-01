import React, { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Hero() {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#f5f5f5]">
      {/* Navbar */}
      <nav className="max-w-[1400px] mx-auto flex justify-between items-center px-4 md:px-6 py-8">
        {/* Logo */}
        <div className="flex items-center gap-2">
          {/* <img
            src="/images/continue-logo-light.png"
            alt="codeguardrails logo"
            className="h-10 md:h-12 w-auto"
          /> */}
          <h1 className="text-2xl font-bold">Codeguardrails</h1>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-10 text-sm tracking-wide text-gray-600">
          <li className="cursor-pointer text-gray-500 hover:text-black">
            BLOG
          </li>
          <li className="cursor-pointer text-gray-500 hover:text-black">
            DOCS
          </li>
          <li className="cursor-pointer text-gray-500 hover:text-black">
            PRICING
          </li>
          <li className="cursor-pointer text-gray-500 hover:text-black">
            SIGN IN
          </li>
        </ul>

        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={() => setOpen(!open)}>
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden px-6 pb-6 space-y-4 text-gray-600 text-sm">
          <p className="cursor-pointer">BLOG</p>
          <p className="cursor-pointer">DOCS</p>
          <p className="cursor-pointer">PRICING</p>
          <p className="cursor-pointer">SIGN IN</p>
        </div>
      )}

      {/* Hero Section */}
      <section className="max-w-[1400px] mx-auto grid md:grid-cols-2 gap-12 items-center px-4 md:px-6 py-16 md:py-24">
        {/* Left Content */}
        <div>
          <p className="text-[10px] tracking-[0.3em] text-gray-400 mb-4">
            CONTINUOUS AI
          </p>

          <h1 className="font-sans text-4xl sm:text-5xl md:text-6xl font-light leading-tight text-gray-900">
            Quality control for your software factory.
          </h1>

          <p className="mt-6 text-gray-500 text-base md:text-lg max-w-lg">
            Source-controlled AI checks on every pull request. Standards as
            checks, enforced by AI, decided by humans.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap items-center gap-6 mt-10">
            <button className="bg-[#0b0b2b] text-white px-6 py-3 rounded-md hover:bg-black transition">
              Get started
            </button>

            <button className="text-gray-500 hover:text-black transition">
              Test your PR →
            </button>
          </div>
        </div>

        {/* Right Image */}
        <div className="flex justify-center md:justify-end">
          <img
            src="/images/hero.webp"
            alt="hero"
            className="w-full max-w-md md:max-w-xl lg:max-w-2xl"
          />
        </div>
      </section>
    </div>
  );
}
