import { useRef, useEffect, forwardRef, useImperativeHandle } from 'react';
import { useEcoMode } from '../context/EcoModeContext';

const FRAGMENT_COUNT = 28;

function createFragments(w, h) {
  const cx = w / 2;
  const cy = h / 2;
  const fragments = [];

  for (let i = 0; i < FRAGMENT_COUNT; i++) {
    const angle = (i / FRAGMENT_COUNT) * Math.PI * 2 + Math.random() * 0.4;
    const dist = 80 + Math.random() * Math.min(w, h) * 0.35;
    const type = i % 4;

    fragments.push({
      type,
      startX: cx + Math.cos(angle) * dist,
      startY: cy + Math.sin(angle) * dist,
      targetX: cx + (Math.random() - 0.5) * 60,
      targetY: cy + (Math.random() - 0.5) * 60,
      size: 4 + Math.random() * 8,
      rotation: Math.random() * Math.PI,
      pulse: Math.random() * Math.PI * 2,
      organicOffset: Math.random() * 20,
    });
  }

  return fragments;
}

function drawFragment(ctx, frag, progress, morph, expand) {
  const x = frag.startX + (frag.targetX - frag.startX) * progress;
  const y = frag.startY + (frag.targetY - frag.startY) * progress;
  const scale = 1 + expand * 2;
  const px = x + (x - frag.targetX) * expand * 0.5;
  const py = y + (y - frag.targetY) * expand * 0.5;
  const alpha = 0.3 + progress * 0.5 + expand * 0.2;
  const glow = 0.4 + Math.sin(frag.pulse) * 0.15;

  ctx.save();
  ctx.translate(px, py);
  ctx.rotate(frag.rotation * (1 - morph * 0.5));
  ctx.globalAlpha = alpha;

  if (frag.type === 0) {
    ctx.strokeStyle = `rgba(0, 255, 136, ${glow})`;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-frag.size, 0);
    ctx.lineTo(frag.size, 0);
    if (morph > 0.3) {
      ctx.quadraticCurveTo(0, -frag.organicOffset * morph, frag.size * 0.5, frag.size * 0.3 * morph);
    }
    ctx.stroke();
  } else if (frag.type === 1) {
    ctx.fillStyle = `rgba(0, 212, 170, ${glow})`;
    const s = frag.size * 0.6;
    ctx.fillRect(-s / 2, -s / 2, s, s);
    if (morph > 0.5) {
      ctx.beginPath();
      ctx.arc(0, 0, s * (0.5 + morph * 0.5), 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (frag.type === 2) {
    ctx.fillStyle = `rgba(0, 255, 136, ${glow * 0.8})`;
    ctx.beginPath();
    ctx.arc(0, 0, 2 * scale, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowColor = 'rgba(0, 255, 136, 0.6)';
    ctx.shadowBlur = 6 + morph * 8;
    ctx.fill();
    ctx.shadowBlur = 0;
  } else {
    ctx.strokeStyle = `rgba(0, 255, 136, ${glow * 0.6})`;
    ctx.lineWidth = 0.8;
    const len = frag.size * 1.5;
    ctx.beginPath();
    ctx.moveTo(-len / 2, 0);
    ctx.lineTo(len / 2, 0);
    ctx.moveTo(0, -len / 2);
    ctx.lineTo(0, len / 2);
    ctx.stroke();
  }

  ctx.restore();
}

function drawTraces(ctx, w, h, progress, morph, expand) {
  const cx = w / 2;
  const cy = h / 2;
  const radius = (40 + progress * 80) * (1 + expand * 1.5);
  const segments = 6;

  ctx.globalAlpha = 0.15 + progress * 0.25;
  ctx.strokeStyle = 'rgba(0, 255, 136, 0.5)';
  ctx.lineWidth = 0.6;

  for (let i = 0; i < segments; i++) {
    const angle = (i / segments) * Math.PI * 2;
    const x1 = cx + Math.cos(angle) * radius * 0.3;
    const y1 = cy + Math.sin(angle) * radius * 0.3;
    const x2 = cx + Math.cos(angle) * radius;
    const y2 = cy + Math.sin(angle) * radius;

    ctx.beginPath();
    ctx.moveTo(x1, y1);
    if (morph > 0.4) {
      const cpX = (x1 + x2) / 2 + Math.sin(angle + morph) * 20 * morph;
      const cpY = (y1 + y2) / 2 + Math.cos(angle + morph) * 20 * morph;
      ctx.quadraticCurveTo(cpX, cpY, x2, y2);
    } else {
      ctx.lineTo(x2, y2);
    }
    ctx.stroke();
  }

  ctx.globalAlpha = 1;
}

const IntroCircuitCanvas = forwardRef(function IntroCircuitCanvas({ className = '' }, ref) {
  const canvasRef = useRef(null);
  const stateRef = useRef({ progress: 0, morph: 0, expand: 0, boot: 0 });
  const fragmentsRef = useRef([]);
  const frameRef = useRef(null);
  const { isLowEffects } = useEcoMode();

  useImperativeHandle(ref, () => ({
    setProgress: (progress) => { stateRef.current.progress = progress; },
    setMorph: (morph) => { stateRef.current.morph = morph; },
    setExpand: (expand) => { stateRef.current.expand = expand; },
    setBoot: (boot) => { stateRef.current.boot = boot; },
    getState: () => ({ ...stateRef.current }),
  }));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || isLowEffects) return;

    const ctx = canvas.getContext('2d');
    let w = 0;
    let h = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      fragmentsRef.current = createFragments(w, h);
    };

    resize();
    window.addEventListener('resize', resize);

    let frame = 0;
    const draw = () => {
      frame++;
      const { progress, morph, expand, boot } = stateRef.current;
      ctx.clearRect(0, 0, w, h);

      if (boot > 0) {
        ctx.fillStyle = `rgba(0, 255, 136, ${boot * 0.03})`;
        ctx.fillRect(0, 0, w, h);
      }

      drawTraces(ctx, w, h, progress, morph, expand);

      fragmentsRef.current.forEach((frag) => {
        frag.pulse += 0.04;
        drawFragment(ctx, frag, progress, morph, expand);
      });

      if (progress > 0.5) {
        const nodeCount = 8;
        const cx = w / 2;
        const cy = h / 2;
        const nodeRadius = (30 + progress * 50) * (1 + expand);

        for (let i = 0; i < nodeCount; i++) {
          const angle = (i / nodeCount) * Math.PI * 2 + frame * 0.002;
          const nx = cx + Math.cos(angle) * nodeRadius;
          const ny = cy + Math.sin(angle) * nodeRadius;
          const nodeAlpha = (progress - 0.5) * 2 * (0.4 + morph * 0.4);

          ctx.beginPath();
          ctx.arc(nx, ny, 2 + morph * 2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(0, 212, 170, ${nodeAlpha})`;
          ctx.fill();
        }
      }

      frameRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, [isLowEffects]);

  if (isLowEffects) return null;

  return (
    <canvas
      ref={canvasRef}
      className={className}
      aria-hidden="true"
    />
  );
});

export default IntroCircuitCanvas;
