'use client';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { mouvementReduit, useInView } from '@/lib/hooks';

type Cle = 'temps' | 'thermique' | 'chimique' | 'mecanique';

const ACTIONS: { cle: Cle; nom: string; arc: string; x: number; y: number; dessin: ReactNode }[] = [
  // Disposition du schéma d'origine : temps en haut à gauche, puis dans le sens des aiguilles d'une montre.
  { cle: 'temps', nom: 'Temps de réaction', arc: 'M40 200 A160 160 0 0 1 200 40', x: 87, y: 87,
    dessin: <><circle cx="0" cy="2" r="12" /><path d="M0 2V-6M-4 -15h8M0 -15v5M9 -9l3 -3" /></> },
  { cle: 'thermique', nom: 'Action thermique', arc: 'M200 40 A160 160 0 0 1 360 200', x: 313, y: 87,
    dessin: <><path d="M-4 4V-11a4 4 0 0 1 8 0V4a8 8 0 1 1-8 0zM0 -6V9" /><circle cx="0" cy="10" r="2.5" /></> },
  { cle: 'chimique', nom: 'Action chimique', arc: 'M360 200 A160 160 0 0 1 200 360', x: 313, y: 313,
    dessin: <path d="M0 -15C6 -6 11 0 11 6a11 11 0 0 1-22 0C-11 0-6 -6 0 -15zM-5 6a5 5 0 0 0 5 5" /> },
  { cle: 'mecanique', nom: 'Action mécanique', arc: 'M200 360 A160 160 0 0 1 40 200', x: 87, y: 313,
    dessin: <><circle cx="0" cy="0" r="9" /><circle cx="0" cy="0" r="3" /><path d="M0 -15v5M0 10v5M-15 0h5M10 0h5M-10.6 -10.6l3.5 3.5M7.1 7.1l3.5 3.5M10.6 -10.6l-3.5 3.5M-7.1 7.1l-3.5 3.5" /></> },
];

/** La roue des quatre paramètres : un seul tour automatique, puis elle attend le visiteur. */
export function Roue() {
  const [choisie, setChoisie] = useState<Cle>('temps');
  const [ref, vue] = useInView<HTMLDivElement>(0.45);
  const tour = useRef<ReturnType<typeof setInterval>>(undefined);

  useEffect(() => {
    if (!vue || mouvementReduit()) return;
    const ordre: Cle[] = ['thermique', 'chimique', 'mecanique', 'temps'];
    let i = 0;
    tour.current = setInterval(() => {
      setChoisie(ordre[i++]!);
      if (i === ordre.length) clearInterval(tour.current);
    }, 900);
    return () => clearInterval(tour.current);
  }, [vue]);

  const prendre = (cle: Cle) => {
    clearInterval(tour.current);
    setChoisie(cle);
  };

  return (
    <div ref={ref} className={vue ? 'wheel in' : 'wheel'}>
      <svg viewBox="0 0 400 400" aria-hidden="true">
        <circle className="core" cx="200" cy="200" r="104" />
        <text x="200" y="192">Nettoyage</text>
        <text x="200" y="228">efficace</text>
        {ACTIONS.map((a) => <path key={a.cle} className={a.cle === choisie ? 'arc on' : 'arc'} data-k={a.cle} d={a.arc} pathLength={100} onPointerEnter={() => prendre(a.cle)} />)}
        {ACTIONS.map((a) => (
          <g key={a.cle} className={a.cle === choisie ? 'pico on' : 'pico'} data-k={a.cle} transform={`translate(${a.x} ${a.y})`} onPointerEnter={() => prendre(a.cle)}>
            <g><circle className="pico-fond" r="30" />{a.dessin}</g>
          </g>
        ))}
      </svg>
      {ACTIONS.map((a) => (
        <button key={a.cle} type="button" className={`action-btn a-${a.cle}`} aria-pressed={a.cle === choisie}
          onClick={() => prendre(a.cle)} onPointerEnter={() => prendre(a.cle)} onFocus={() => prendre(a.cle)}>
          {a.nom}
        </button>
      ))}
    </div>
  );
}
