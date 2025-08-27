"use client";

const projects = [
  {
    title: "Swarnakarshan",
    desc: "A spiritual e-commerce platform offering premium spiritual products with modern UI/UX.",
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71",
    url: "https://swarnakarshan.vercel.app/",
  },
  {
    title: "Auxtex",
    desc: "A sleek web application with modern UI design, built using shadcn and Next.js.",
    img: "https://images.unsplash.com/photo-1555421689-3f034debb7a6",
    url: "https://auxtech-five.vercel.app/",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-slate-900">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-10">
          My{" "}
          <span className="bg-gradient-to-r from-indigo-500 to-pink-500 bg-clip-text text-transparent">
            Projects
          </span>
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((p, i) => (
            <div
              key={i}
              className="rounded-xl overflow-hidden bg-slate-800 shadow-lg hover:shadow-2xl transition flex flex-col"
            >
              <img
                src={p.img}
                alt={p.title}
                className="h-48 w-full object-cover"
              />
              <div className="p-6 flex flex-col justify-between flex-1">
                <div>
                  <h3 className="text-xl font-semibold text-white">{p.title}</h3>
                  <p className="text-slate-400 mt-2">{p.desc}</p>
                </div>

                {/* Colorful Click Button */}
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-block text-center px-8 py-3 rounded-xl bg-gradient-to-r from-pink-500 via-yellow-400 to-green-400 text-white font-semibold text-lg shadow-lg border-2 border-white/20 hover:shadow-2xl hover:scale-110 transition-transform duration-300"
                >
                  Show Project →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
