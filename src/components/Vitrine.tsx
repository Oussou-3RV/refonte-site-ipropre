'use client';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { DIAPOS } from '@/data/services';
import { mouvementReduit } from '@/lib/hooks';
import { Photo } from './Photo';

const FLECHES = [
  { sens: -1, nom: 'Service précédent', trait: 'M19 12H5m7 7-7-7 7-7' },
  { sens: 1, nom: 'Service suivant', trait: 'M5 12h14m-7-7 7 7-7 7' },
];

/**
 * Le grand carrousel des trois services (défilement « scroll-snap » natif).
 * Le défilement automatique est rythmé par l'animation CSS du point actif : la mettre
 * en pause (survol, hors écran, bouton) met tout le carrousel en pause.
 */
export function Vitrine() {
  const [actif, setActif] = useState(0);
  const [auto, setAuto] = useState(false);
  const [arrete, setArrete] = useState(false);
  const [retenu, setRetenu] = useState(false);
  const [horsEcran, setHorsEcran] = useState(true);
  const piste = useRef<HTMLDivElement>(null);
  const visee = useRef<number | null>(null);
  const minuterie = useRef<ReturnType<typeof setTimeout>>(undefined);

  const diapos = () => Array.from(piste.current?.querySelectorAll<HTMLElement>('.slide') ?? []);
  const centre = (d: HTMLElement) => {
    const p = piste.current!;
    return d.offsetLeft - p.offsetLeft - (p.clientWidth - d.offsetWidth) / 2;
  };

  const aller = useCallback((i: number) => {
    const n = (i + DIAPOS.length) % DIAPOS.length;
    const diapo = diapos()[n];
    if (!diapo) return;
    visee.current = n;
    setActif(n);
    piste.current!.scrollTo({ left: centre(diapo), behavior: mouvementReduit() ? 'auto' : 'smooth' });
  }, []);

  // Après un défilement au doigt ou à la molette, on repère la diapo la plus centrée.
  const auDefilement = () => {
    clearTimeout(minuterie.current);
    minuterie.current = setTimeout(() => {
      const ecarts = diapos().map((d) => Math.abs(centre(d) - piste.current!.scrollLeft));
      if (visee.current === null) setActif(ecarts.indexOf(Math.min(...ecarts)));
      visee.current = null;
    }, 120);
  };

  useEffect(() => {
    if (mouvementReduit()) return;
    setAuto(true);
    const observateur = new IntersectionObserver(([e]) => setHorsEcran(!e?.isIntersecting), { threshold: 0.4 });
    observateur.observe(piste.current!);
    return () => observateur.disconnect();
  }, []);

  const clavier = (ev: KeyboardEvent) => {
    if (ev.key !== 'ArrowRight' && ev.key !== 'ArrowLeft') return;
    ev.preventDefault();
    aller(actif + (ev.key === 'ArrowRight' ? 1 : -1));
  };

  const classes = ['showcase', auto && 'auto', arrete && 'stopped', retenu && 'hold', horsEcran && 'offscreen'].filter(Boolean).join(' ');

  return (
    <section className={classes} id="services" aria-roledescription="carrousel" aria-labelledby="titre-services"
      onAnimationEnd={(ev) => ev.animationName === 'remplir' && aller(actif + 1)}>
      <div className="wrap showcase-head">
        <h2 id="titre-services">Nos services</h2>
        <div className="controls">
          <button type="button" className="pause" onClick={() => setArrete(!arrete)}>{arrete ? 'Lecture' : 'Pause'}</button>
          {FLECHES.map((f) => (
            <button key={f.sens} type="button" className="arrow" aria-label={f.nom} onClick={() => aller(actif + f.sens)}>
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d={f.trait} /></svg>
            </button>
          ))}
        </div>
      </div>
      <div ref={piste} className="track" tabIndex={0} aria-label="Les trois services, à faire défiler"
        onScroll={auDefilement} onKeyDown={clavier}
        onPointerEnter={() => setRetenu(true)} onPointerLeave={() => setRetenu(false)} onPointerDown={() => setRetenu(true)}
        onFocus={() => setRetenu(true)} onBlur={() => setRetenu(false)}>
        {DIAPOS.map((d, i) => (
          <article key={d.href} id={`service-${i + 1}`} role="group" aria-roledescription="diapositive" aria-label={`${i + 1} sur 3 : ${d.titre}`}
            className={['slide', i === actif && 'is-on', d.photo === 'technique' && 'card-right'].filter(Boolean).join(' ')}>
            <figure className="slide-media"><Photo cle={d.photo} sizes="(max-width: 700px) 100vw, 86vw" /></figure>
            <div className="slide-card">
              <h3>{d.titre}</h3>
              <p>{d.texte}</p>
              <Link className="btn btn-dark" href={d.href}>{d.lien}</Link>
            </div>
          </article>
        ))}
      </div>
      <div className="wrap dots">
        {DIAPOS.map((d, i) => (
          <button key={d.href} type="button" className={i === actif ? 'dot is-on' : 'dot'} aria-current={i === actif} onClick={() => aller(i)}>
            <span className="dot-bar" aria-hidden="true"><span /></span>
            <span className="dot-name">{d.titre}</span>
          </button>
        ))}
      </div>
    </section>
  );
}

/** Les trois raccourcis au bas de la grande image d'accueil. */
export function RaccourcisServices() {
  const aller = (i: number) => {
    const doux = mouvementReduit() ? 'auto' : 'smooth';
    document.querySelector<HTMLButtonElement>(`.showcase .dot:nth-child(${i + 1})`)?.click();
    document.getElementById('services')?.scrollIntoView({ behavior: doux });
  };
  return (
    <nav className="hero-rail" aria-label="Aller à un service">
      <ul className="wrap">
        {DIAPOS.map((d, i) => (
          <li key={d.href}><a href="#services" onClick={(ev) => { ev.preventDefault(); aller(i); }}>{d.titre}</a></li>
        ))}
      </ul>
    </nav>
  );
}
