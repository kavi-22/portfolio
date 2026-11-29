import React from "react";
import Preloader from "@/components/ui/Preloader";
import CustomCursor from "@/components/ui/CustomCursor";
import MouseAura from "@/components/ui/MouseAura";
import SparkleBackdrop from "@/components/ui/SparkleBackdrop";
import Navbar from "@/components/portfolio/Navbar";
import Hero from "@/components/portfolio/Hero";
import About from "@/components/portfolio/About";
import Skills from "@/components/portfolio/Skills";
import Experience from "@/components/portfolio/Experience";
import AiWorkflow from "@/components/portfolio/AiWorkflow";
import Projects from "@/components/portfolio/Projects";
import Education from "@/components/portfolio/Education";
import Contact from "@/components/portfolio/Contact";
import Footer from "@/components/portfolio/Footer";

export default function PortfolioPage() {
  return (
    <div className="relative min-h-screen text-content">
      <Preloader />
      <MouseAura />
      <SparkleBackdrop />
      <CustomCursor />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-accent focus:text-white focus:font-medium focus:rounded-lg focus:shadow-md"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className="relative flex-1">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <AiWorkflow />
        <Projects />
        <Education />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
