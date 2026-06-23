import Terminal from "@/components/Terminal";

export default function Hero() {
  return (
    <section
      id="home"
      className="flex min-h-dvh items-center border-b border-black px-8 sm:px-16"
      style={{ background: "#f9f9f9" }}
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-16 pt-32 sm:grid-cols-2 sm:pt-0">
        <div className="flex flex-col gap-8">
          <p className="section-label tracking-[0.3em]">
            01 — AI ENGINEER INTERN
          </p>

          <h1 className="display !text-[#1b1b1b] text-7xl leading-[1.2] tracking-tight sm:text-8xl lg:text-9xl">
            <span className="text-6xl sm:text-7xl lg:text-8xl">Nguyễn Tấn</span>
            <br />
            <span className="text-[#0000ff]">Phúc</span>
          </h1>

<p className="max-w-md text-xs leading-relaxed tracking-[0.15em] text-[#454558]">
             ML / DEEP LEARNING / COMPUTER VISION
             <br />
             BRIDGING AI MODELS WITH
             <br />
             PROGRAM SOFTWARE.
           </p>

          <div className="flex flex-wrap gap-4">
            <a href="#projects" className="btn btn-primary block-shadow">
              &gt;&gt; VIEW WORK
            </a>
            <a href="#contact" className="btn">
              CONTACT
            </a>
          </div>
        </div>

        <div className="hidden sm:block">
          <Terminal />
        </div>
      </div>
    </section>
  );
}