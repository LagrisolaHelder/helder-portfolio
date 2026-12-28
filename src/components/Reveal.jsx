import { useEffect, useRef } from 'react';
import anime from '../lib/anime.js';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.js';

/**
 * Wraps children in a scroll-triggered reveal: fades + slides up when the
 * element enters the viewport (IntersectionObserver + Anime.js).
 */
export default function Reveal({
  children,
  className = '',
  delay = 0,
  y = 24,
  ...rest
}) {
  const ref = useRef(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;

    el.style.opacity = '0';
    el.style.transform = `translateY(${y}px)`;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          anime({
            targets: el,
            opacity: [0, 1],
            translateY: [y, 0],
            duration: 800,
            delay,
            easing: 'easeOutExpo',
          });
          io.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [reduced, delay, y]);

  return (
    <div ref={ref} className={className} {...rest}>
      {children}
    </div>
  );
}
