import React, { useRef } from "react";
import { Hero } from "./components/Hero";
import { Story } from "./components/Story";
import { RevealCards } from "./components/RevealCards";
import { TheReveal } from "./components/TheReveal";
import { Footer } from "./components/Footer";
import { Countdown } from "./components/Countdown";
import { FlightDetails } from "./components/FlightDetails";

export default function App() {
  const storyRef = useRef<HTMLDivElement>(null);

  const scrollToStory = () => {
    storyRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="min-h-screen font-sans text-slate-900 selection:bg-blue-100">
      <Hero onNext={scrollToStory} />
      <div ref={storyRef}>
        <Story />
      </div>
      <RevealCards />
      <TheReveal />
      <FlightDetails />
      <Countdown />
      <Footer />
    </main>
  );
}
