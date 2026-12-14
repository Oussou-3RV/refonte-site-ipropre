'use client';
import { useEffect, useRef, useState } from 'react';

export const mouvementReduit = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Exécute `action` dès que l'écran de chargement est parti (tout de suite s'il l'est déjà). */
export function quandPret(action: () => void) {
  if (document.documentElement.classList.contains('pret')) {
    action();
    return () => {};
  }
  window.addEventListener('ipropre:pret', action, { once: true });
  return () => window.removeEventListener('ipropre:pret', action);
}

/** Devient vrai la première fois que l'élément entre à l'écran. */
export function useInView<T extends Element>(seuil = 0.15) {
  const ref = useRef<T>(null);
  const [vu, setVu] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (mouvementReduit() || !('IntersectionObserver' in window)) {
      setVu(true);
      return;
    }
    let observateur: IntersectionObserver | undefined;
    const annuler = quandPret(() => {
      observateur = new IntersectionObserver(
        ([entree]) => {
          if (!entree?.isIntersecting) return;
          setVu(true);
          observateur?.disconnect();
        },
        { threshold: seuil },
      );
      observateur.observe(element);
    });
    return () => {
      annuler();
      observateur?.disconnect();
    };
  }, [seuil]);

  return [ref, vu] as const;
}
