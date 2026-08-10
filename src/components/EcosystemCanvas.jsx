import { useRef, useEffect, useCallback } from 'react';
import { useEcoMode } from '../context/EcoModeContext';

function createNodes(count, width, height) {
  const nodes = [];
  for (let i = 0; i < count; i++) {
    nodes.push({
      x: Math.random() * width,
      y: Math.random() * height,
      baseX: 0,
      baseY: 0,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      radius: Math.random() * 2 + 1.5,
      pulse: Math.random() * Math.PI * 2,
      organic: Math.random() > 0.55,
      hoverBoost: 0,
    });
  }
  nodes.forEach((node) => {
    node.baseX = node.x;
    node.baseY = node.y;
  });
  return nodes;
}

function getConnections(nodes, maxDistance) {
  const connections = [];
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const dx = nodes[i].x - nodes[j].x;
      const dy = nodes[i].y - nodes[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < maxDistance) {
        connections.push({ i, j, dist, maxDistance });
      }
    }
  }
  return connections;
}

function getNodeCount(variant, isLowEffects, isMobile) {
  if (variant === 'intro') {
    if (isLowEffects) return 18;
    if (isMobile) return 22;
    return 32;
  }
  if (isLowEffects) return 20;
  if (isMobile) return 28;
  return 42;
}

export default function EcosystemCanvas({
  className = '',
  variant = 'hero',
  paused = false,
  fullBleed = false,
}) {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: -1000, y: -1000 });
  const animationRef = useRef(null);
  const nodesRef = useRef([]);
  const visibleRef = useRef(true);
  const { isLowEffects } = useEcoMode();

  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  const nodeCount = getNodeCount(variant, isLowEffects, isMobile);
  const maxDistance = variant === 'intro' ? 95 : fullBleed ? 130 : 115;
  const cursorRadius = isMobile ? 0 : 100;

  const handleMouseMove = useCallback((e) => {
    if (isMobile) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    mouseRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  }, [isMobile]);

  const handleMouseLeave = useCallback(() => {
    mouseRef.current = { x: -1000, y: -1000 };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const observer = new IntersectionObserver(
      ([entry]) => { visibleRef.current = entry.isIntersecting; },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      nodesRef.current = createNodes(nodeCount, width, height);
    };

    resize();
    window.addEventListener('resize', resize);

    const animate = () => {
      if (paused || !visibleRef.current) {
        animationRef.current = requestAnimationFrame(animate);
        return;
      }

      if (isLowEffects && variant === 'intro') {
        animationRef.current = requestAnimationFrame(animate);
        return;
      }

      ctx.clearRect(0, 0, width, height);

      const nodes = nodesRef.current;
      const mouse = mouseRef.current;
      const moveScale = isLowEffects ? 0.3 : 1;

      nodes.forEach((node) => {
        node.x += node.vx * moveScale;
        node.y += node.vy * moveScale;

        if (node.x < 0 || node.x > width) node.vx *= -1;
        if (node.y < 0 || node.y > height) node.vy *= -1;

        const dx = mouse.x - node.x;
        const dy = mouse.y - node.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (cursorRadius > 0 && dist < cursorRadius) {
          const proximity = 1 - dist / cursorRadius;
          node.hoverBoost += (proximity - node.hoverBoost) * 0.12;
        } else {
          node.hoverBoost += (0 - node.hoverBoost) * 0.06;
        }

        node.pulse += isLowEffects ? 0.012 : 0.028;
      });

      const connections = getConnections(nodes, maxDistance);

      connections.forEach(({ i, j, dist, maxDistance: maxDist }) => {
        const n1 = nodes[i];
        const n2 = nodes[j];
        const connectionBoost = (n1.hoverBoost + n2.hoverBoost) * 0.5;
        const baseAlpha = isLowEffects ? 0.12 : 0.28;
        const alpha = (1 - dist / maxDist) * (baseAlpha + connectionBoost * 0.35);

        const midX = (n1.x + n2.x) / 2;
        const midY = (n1.y + n2.y) / 2;
        const curve = n1.organic || n2.organic ? 12 + connectionBoost * 8 : 0;

        ctx.beginPath();
        ctx.moveTo(n1.x, n1.y);
        if (curve > 0) {
          ctx.quadraticCurveTo(midX, midY - curve, n2.x, n2.y);
        } else {
          ctx.lineTo(n2.x, n2.y);
        }

        ctx.strokeStyle = n1.organic || n2.organic
          ? `rgba(0, 212, 170, ${alpha})`
          : `rgba(0, 255, 136, ${alpha})`;
        ctx.lineWidth = 0.6 + connectionBoost * 0.6;
        ctx.stroke();
      });

      nodes.forEach((node) => {
        const pulseScale = 1 + Math.sin(node.pulse) * (isLowEffects ? 0.1 : 0.18);
        const hoverScale = 1 + node.hoverBoost * 0.5;
        const radius = node.radius * pulseScale * hoverScale;
        const baseGlow = node.organic ? 0.55 : 0.75;
        const glowAlpha = baseGlow + node.hoverBoost * 0.25;

        if (!isLowEffects && node.hoverBoost > 0.1) {
          ctx.beginPath();
          ctx.arc(node.x, node.y, radius * 3, 0, Math.PI * 2);
          const gradient = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, radius * 3);
          gradient.addColorStop(0, node.organic
            ? `rgba(0, 212, 170, ${node.hoverBoost * 0.12})`
            : `rgba(0, 255, 136, ${node.hoverBoost * 0.1})`);
          gradient.addColorStop(1, 'rgba(0, 255, 136, 0)');
          ctx.fillStyle = gradient;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(node.x, node.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = node.organic
          ? `rgba(0, 212, 170, ${glowAlpha})`
          : `rgba(0, 255, 136, ${glowAlpha})`;
        ctx.fill();
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    if (!isLowEffects || variant === 'hero') {
      animate();
    } else {
      ctx.clearRect(0, 0, width, height);
      nodesRef.current.forEach((node) => {
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(0, 255, 136, 0.45)';
        ctx.fill();
      });
    }

    return () => {
      window.removeEventListener('resize', resize);
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [nodeCount, maxDistance, isLowEffects, paused, variant, fullBleed, cursorRadius]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-hidden="true"
    />
  );
}
