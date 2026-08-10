import { useState, useCallback, useEffect } from "react";

import { EcoModeProvider, useEcoMode } from "./context/EcoModeContext";

import CinematicIntro from "./components/CinematicIntro";
import IntroScreen from "./components/IntroScreen";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import BeyondTheScreen from "./components/BeyondTheScreen";
import Sponsors from "./components/Sponsors";
import Timeline from "./components/Timeline";
import Guidelines from "./components/Guidelines";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";

import { initScrollAnimations } from "./animations/scrollAnimations";

function AppContent() {
  const [introComplete, setIntroComplete] = useState(false);

  const { isLowEffects } = useEcoMode();

  const handleIntroComplete = useCallback(() => {
    setIntroComplete(true);
  }, []);

  useEffect(() => {
    if (!introComplete) return undefined;

    const cleanup = initScrollAnimations(isLowEffects);

    return cleanup;
  }, [introComplete, isLowEffects]);

  return (
    <>
      {/* -----------------------------------------
          CINEMATIC INTRO
      ----------------------------------------- */}

      <CinematicIntro />

      {/* -----------------------------------------
          EXISTING INTRO SCREEN
          Keep this only if your project already
          uses it as part of the original flow.
      ----------------------------------------- */}

      {!introComplete && (
        <IntroScreen onComplete={handleIntroComplete} />
      )}

      {/* -----------------------------------------
          MAIN WEBSITE
      ----------------------------------------- */}

      <main>
        <Navbar />

        <Hero />

        <About />

        <BeyondTheScreen />

        <Sponsors />

        <Timeline />

        <Guidelines />

        <FAQ />

        <Footer />
      </main>
    </>
  );
}

function App() {
  return (
    <EcoModeProvider>
      <AppContent />
    </EcoModeProvider>
  );
}

export default App;