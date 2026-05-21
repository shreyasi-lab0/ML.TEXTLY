import React from "react";
import Background3D from "@/components/Background3D";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import SummarizerTool from "@/components/SummarizerTool";
import Features from "@/components/Features";
import Footer from "@/components/Footer";

const Landing = () => {
  return (
    <div
      data-testid="landing-page"
      className="relative min-h-screen bg-[#050505] text-white overflow-x-hidden grid-backdrop"
    >
      <Background3D />
      <Header />
      <main className="relative z-10">
        <Hero />
        <SummarizerTool />
        <Features />
        <Footer />
      </main>
    </div>
  );
};

export default Landing;
