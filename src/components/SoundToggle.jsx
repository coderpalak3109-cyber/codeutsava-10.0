import { useState, useRef, useEffect, useCallback } from 'react';

export default function SoundToggle({ compact = false }) {
  const [soundOn, setSoundOn] = useState(false);
  const audioCtxRef = useRef(null);
  const nodesRef = useRef([]);

  const stopSound = useCallback(() => {
    nodesRef.current.forEach(({ osc, gain }) => {
      try {
        gain.gain.setValueAtTime(0, audioCtxRef.current?.currentTime ?? 0);
        osc.stop();
      } catch {
        /* already stopped */
      }
    });
    nodesRef.current = [];
    if (audioCtxRef.current?.state !== 'closed') {
      audioCtxRef.current?.close();
    }
    audioCtxRef.current = null;
  }, []);

  const startSound = useCallback(async () => {
    try {
      const ctx = new AudioContext();
      audioCtxRef.current = ctx;
      await ctx.resume();

      const masterGain = ctx.createGain();
      masterGain.gain.value = 0.08;
      masterGain.connect(ctx.destination);

      const freqs = [110, 165, 220];
      const oscillators = freqs.map((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = i === 0 ? 'sine' : 'triangle';
        osc.frequency.value = freq;
        gain.gain.value = 0.04 / (i + 1);
        osc.connect(gain);
        gain.connect(masterGain);
        osc.start();
        return { osc, gain };
      });

      nodesRef.current = oscillators;

      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.value = 0.15;
      lfoGain.gain.value = 8;
      lfo.connect(lfoGain);
      lfoGain.connect(oscillators[0].osc.frequency);
      lfo.start();
      nodesRef.current.push({ osc: lfo, gain: lfoGain });
    } catch {
      setSoundOn(false);
    }
  }, []);

  const toggle = () => {
    if (soundOn) {
      stopSound();
      setSoundOn(false);
    } else {
      setSoundOn(true);
      startSound();
    }
  };

  useEffect(() => () => stopSound(), [stopSound]);

  return (
    <button
      className={`sound-toggle ${compact ? 'sound-toggle--compact' : ''} ${soundOn ? 'sound-toggle--active' : ''}`}
      onClick={toggle}
      aria-pressed={soundOn}
      aria-label={soundOn ? 'Turn sound off' : 'Turn sound on'}
      type="button"
      title="Optional ambient soundscape"
    >
      <span className="sound-toggle-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          {soundOn ? (
            <>
              <path d="M11 5L6 9H2v6h4l5 4V5z" />
              <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
            </>
          ) : (
            <>
              <path d="M11 5L6 9H2v6h4l5 4V5z" />
              <line x1="23" y1="9" x2="17" y2="15" />
              <line x1="17" y1="9" x2="23" y2="15" />
            </>
          )}
        </svg>
      </span>
      {!compact && (
        <span className="sound-toggle-label">{soundOn ? 'Sound On' : 'Sound Off'}</span>
      )}
    </button>
  );
}
