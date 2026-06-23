import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <div
      className="mx-auto min-h-dvh w-full"
      style={
        {
          maxWidth: "100dvw",
          backgroundColor: "#f9f9f9",
        } as React.CSSProperties
      }
    >
      <Nav />
      <main>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Contact />
      </main>
    </div>
  );
}