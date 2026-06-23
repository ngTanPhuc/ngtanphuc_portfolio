const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Nav() {
  return (
    <nav className="fixed inset-x-0 top-0 z-50 flex items-center justify-between border-b border-black px-8 py-4 sm:px-16" style={{ background: "#f9f9f9" }}>
      <a
        href="#home"
        className="text-xs tracking-[0.3em] text-[#1b1b1b] no-underline hover:text-[#0000ff] transition-colors"
      >
        NTP
      </a>

      <div className="flex items-center gap-8">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="text-[10px] tracking-[0.25em] text-[#757589] no-underline transition-colors hover:text-[#0000ff]"
          >
            {link.label}
          </a>
        ))}
      </div>
    </nav>
  );
}