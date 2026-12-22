import { useCallback, useEffect, useRef, useState } from 'react';

export const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
export const glide = top => scrollTo({ top, behavior: calm() ? 'instant' : 'smooth' });

/* A tall section whose scroll is shared out between n steps. onMove gets the exact progress, for things that should not wait for React. */
export function useSteps(n, onMove) {
  const ref = useRef(null), [step, setStep] = useState(0), move = useRef(onMove);
  move.current = onMove;
  useEffect(() => {
    const read = () => {
      const el = ref.current, p = Math.min(1, Math.max(0, (scrollY - el.offsetTop) / Math.max(1, el.offsetHeight - innerHeight)));
      setStep(Math.min(n - 1, Math.floor(p * n))); move.current?.(p);
    };
    read(); addEventListener('scroll', read, { passive: true }); addEventListener('resize', read);
    return () => { removeEventListener('scroll', read); removeEventListener('resize', read); };
  }, [n]);
  const go = useCallback(i => {
    const el = ref.current, k = Math.min(n - 1, Math.max(0, i)); glide(el.offsetTop + (el.offsetHeight - innerHeight) * (k + 0.5) / n);
  }, [n]);
  return [ref, step, go];
}
