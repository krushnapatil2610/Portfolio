import { useEffect, useRef } from 'react';

const SPARKLE_VARIANTS = ['fourPoint', 'diamond', 'plus', 'sixPoint', 'dot'];

function createSparkles(width, height) {
  const count = width < 640 ? 24 : 38;
  const sparkles = [];

  for (let i = 0; i < count; i += 1) {
    const variant = SPARKLE_VARIANTS[i % SPARKLE_VARIANTS.length];
    const baseSize =
      variant === 'dot'
        ? 1.4 + Math.random() * 1.6
        : variant === 'plus'
          ? 3.8 + Math.random() * 3.4
          : 4.4 + Math.random() * 4.4;

    sparkles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.12,
      vy: (Math.random() - 0.5) * 0.1 - 0.03,
      size: baseSize,
      variant,
      rotation: Math.random() * Math.PI,
      rotSpeed: (Math.random() - 0.5) * 0.004,
      phase: Math.random() * Math.PI * 2,
      speed: 0.008 + Math.random() * 0.011,
      baseAlpha: variant === 'dot' ? 0.15 + Math.random() * 0.18 : 0.2 + Math.random() * 0.2,
      tone: i % 2 === 0 ? 'primary' : 'ink',
    });
  }

  return sparkles;
}

function drawFourPointSparkle(ctx, radius, outlined = false) {
  const inner = radius * 0.24;
  ctx.beginPath();
  ctx.moveTo(0, -radius);
  ctx.quadraticCurveTo(inner, -inner, radius, 0);
  ctx.quadraticCurveTo(inner, inner, 0, radius);
  ctx.quadraticCurveTo(-inner, inner, -radius, 0);
  ctx.quadraticCurveTo(-inner, -inner, 0, -radius);
  ctx.closePath();

  if (outlined) {
    ctx.lineWidth = 1;
    ctx.stroke();
  } else {
    ctx.fill();
  }
}

function drawPlusGlint(ctx, radius) {
  ctx.lineWidth = 1.25;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-radius, 0);
  ctx.lineTo(radius, 0);
  ctx.moveTo(0, -radius);
  ctx.lineTo(0, radius);
  ctx.stroke();
}

function drawSixPointStar(ctx, radius) {
  ctx.lineWidth = 1.1;
  ctx.lineCap = 'round';
  ctx.beginPath();
  for (let i = 0; i < 3; i += 1) {
    const angle = (i * Math.PI) / 3;
    const dx = Math.cos(angle) * radius;
    const dy = Math.sin(angle) * radius;
    ctx.moveTo(-dx, -dy);
    ctx.lineTo(dx, dy);
  }
  ctx.stroke();
}

function drawSparkleSign(ctx, sparkle, alpha, color) {
  ctx.save();
  ctx.translate(sparkle.x, sparkle.y);
  ctx.rotate(sparkle.rotation);
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.strokeStyle = color;

  switch (sparkle.variant) {
    case 'fourPoint':
      drawFourPointSparkle(ctx, sparkle.size, false);
      break;
    case 'diamond':
      drawFourPointSparkle(ctx, sparkle.size * 0.92, true);
      break;
    case 'plus':
      drawPlusGlint(ctx, sparkle.size);
      break;
    case 'sixPoint':
      drawSixPointStar(ctx, sparkle.size * 0.85);
      break;
    default:
      ctx.beginPath();
      ctx.arc(0, 0, sparkle.size, 0, Math.PI * 2);
      ctx.fill();
      break;
  }

  ctx.restore();
}

export function HeroSparkles() {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas || typeof window === 'undefined') return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const darkSchemeQuery = window.matchMedia('(prefers-color-scheme: dark)');

    let width = 0;
    let height = 0;
    let sparkles = [];
    let rafId = 0;
    let isSkipped = false;
    let palette = { primary: '#CE5E88', ink: '#962956' };

    const syncPalette = () => {
      const rootTheme = document.documentElement.dataset.theme;
      const isDark =
        rootTheme === 'dark' || (!rootTheme && darkSchemeQuery.matches);

      palette = isDark
        ? {
            primary: '#C6A8D0',
            ink: '#E3CBEB',
          }
        : {
            primary: '#CE5E88',
            ink: '#962956',
          };
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      sparkles = createSparkles(width, height);
    };

    const drawFrame = (animate) => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < sparkles.length; i += 1) {
        const s = sparkles[i];
        if (animate) {
          s.x += s.vx;
          s.y += s.vy;
          s.phase += s.speed;
          s.rotation += s.rotSpeed;

          if (s.x < -14) s.x = width + 14;
          if (s.x > width + 14) s.x = -14;
          if (s.y < -14) s.y = height + 14;
          if (s.y > height + 14) s.y = -14;
        }

        const twinkle = animate ? 0.65 + 0.35 * Math.sin(s.phase) : 0.85;
        const alpha = s.baseAlpha * twinkle;
        const color = s.tone === 'ink' ? palette.ink : palette.primary;
        drawSparkleSign(ctx, s, alpha, color);
      }
    };

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const tick = () => {
      if (isSkipped || document.hidden || reducedMotionQuery.matches) {
        rafId = 0;
        return;
      }
      drawFrame(true);
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (reducedMotionQuery.matches) {
        drawFrame(false);
        return;
      }
      if (!rafId && !isSkipped && !document.hidden) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    syncPalette();
    resize();
    startLoop();

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (reducedMotionQuery.matches) drawFrame(false);
    });
    resizeObserver.observe(container);

    const themeObserver = new MutationObserver(() => {
      syncPalette();
      if (reducedMotionQuery.matches) drawFrame(false);
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    const handleContentVisibility = (event) => {
      isSkipped = Boolean(event.skipped);
      if (isSkipped) {
        stopLoop();
      } else {
        startLoop();
      }
    };
    container.addEventListener(
      'contentvisibilityautostatechange',
      handleContentVisibility
    );

    let intersectionObserver = null;
    if (!('contentVisibility' in document.documentElement.style)) {
      intersectionObserver = new IntersectionObserver(
        (entries) => {
          isSkipped = !entries[0]?.isIntersecting;
          if (isSkipped) stopLoop();
          else startLoop();
        },
        { rootMargin: '120px' }
      );
      intersectionObserver.observe(container);
    }

    const handleVisibilityChange = () => {
      if (document.hidden) stopLoop();
      else startLoop();
    };
    const handleMotionChange = () => {
      stopLoop();
      startLoop();
    };
    const handleColorSchemeChange = () => {
      syncPalette();
      if (reducedMotionQuery.matches) drawFrame(false);
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    reducedMotionQuery.addEventListener('change', handleMotionChange);
    darkSchemeQuery.addEventListener('change', handleColorSchemeChange);

    return () => {
      stopLoop();
      resizeObserver.disconnect();
      themeObserver.disconnect();
      intersectionObserver?.disconnect();
      container.removeEventListener(
        'contentvisibilityautostatechange',
        handleContentVisibility
      );
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      reducedMotionQuery.removeEventListener('change', handleMotionChange);
      darkSchemeQuery.removeEventListener('change', handleColorSchemeChange);
    };
  }, []);

  return (
    <div ref={containerRef} className="hero__sparkles" aria-hidden="true">
      <canvas ref={canvasRef} className="hero__sparkles-canvas" />
    </div>
  );
}
