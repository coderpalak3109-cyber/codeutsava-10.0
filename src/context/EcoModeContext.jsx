import { createContext, useContext, useState, useEffect } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

const EcoModeContext = createContext(null);

export function EcoModeProvider({ children }) {
  const reducedMotion = useReducedMotion();
  const [ecoMode, setEcoMode] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('codeutsava-eco-mode');
    if (stored === 'true') setEcoMode(true);
  }, []);

  useEffect(() => {
    localStorage.setItem('codeutsava-eco-mode', String(ecoMode));
    document.documentElement.classList.toggle('eco-mode', ecoMode);
  }, [ecoMode]);

  const isLowEffects = ecoMode || reducedMotion;

  return (
    <EcoModeContext.Provider value={{ ecoMode, setEcoMode, isLowEffects, reducedMotion }}>
      {children}
    </EcoModeContext.Provider>
  );
}

export function useEcoMode() {
  const context = useContext(EcoModeContext);
  if (!context) throw new Error('useEcoMode must be used within EcoModeProvider');
  return context;
}
