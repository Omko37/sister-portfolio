import Link from "next/link";

const projects = [
  {
    title: "Brand Identity",
    slug: "brand-identity",
    category: "Branding",
  },
  {
    title: "Poster Series",
    slug: "poster-series",
    category: "Print",
  },
  {
    title: "UI Design Concept",
    slug: "ui-concept",
    category: "Digital",
  },
];

export default function Work() {
  return (
    <main className="px-8 py-20">
      <h1 className="text-4xl font-bold mb-12">Selected Work</h1>

      <div className="grid md:grid-cols-3 gap-8">
        {projects.map((project) => (
          <Link
            key={project.slug}
            href={`/project/${project.slug}`}
            className="group border border-neutral-800 p-6 rounded-xl hover:border-neutral-400 transition"
          >
            <h2 className="text-xl font-semibold mb-2">
              {project.title}
            </h2>
            <p className="text-neutral-400">
              {project.category}
            </p>

            <span className="block mt-6 text-sm text-neutral-500 group-hover:text-neutral-200 transition">
              View Case Study →
            </span>
          </Link>
        ))}
      </div>
    </main>
  );
}
