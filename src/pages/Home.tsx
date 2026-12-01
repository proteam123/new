import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Blog from "@/components/Blog";
import Contact from "@/components/Contact";
import InteractiveBackground from "@/components/InteractiveBackground";

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col">
      <InteractiveBackground />
      <Header />
      <main className="relative z-10 flex-1">
        <Hero />
        <Projects />
        <Skills />
        <Blog />
        <Contact />
      </main>
      <footer className="relative z-10 border-t border-border/60 bg-background/60 backdrop-blur-md py-6">
        <div className="container flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Mishal Muhammed TM. Built with React, TypeScript &amp; Gemini Live.</p>
          <a href="#hero" className="text-accent hover:underline">
            Back to top ↑
          </a>
        </div>
      </footer>
    </div>
  );
}
