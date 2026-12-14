'use client';
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import { A_PROPOS } from '@/data/contenu';
import { mouvementReduit, useInView } from '@/lib/hooks';
import { Reveal } from './Reveal';

type Cle = 'per' | 'fia' | 'dev' | 'ip';
const NOMS: Partial<Record<Cle, string>> = { per: 'Performance', fia: 'Fiabilité', dev: 'Développement' };
const ANNEAUX = [['dev', 150], ['fia', 118], ['per', 86]] as const;
const LEGENDE = ['per', 'fia', 'dev'] as const;

const ICONES: Record<Cle, React.ReactNode> = {
  per: <><circle cx="12" cy="12" r="9" /><path d="M8 14.5a5 5 0 0 0 8 0M9 9.5h.01M15 9.5h.01" /></>,
  fia: <path d="M20.5 10a9 9 0 1 1-5-6.2M8 11l4 4 9-10" />,
  dev: <><circle cx="9" cy="8" r="4" /><path d="M2 21a7 7 0 0 1 13.5-2.6M18 9l1 2.2 2.4.3-1.8 1.6.5 2.4-2.1-1.2-2.1 1.2.5-2.4-1.8-1.6 2.4-.3z" /></>,
  ip: <path d="M2 13l5 5L18 6M12 17l1 1L22 8" />,
};

/** La frise et les anneaux : l'étape en cours de lecture (ou survolée) allume son anneau. */
export function Philosophie() {
  const [lecture, setLecture] = useState<Cle | null>(null);
  const [survol, setSurvol] = useState<Cle | null>(null);
  const [valeur, setValeur] = useState('');
  const frise = useRef<HTMLOListElement>(null);
  const [anneaux, vus] = useInView<HTMLElement>();

  const choisi = survol ?? lecture;
  const actif = choisi && NOMS[choisi] ? choisi : null;

  // La ligne se trace au fil du défilement.
  useEffect(() => {
    const suivre = () => {
      const f = frise.current!;
      const repere = window.innerHeight * 0.62;
      const r = f.getBoundingClientRect();
      if (!mouvementReduit()) f.style.setProperty('--p', Math.max(0, Math.min(1, (repere - r.top) / r.height)).toFixed(3));
      let courante: Cle | null = null;
      if (r.top < repere && r.bottom > window.innerHeight * 0.25) {
        f.querySelectorAll<HTMLElement>('.step').forEach((etape) => {
          if (etape.getBoundingClientRect().top < repere) courante = etape.dataset.k as Cle;
        });
      }
      setLecture(courante);
    };
    suivre();
    window.addEventListener('scroll', suivre, { passive: true });
    window.addEventListener('resize', suivre);
    return () => {
      window.removeEventListener('scroll', suivre);
      window.removeEventListener('resize', suivre);
    };
  }, []);

  // Le compteur au centre monte jusqu'à « 100 % » à chaque changement d'anneau.
  useEffect(() => {
    if (!actif) return setValeur('');
    if (mouvementReduit()) return setValeur('100 %');
    let image = 0;
    const debut = performance.now();
    const pas = (t: number) => {
      const p = Math.max(0, Math.min(1, (t - debut) / 600));
      setValeur(`${Math.round(100 * (1 - (1 - p) ** 3))} %`);
      if (p < 1) image = requestAnimationFrame(pas);
    };
    pas(debut);
    return () => cancelAnimationFrame(image);
  }, [actif]);

  const survoler = (k: Cle) => ({
    onPointerEnter: () => setSurvol(k),
    onPointerLeave: (ev: PointerEvent) => ev.pointerType !== 'touch' && setSurvol(null),
  });
  const commandes = (k: Cle) => ({ ...survoler(k), onClick: () => setSurvol(k), onFocus: () => setSurvol(k), onBlur: () => setSurvol(null) });

  const etape = (k: Cle, titre: string, corps: React.ReactNode) => (
    <li key={k} className={lecture === k ? 'step actif' : 'step'} data-k={k} {...survoler(k)}>
      <span className="step-ico" aria-hidden="true"><svg viewBox="0 0 24 24">{ICONES[k]}</svg></span>
      {/* L'apparition est portée par l'enfant : la classe « actif » du parent reste libre de changer. */}
      <Reveal className="reveal"><article><h3>{titre}</h3>{corps}</article></Reveal>
    </li>
  );

  return (
    <div className="philo-grid">
      <ol ref={frise} className="timeline" style={{ '--p': 0 } as CSSProperties}>
        {A_PROPOS.philosophie.map((p) =>
          etape(p.cle, p.titre, <>{p.textes.map((t) => <p key={t}>{t}</p>)}<p className="motto">{p.devise}</p></>),
        )}
        {etape('ip', 'iPropre', <>
          <p className="motto">{A_PROPOS.formule.longue}</p>
          <p>{A_PROPOS.formule.texte}</p>
          <p className="big-formula" aria-label="iP égale, entre parenthèses, P plus F, multiplié par D">{A_PROPOS.formule.courte}</p>
        </>)}
      </ol>
      <div className="rings-col">
        <figure ref={anneaux} className={vus ? 'rings in' : 'rings'} data-on={actif ?? undefined}>
          <div className="rings-plot">
            <svg viewBox="0 0 340 340" aria-hidden="true">
              {ANNEAUX.map(([k, r]) => <circle key={k} className={`ring r-${k}`} data-k={k} cx="170" cy="170" r={r} pathLength={100} {...commandes(k)} />)}
            </svg>
            <p className="rings-center" aria-live="off">
              <span className="ring-label">{actif ? NOMS[actif] : 'Client de iPropre'}</span>
              <span className="ring-value">{valeur}</span>
            </p>
          </div>
          <figcaption>
            {LEGENDE.map((k) => <button key={k} type="button" className={`k-${k}`} aria-pressed={actif === k} {...commandes(k)}>{NOMS[k]}</button>)}
          </figcaption>
        </figure>
      </div>
    </div>
  );
}
