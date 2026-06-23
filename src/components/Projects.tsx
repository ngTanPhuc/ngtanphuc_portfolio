import { projects } from "@/data";

export default function Projects() {
  return (
    <section
      id="projects"
      className="border-b border-black px-8 py-32 sm:px-16 sm:py-48"
      style={{ background: "#f9f9f9" }}
    >
      <p className="section-number mb-4">03</p>
      <p className="section-label mb-16">[ SELECTED WORK ]</p>

      <div className="mx-auto flex max-w-3xl flex-col border border-black bg-black [&>*:not(:last-child)]:border-b [&>*:not(:last-child)]:border-black">
        {projects.map((project, i) => (
          <div
            key={project.title}
            className="bg-white p-8 sm:p-10"
          >
            <p className="section-number mb-2">{String(i + 1).padStart(2, "0")}</p>
            <h3 className="display mb-4 text-2xl leading-tight tracking-tight">
              {project.title}
            </h3>
            <p className="mb-3 text-xs leading-relaxed tracking-[0.08em] text-[#454558]">
              {project.description}
            </p>
            <p className="mb-5 text-xs tracking-[0.1em] text-[#0000ff]">
              {project.impact}
            </p>
            <div className="mb-5 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="border border-[#c5c4db] px-2.5 py-1 text-[9px] tracking-[0.15em] text-[#454558]"
                >
                  {t}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              {project.metrics.map((m) => (
                <span
                  key={m}
                  className="border border-[#0000ff] px-3 py-1 text-[9px] tracking-[0.12em] text-[#0000ff]"
                >
                  {m}
                </span>
              ))}
            </div>
            <a
              href={project.link}
              target={project.link !== "#" ? "_blank" : undefined}
              rel={project.link !== "#" ? "noopener noreferrer" : undefined}
              className="btn btn-primary mt-6 w-full justify-center text-center"
            >
              {project.link !== "#" ? ">>> VIEW PROJECT" : ">>> DETAILS"}
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}