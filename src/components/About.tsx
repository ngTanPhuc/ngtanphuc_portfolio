import { skills } from "@/data";

const languages = [
  { name: "Vietnamese", level: "Native" },
  { name: "English", level: "IELTS 7.0 (C1)" },
  { name: "German", level: "Goethe A2" },
];

export default function About() {
  return (
    <section
      id="about"
      className="border-b border-black px-8 py-32 sm:px-16 sm:py-48"
      style={{ background: "#f9f9f9" }}
    >
      <div className="mx-auto max-w-6xl">
        <p className="section-number mb-4">02</p>
        <div
          className="mb-24 max-w-3xl border border-black p-8"
          style={{ background: "#ffffff" }}
        >
          <p className="section-label mb-6">[ ABOUT ]</p>
          <p className="text-sm leading-relaxed tracking-[0.08em] text-[#454558]">
            CS student specializing in machine learning, deep learning, and
            computer vision. Experienced in building predictive models and CV
            applications with YOLO. Bridges AI models with software engineering
            through containerization and integration. Fluent in English,
            actively learning German (A2).
          </p>
        </div>

        <div className="bento-grid">
          <div className="bento-cell border-r border-black">
            <p className="section-label mb-8">[ SKILLS ]</p>
            <div className="flex flex-wrap gap-3">
              {skills.map((skill) => (
                <div
                  key={skill.name}
                  className="border border-black px-4 py-2.5 text-xs tracking-[0.15em] text-[#1b1b1b]"
                >
                  {skill.name}
                </div>
              ))}
            </div>
          </div>

          <div className="bento-cell">
            <p className="section-label mb-8">[ LANGUAGES ]</p>
            <div className="flex flex-col gap-5">
              {languages.map((lang) => (
                <div
                  key={lang.name}
                  className="flex items-baseline justify-between border-b border-[#c5c4db] pb-3 text-sm tracking-[0.1em]"
                >
                  <span className="text-[#1b1b1b]">{lang.name}</span>
                  <span className="text-[10px] tracking-[0.15em] text-[#757589]">
                    {lang.level}
                  </span>
                </div>
              ))}
            </div>

            <p className="section-label mb-6 mt-12">[ EDUCATION ]</p>
            <div className="border-b border-[#c5c4db] pb-3">
              <p className="text-sm tracking-[0.1em] text-[#1b1b1b]">
                HCMC University of Technology
              </p>
              <p className="mt-1 text-[10px] tracking-[0.15em] text-[#757589]">
                B.Eng. Computer Science — 3rd Year
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}