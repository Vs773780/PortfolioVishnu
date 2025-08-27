"use client";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center pt-20 bg-slate-950"
    >
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between">
        {/* Left Side */}
        <div className="md:w-1/2">
          <h1 className="text-5xl font-bold mb-4 text-white">
            Hi, I&apos;m{" "}
            <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
              Vishnu Kant
            </span>
          </h1>
          <h2 className="text-2xl font-semibold mb-6 text-slate-200">
            Frontend Developer
          </h2>
          <p className="text-lg mb-8 text-slate-300 max-w-lg">
            I build fast, accessible, and beautiful digital experiences.
            Let&apos;s create something amazing together.
          </p>

          {/* Buttons */}
          <div className="flex space-x-4">
            <a
              href="#contact"
              className="px-6 py-3 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-md hover:shadow-lg transition"
            >
              Hire Me
            </a>
            <a
              href="#projects"
              className="px-6 py-3 rounded-full border border-purple-400 text-purple-400 hover:bg-purple-400/10 transition"
            >
              View Work
            </a>
            <a
              href="/images/VishnuKantResume.pdf" // place your resume file in the public folder
              download
              className="px-6 py-3 rounded-full bg-gradient-to-r from-green-400 to-blue-500 text-white shadow-md hover:shadow-lg transition"
            >
              Download Resume
            </a>
          </div>
        </div>

        {/* Right Side (Image) */}
        <div className="md:w-1/2 flex justify-center mt-10 md:mt-0">
          <img
            src="/images/mypic.jpg"
            alt="Vishnu Kant"
            className="w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 object-cover rounded-full border-4 border-slate-800 shadow-lg"
          />
        </div>
      </div>
    </section>
  );
}
