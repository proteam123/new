import { useCallback, useState } from "react";
import EchoPreloader from "@/components/EchoPreloader";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import AboutScrollExpand from "@/components/AboutScrollExpand";
import Blog from "@/components/Blog";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";

export default function Home() {
  const [heroReady, setHeroReady] = useState(false);

  const handleLoaderComplete = useCallback(() => {
    setHeroReady(true);
  }, []);

  return (
    <div className="relative flex min-h-screen flex-col bg-background text-foreground">
      <EchoPreloader onComplete={handleLoaderComplete} />
      <Header />
      <div className="flex-1">
        <Hero titleActive={heroReady} />
        <AboutScrollExpand />
        <Blog />
        <Projects />
        <Skills />
        <Contact />
      </div>
    </div>
  );
}
