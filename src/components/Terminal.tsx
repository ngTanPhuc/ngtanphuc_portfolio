export default function Terminal() {
  return (
    <div className="border border-black bg-white font-mono text-[11px] leading-relaxed" style={{ boxShadow: "4px 4px 0px #0000ff" }}>
      <div className="flex items-center justify-between border-b border-black px-4 py-2.5">
        <span className="text-[9px] tracking-[0.2em] text-[#757589]">
          [ TERMINAL ] — PORTFOLIO
        </span>
        <span className="text-[9px] tracking-[0.15em] text-[#c5c4db]">
          80x24
        </span>
      </div>
      <div className="space-y-1.5 p-5">
        <p>
          <span className="text-[#757589]">~/</span>
          <span className="text-[#1b1b1b]">portfolio</span>
          <span className="text-[#757589]"> $ </span>
          <span className="text-[#0000ff]">cat</span> about.json
        </p>
        <p className="text-[#454558]">{`{`}</p>
        <p className="pl-4 text-[#454558]">
          <span className="text-[#757589]">"name"</span>:{" "}
          <span className="text-[#0000ff]">"Nguyễn Tấn Phúc"</span>,
        </p>
        <p className="pl-4 text-[#454558]">
          <span className="text-[#757589]">"role"</span>:{" "}
          <span className="text-[#0000ff]">"AI Engineer Intern"</span>,
        </p>
        <p className="pl-4 text-[#454558]">
          <span className="text-[#757589]">"expertise"</span>: [
        </p>
        <p className="pl-7 text-[#454558]">
          <span className="text-[#0000ff]">"ML"</span>,
          <span className="text-[#0000ff]"> "Deep Learning"</span>,
        </p>
        <p className="pl-7 text-[#454558]">
          <span className="text-[#0000ff]">"Computer Vision"</span>
        </p>
        <p className="pl-4 text-[#454558]">],</p>
        <p className="text-[#454558]">{`}`}</p>
        <hr className="my-3" />
        <p className="text-[#757589]">QUICK INSTALL</p>
        <div className="mt-2 border border-black bg-[#f3f3f3] p-3">
          <p className="text-[#1b1b1b]">
            curl -fsSL https://ngtanphuc.dev
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;| bash
          </p>
        </div>
        <p className="mt-3 text-[#c5c4db]">
          <span className="animate-pulse text-[#0000ff]">▊</span>
        </p>
      </div>
    </div>
  );
}