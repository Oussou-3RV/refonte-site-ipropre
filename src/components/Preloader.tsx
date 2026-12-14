'use client';
import { useEffect, useState } from 'react';
import { mouvementReduit } from '@/lib/hooks';

type Etat = 'charge' | 'sort' | 'fini';

const attendre = (ms: number) => new Promise<void>((resoudre) => setTimeout(resoudre, ms));

/**
 * Le logo au centre de l'écran pendant le chargement du site.
 * Il reste au moins 1,8 s (pour qu'on le voie) et au plus 4 s (pour ne jamais bloquer).
 * Il est déjà présent dans le HTML envoyé par le serveur : aucune page blanche avant lui.
 */
export function Preloader() {
  const [etat, setEtat] = useState<Etat>('charge');

  useEffect(() => {
    let actif = true;
    const pageChargee = new Promise<void>((resoudre) => {
      if (document.readyState === 'complete') resoudre();
      else window.addEventListener('load', () => resoudre(), { once: true });
    });
    Promise.all([
      attendre(mouvementReduit() ? 400 : 1800),
      Promise.race([Promise.all([pageChargee, document.fonts.ready]), attendre(4000)]),
    ]).then(() => {
      if (!actif) return;
      setEtat('sort');
      document.documentElement.classList.add('pret');
      window.dispatchEvent(new Event('ipropre:pret'));
    });
    return () => {
      actif = false;
    };
  }, []);

  useEffect(() => {
    if (etat !== 'sort') return;
    const minuterie = setTimeout(() => setEtat('fini'), 900);
    return () => clearTimeout(minuterie);
  }, [etat]);

  if (etat === 'fini') return null;

  return (
    <div className={`preloader ${etat}`} role="status" aria-label="Chargement du site iPropre">
      <div className="preloader-logo" aria-hidden="true">
        {/* La version pâle, puis la version pleine qui se remplit de bas en haut. */}
        <img className="pale" src="/logo-blanc.svg" alt="" width={208} height={306} />
        <img className="plein" src="/logo-blanc.svg" alt="" width={208} height={306} />
      </div>
      <span className="preloader-barre" aria-hidden="true"><span /></span>
    </div>
  );
}
