'use client';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react';
import { NETTOYAGE } from '@/data/contenu';
import { mouvementReduit, useInView } from '@/lib/hooks';
import { Photo } from './Photo';

const PRESTATIONS = NETTOYAGE.prestations;
const N = PRESTATIONS.length;
const DUREE = 300;

const Trait = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>;

type Envol = { index: number; sens: number; sous: boolean };

/** Le carrousel de cartes empilées : flèches, liste, clavier, glisser et défilement automatique. */
export function CartesEmpilees() {
  const [devant, setDevant] = useState(0);
  const [envol, setEnvol] = useState<Envol | null>(null);
  const [glisse, setGlisse] = useState<number | null>(null);
  const [arrete, setArrete] = useState(false);
  const [retenu, setRetenu] = useState(false);
  const [visible, setVisible] = useState(false);
  const [calme, setCalme] = useState(false);
  const [dessus, setDessus] = useState(false);
  const [annonce, setAnnonce] = useState('');
  const [ref, vu] = useInView<HTMLDivElement>(0.35);
  const scene = useRef<HTMLDivElement>(null);
  const bulle = useRef<HTMLSpanElement>(null);
  const depart = useRef<number | null>(null);
  const occupe = useRef(false);
  const attente = useRef<ReturnType<typeof setTimeout>>(undefined);

  // `cote` : de quel côté la carte s'envole (celui du geste quand on la glisse).
  const aller = useCallback((de: number, cible: number, sens: number, parVisiteur: boolean, cote = sens) => {
    const vers = (cible + N) % N;
    if (occupe.current || vers === de) return;
    occupe.current = true;
    const recule = sens < 0;
    // En avant : la carte du dessus s'envole puis passe derrière. En arrière : la carte cachée sort puis revient dessus.
    setEnvol({ index: recule ? vers : de, sens: cote, sous: recule });
    setGlisse(null);
    if (!recule) setDevant(vers);
    attente.current = setTimeout(() => {
      if (recule) setDevant(vers);
      setEnvol(null);
      occupe.current = false;
      if (parVisiteur) setAnnonce(`${PRESTATIONS[vers]!.titre}, ${vers + 1} sur ${N}`);
    }, mouvementReduit() ? 0 : DUREE);
  }, []);

  useEffect(() => () => clearTimeout(attente.current), []);

  useEffect(() => {
    const reduit = mouvementReduit();
    setCalme(reduit);
    setArrete(reduit);
    const observateur = new IntersectionObserver(([e]) => setVisible(Boolean(e?.isIntersecting)), { threshold: 0.35 });
    observateur.observe(ref.current!);
    return () => observateur.disconnect();
  }, [ref]);

  // Défilement automatique : toutes les 4,5 s, seulement quand les cartes sont à l'écran et libres.
  useEffect(() => {
    if (arrete || retenu || !visible || glisse !== null) return;
    const suivant = setTimeout(() => aller(devant, devant + 1, 1, false), 4500);
    return () => clearTimeout(suivant);
  }, [arrete, retenu, visible, glisse, devant, aller]);

  const clavier = (ev: KeyboardEvent) => {
    const d = ev.key === 'ArrowRight' ? 1 : ev.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    ev.preventDefault();
    aller(devant, devant + d, d, true);
  };

  const carteDe = (cible: EventTarget) => (cible as HTMLElement).closest<HTMLElement>('.card');

  // La pastille « Glisser » suit le pointeur au-dessus de la carte du dessus.
  const bouger = (ev: PointerEvent) => {
    const r = scene.current!.getBoundingClientRect();
    bulle.current!.style.translate = `${ev.clientX - r.left}px ${ev.clientY - r.top}px`;
    setDessus(ev.pointerType !== 'touch' && carteDe(ev.target)?.dataset.pos === '0');
    if (depart.current === null) return;
    const dx = ev.clientX - depart.current;
    if (glisse !== null || Math.abs(dx) >= 6) setGlisse(dx);
  };

  const appuyer = (ev: PointerEvent) => {
    if (ev.button !== 0 || occupe.current || carteDe(ev.target)?.dataset.pos !== '0') return;
    depart.current = ev.clientX;
    scene.current!.setPointerCapture(ev.pointerId);
  };

  const lacher = (ev: PointerEvent) => {
    if (depart.current === null) return;
    const dx = ev.clientX - depart.current;
    depart.current = null;
    // Glisser d'un côté ou de l'autre passe au service suivant ; la carte part du côté du geste.
    if (ev.type === 'pointerup' && Math.abs(dx) > 70) aller(devant, devant + 1, 1, true, Math.sign(dx));
    else setGlisse(null);
  };

  return (
    <section className="section section-mist services-deck" id="prestations">
      <div className="wrap deck-in">
        <div className="deck-text">
          <h2>Services disponibles</h2>
          <p className="deck-intro">Pour vos planchers, vos vitres et vos tapis. Faites glisser les cartes ou choisissez un service.</p>
          <ul className="deck-list">
            {PRESTATIONS.map((p, i) => (
              <li key={p.titre}>
                <button type="button" aria-pressed={i === devant} onClick={() => { setArrete(true); aller(devant, i, 1, true); }}>{p.titre}</button>
              </li>
            ))}
          </ul>
          <Link className="btn btn-dark btn-big" href="/soumission">Demander une soumission</Link>
        </div>
        <div ref={ref} className={vu ? 'deck in' : 'deck'} role="group" aria-roledescription="carrousel" aria-label="Services disponibles"
          onKeyDown={clavier}
          onPointerEnter={(ev) => ev.pointerType !== 'touch' && setRetenu(true)} onPointerLeave={(ev) => ev.pointerType !== 'touch' && setRetenu(false)}
          onFocus={() => setRetenu(true)} onBlur={(ev) => !ev.currentTarget.contains(ev.relatedTarget) && setRetenu(false)}>
          <div ref={scene} className="deck-stage" onPointerMove={bouger} onPointerDown={appuyer} onPointerUp={lacher} onPointerCancel={lacher} onPointerLeave={() => setDessus(false)}>
            {PRESTATIONS.map((p, i) => {
              const pos = (i - devant + N) % N;
              const vole = envol?.index === i;
              const tiree = pos === 0 && glisse !== null;
              const classes = ['card', vole && 'fly', vole && envol.sous && 'sous', tiree && 'drag', pos === 0 && dessus && 'over'].filter(Boolean).join(' ');
              const style = vole ? { '--sens': envol.sens } : tiree ? { '--dx': `${glisse}px`, '--rot': `${glisse / 24}deg` } : undefined;
              return (
                <article key={p.titre} className={classes} data-pos={pos} aria-hidden={pos !== 0} style={style as CSSProperties}>
                  <figure className="card-media"><Photo cle={p.photo} sizes="(max-width: 900px) 92vw, 640px" /></figure>
                  <p className="card-kicker">Nettoyage commercial</p>
                  <h3>{p.titre}</h3>
                  <p>{p.texte}</p>
                </article>
              );
            })}
            <span ref={bulle} className={dessus ? 'deck-bubble show' : 'deck-bubble'} aria-hidden="true">Glisser</span>
          </div>
          <div className="deck-controls">
            <button type="button" className="deck-btn" aria-label="Service précédent" onClick={() => aller(devant, devant - 1, -1, true)}><Trait d="M19 12H5M11 6l-6 6 6 6" /></button>
            {!calme && (
              <button type="button" className="deck-btn deck-pause" aria-pressed={arrete} aria-label={arrete ? 'Reprendre le défilement automatique' : 'Arrêter le défilement automatique'} onClick={() => setArrete(!arrete)}>
                <Trait d={arrete ? 'M8 5l11 7-11 7z' : 'M9 6v12M15 6v12'} />
              </button>
            )}
            <button type="button" className="deck-btn" aria-label="Service suivant" onClick={() => aller(devant, devant + 1, 1, true)}><Trait d="M5 12h14M13 6l6 6-6 6" /></button>
          </div>
          <p className="sr" aria-live="polite">{annonce}</p>
        </div>
      </div>
    </section>
  );
}
