import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Calendar, User, Wrench } from "lucide-react";
import { projects } from "@/data/works";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: `${project.title} — Drushti Morye`,
    description: project.fullDescription.slice(0, 160),
    openGraph: {
      title: project.title,
      description: project.description,
      type: "article",
    },
  };
}

export default async function WorkDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) notFound();

  const related = projects
    .filter((p) => p.category === project.category && p.id !== project.id)
    .slice(0, 3);

  return (
    <main className="min-h-screen bg-white">
      {/* Hero */}
      <section
        className="relative py-32 px-6 md:px-12 overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${project.color}15, ${project.color}30)`,
        }}
      >
        <div className="max-w-5xl mx-auto">
          {/* Back button */}
          <Link
            href="/#works"
            id="back-to-works"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-coral-500 transition-colors duration-200 mb-12 font-semibold text-sm group"
          >
            <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform duration-200" />
            Back to Works
          </Link>

          {/* Category badge */}
          <div className="mb-6">
            <span
              className="text-white text-sm font-bold px-4 py-1.5 rounded-full"
              style={{ background: project.color }}
            >
              {project.category}
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-black font-raleway text-black leading-tight mb-6">
            {project.title}
          </h1>

          <p className="text-xl text-gray-600 font-quicksand max-w-2xl leading-relaxed mb-10">
            {project.description}
          </p>

          {/* Meta */}
          <div className="flex flex-wrap gap-6 text-sm">
            <div className="flex items-center gap-2 text-gray-600">
              <User size={16} style={{ color: project.color }} />
              <span className="font-bold">{project.client}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <Calendar size={16} style={{ color: project.color }} />
              <span className="font-bold">{project.year}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <Wrench size={16} style={{ color: project.color }} />
              <span className="font-bold">{project.tools.join(", ")}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Project visual */}
      <section className="px-6 md:px-12 py-16">
        <div className="max-w-5xl mx-auto">
          {/* Main project image */}
          <div
            className="w-full aspect-[16/9] rounded-3xl overflow-hidden flex items-center justify-center mb-12 shadow-2xl"
            style={{ background: `linear-gradient(135deg, ${project.color}30, ${project.color}60)` }}
          >
            <div className="text-center">
              <div
                className="w-24 h-24 rounded-full mx-auto mb-4 flex items-center justify-center text-4xl shadow-xl"
                style={{ background: project.color }}
              >
                🎨
              </div>
              <p className="text-white font-bold text-xl font-raleway">{project.title}</p>
              <p className="text-white/80 text-sm mt-2">{project.client}</p>
            </div>
          </div>

          {/* Full description */}
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-black font-raleway text-black mb-6">About This Project</h2>
            <p className="text-gray-600 text-lg leading-relaxed font-quicksand mb-10">
              {project.fullDescription}
            </p>

            {/* Tools used */}
            <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100">
              <h3 className="text-xl font-black font-raleway text-black mb-4">Tools & Software Used</h3>
              <div className="flex flex-wrap gap-3">
                {project.tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-4 py-2 rounded-full text-sm font-semibold border border-gray-200 text-gray-700 bg-white"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related projects */}
      {related.length > 0 && (
        <section className="px-6 md:px-12 py-16 bg-gray-50/50 border-t border-gray-100">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl font-black font-raleway text-black mb-10 text-center">
              More {project.category} Work
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/works/${rel.slug}`}
                  className="group rounded-2xl overflow-hidden bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                >
                  <div
                    className="aspect-[4/3] flex items-center justify-center"
                    style={{ background: `linear-gradient(135deg, ${rel.color}30, ${rel.color}50)` }}
                  >
                    <span className="text-3xl">🎨</span>
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold text-black font-raleway group-hover:text-coral-500 transition-colors text-sm">
                      {rel.title}
                    </h3>
                    <p className="text-gray-400 text-xs mt-1">{rel.year}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="px-6 md:px-12 py-20 text-center">
        <h2 className="text-3xl md:text-4xl font-black font-raleway text-black mb-6">
          Like what you see?
        </h2>
        <p className="text-gray-500 font-quicksand mb-8 max-w-md mx-auto">
          Let&apos;s create something amazing together.
        </p>
        <Link
          href="/#contact"
          id="case-study-cta"
          className="inline-flex items-center gap-2 bg-coral-500 text-white font-bold font-raleway px-8 py-4 rounded-full hover:bg-coral-600 shadow-lg shadow-coral-500/30 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
        >
          Start a Project →
        </Link>
      </section>
    </main>
  );
}
