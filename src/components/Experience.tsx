import { experience } from "@/data";

export default function Experience() {
  return (
    <section
      id="experience"
      className="border-b border-black px-8 py-32 sm:px-16 sm:py-48"
      style={{ background: "#f9f9f9" }}
    >
      <p className="section-number mb-4">04</p>
      <p className="section-label mb-16">[ TIMELINE ]</p>

      <div className="mx-auto max-w-4xl">
        {experience.map((entry, i) => (
          <div
            key={entry.role + entry.company}
            className="border border-black p-8"
            style={{
              background: "#ffffff",
              marginTop: i > 0 ? "-1px" : "0",
            }}
          >
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <div>
                <span className="section-number">{entry.period}</span>
                <h3 className="display mt-2 text-xl tracking-tight">
                  {entry.role}
                </h3>
                <p className="mt-1 text-xs tracking-[0.1em] text-[#757589]">
                  {entry.company}
                </p>
              </div>
            </div>
            <ul className="mt-5 flex flex-col gap-2">
              {entry.highlights.map((h) => (
                <li
                  key={h}
                  className="text-[11px] leading-relaxed tracking-[0.08em] text-[#454558]"
                >
                  &gt;&gt; {h}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}