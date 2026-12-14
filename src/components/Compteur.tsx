'use client';
import { useEffect, useState } from 'react';
import { mouvementReduit, useInView } from '@/lib/hooks';

const format = new Intl.NumberFormat('fr-CA');

/** Un nombre qui monte quand il arrive à l'écran. Le HTML du serveur contient déjà la vraie valeur. */
export function Compteur({ valeur }: { valeur: number }) {
  const [affiche, setAffiche] = useState(valeur);
  const [ref, vu] = useInView<HTMLSpanElement>();

  useEffect(() => {
    if (!vu || mouvementReduit()) return;
    let image = 0;
    const debut = performance.now();
    const pas = (t: number) => {
      const p = Math.max(0, Math.min(1, (t - debut) / 1200));
      setAffiche(Math.round(valeur * (1 - (1 - p) ** 3)));
      if (p < 1) image = requestAnimationFrame(pas);
    };
    pas(debut);
    return () => cancelAnimationFrame(image);
  }, [vu, valeur]);

  return <span ref={ref}>{format.format(affiche)}</span>;
}
