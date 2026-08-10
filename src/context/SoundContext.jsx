import { createContext, useContext, useState, useRef, useCallback, useEffect } from 'react';
import { audioAssets, hasAudioAsset } from '../config/audioAssets';

const SoundContext = createContext(null);

export function SoundProvider({ children }) {
  const [soundEnabled, setSoundEnabled] = useState(false);
  const ambientRef = useRef(null);

  const stopAll = useCallback(() => {
    if (ambientRef.current) {
      ambientRef.current.pause();
      ambientRef.current.currentTime = 0;
      ambientRef.current = null;
    }
  }, []);

  const startAmbient = useCallback(async () => {
    if (!hasAudioAsset('ambient')) return false;

    stopAll();
    const audio = new Audio(audioAssets.ambient);
    audio.loop = true;
    audio.volume = 0.35;

    try {
      await audio.play();
      ambientRef.current = audio;
      return true;
    } catch {
      return false;
    }
  }, [stopAll]);

  const toggleSound = useCallback(async () => {
    if (soundEnabled) {
      stopAll();
      setSoundEnabled(false);
      return;
    }

    if (!hasAudioAsset('ambient')) {
      setSoundEnabled(false);
      return;
    }

    const started = await startAmbient();
    setSoundEnabled(started);
  }, [soundEnabled, startAmbient, stopAll]);

  /** Play a one-shot effect if the asset exists. */
  const playEffect = useCallback((key) => {
    if (!soundEnabled || !hasAudioAsset(key)) return;
    const clip = new Audio(audioAssets[key]);
    clip.volume = 0.25;
    clip.play().catch(() => {});
  }, [soundEnabled]);

  useEffect(() => () => stopAll(), [stopAll]);

  const assetsAvailable = hasAudioAsset('ambient');

  return (
    <SoundContext.Provider value={{
      soundEnabled,
      toggleSound,
      playEffect,
      assetsAvailable,
    }}>
      {children}
    </SoundContext.Provider>
  );
}

export function useSound() {
  const ctx = useContext(SoundContext);
  if (!ctx) throw new Error('useSound must be used within SoundProvider');
  return ctx;
}
