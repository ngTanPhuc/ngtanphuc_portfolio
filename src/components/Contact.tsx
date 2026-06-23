const socials = [
  { label: "GitHub", href: "https://github.com/ngTanPhuc" },
  { label: "LinkedIn", href: "https://linkedin.com/in/ngtanphueng" },
  { label: "Email", href: "mailto:nguyentanphuc020505@gmail.com" },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="px-8 py-32 sm:px-16 sm:py-48"
      style={{ background: "#f9f9f9" }}
    >
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-12 text-center">
        <p className="section-number">05</p>
        <p className="section-label">[ CONNECT ]</p>

        <h2 className="display !text-[#1b1b1b] text-5xl leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl">
          Let&apos;s Build Something
          <br />
          <span className="text-[#0000ff]">Intelligent</span>
        </h2>

        <div className="flex flex-wrap justify-center gap-4">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              &gt;&gt; {s.label}
            </a>
          ))}
        </div>

        <p className="text-xs tracking-[0.2em] text-[#757589]">
          0947 974 312
        </p>

        <hr className="w-full max-w-md" />

        <div className="flex gap-8 text-[9px] tracking-[0.2em] text-[#757589]">
          <span>© {new Date().getFullYear()} Nguyễn Tấn Phúc</span>
          <span>|</span>
          <span>MIT License</span>
        </div>
      </div>
    </section>
  );
}