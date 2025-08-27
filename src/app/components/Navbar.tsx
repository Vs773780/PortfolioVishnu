"use client";
import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed w-full bg-slate-900/95 backdrop-blur-sm z-50 shadow-lg">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo / Brand */}
        <Link
          href="/"
          className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-pink-500 bg-clip-text text-transparent"
        >
          Portfolio
        </Link>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-200 text-2xl"
          onClick={() => setOpen(!open)}
        >
          {open ? "✕" : "☰"}
        </button>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8 text-gray-200 font-medium">
          <Link href="#home" className="hover:text-indigo-400 transition">
            Home
          </Link>
          <Link href="#about" className="hover:text-indigo-400 transition">
            About
          </Link>
          <Link href="#skills" className="hover:text-indigo-400 transition">
            Skills
          </Link>
          <Link href="#projects" className="hover:text-indigo-400 transition">
            Projects
          </Link>
          <Link href="#contact" className="hover:text-indigo-400 transition">
            Contact
          </Link>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <div className="md:hidden px-6 pb-4 space-y-2 bg-slate-800 text-gray-200">
          <Link
            href="#home"
            className="block hover:text-indigo-400 transition"
            onClick={() => setOpen(false)}
          >
            Home
          </Link>
          <Link
            href="#about"
            className="block hover:text-indigo-400 transition"
            onClick={() => setOpen(false)}
          >
            About
          </Link>
          <Link
            href="#skills"
            className="block hover:text-indigo-400 transition"
            onClick={() => setOpen(false)}
          >
            Skills
          </Link>
          <Link
            href="#projects"
            className="block hover:text-indigo-400 transition"
            onClick={() => setOpen(false)}
          >
            Projects
          </Link>
          <Link
            href="#contact"
            className="block hover:text-indigo-400 transition"
            onClick={() => setOpen(false)}
          >
            Contact
          </Link>
        </div>
      )}
    </nav>
  );
}
