import { useEffect } from "react";

import {
  EcoModeProvider,
  useEcoMode,
} from "./context/EcoModeContext";

import CinematicIntro from "./components/CinematicIntro";
import SiteAtmosphere from "./components/SiteAtmosphere";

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
  const { isLowEffects } = useEcoMode();

  useEffect(() => {
    const cleanup = initScrollAnimations(isLowEffects);

    return cleanup;
  }, [isLowEffects]);

  return (
    <>
      {/* =========================================
          CINEMATIC FIREFLY INTRO
      ========================================= */}

      <CinematicIntro />


      {/* =========================================
          GREEN COMPUTING BACKGROUND
          For sections AFTER the intro
      ========================================= */}

      <SiteAtmosphere />


      {/* =========================================
          MAIN WEBSITE
      ========================================= */}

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