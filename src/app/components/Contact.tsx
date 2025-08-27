"use client";

import { Mail, Phone, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="bg-gradient-to-r from-blue-900 to-indigo-900 text-white py-16 px-6">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-6">📬 Get in Touch</h2>
        <p className="text-lg mb-12 text-gray-200">
          I’d love to hear from you! Whether you have a question, want to
          collaborate, or just say hello.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Email */}
          <div className="flex flex-col items-center bg-white/10 p-6 rounded-2xl shadow-lg hover:bg-white/20 transition">
            <Mail className="w-8 h-8 mb-4 text-yellow-400" />
            <h3 className="text-xl font-semibold">Email</h3>
            <p className="text-gray-200">v.kant2580@gmail.com</p>
          </div>

          {/* Phone */}
          <div className="flex flex-col items-center bg-white/10 p-6 rounded-2xl shadow-lg hover:bg-white/20 transition">
            <Phone className="w-8 h-8 mb-4 text-green-400" />
            <h3 className="text-xl font-semibold">Phone</h3>
            <p className="text-gray-200">+91 7856995372</p>
          </div>

          {/* Location */}
          <div className="flex flex-col items-center bg-white/10 p-6 rounded-2xl shadow-lg hover:bg-white/20 transition">
            <MapPin className="w-8 h-8 mb-4 text-red-400" />
            <h3 className="text-xl font-semibold">Location</h3>
            <p className="text-gray-200">Patna, India</p>
          </div>
        </div>

        {/* Contact Button */}
        <div className="mt-12">
          <a
            href="mailto:v.kant2580@gmail.com"
            className="inline-block bg-yellow-400 text-black font-semibold px-8 py-3 rounded-xl shadow-lg hover:bg-yellow-300 transition"
          >
            Say Hello 👋
          </a>
        </div>
      </div>
    </section>
  );
}
