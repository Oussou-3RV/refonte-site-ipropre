'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { PHOTOS } from '@/data/photos';
import { SERVICES } from '@/data/services';
import { SITE } from '@/data/site';
import { Icone } from './Icone';
import { FenetreRecherche } from './Recherche';

const mobile = () => window.matchMedia('(max-width: 1100px)').matches;

export function Header() {
  const chemin = usePathname();
  const [menu, setMenu] = useState(false);
  const [sous, setSous] = useState(false);
  const [recherche, setRecherche] = useState(false);
  const [defile, setDefile] = useState(false);
  const bloc = useRef<HTMLLIElement>(null);

  const fermer = useCallback(() => {
    setMenu(false);
    setSous(false);
  }, []);
  const fermerRecherche = useCallback(() => setRecherche(false), []);

  useEffect(() => {
    const auDefilement = () => setDefile(window.scrollY > 10);
    auDefilement();
    window.addEventListener('scroll', auDefilement, { passive: true });
    return () => window.removeEventListener('scroll', auDefilement);
  }, []);

  // Changer de page referme tout.
  useEffect(() => {
    fermer();
    setRecherche(false);
  }, [chemin, fermer]);

  // Menu mobile ouvert : le reste de la page est figé.
  useEffect(() => {
    document.body.style.overflow = menu ? 'hidden' : '';
    document.querySelectorAll<HTMLElement>('main, body > section, body > footer').forEach((el) => (el.inert = menu));
  }, [menu]);

  useEffect(() => {
    const clavier = (ev: KeyboardEvent) => ev.key === 'Escape' && fermer();
    const clic = (ev: MouseEvent) => !mobile() && !bloc.current?.contains(ev.target as Node) && setSous(false);
    const largeur = window.matchMedia('(max-width: 1100px)');
    document.addEventListener('keydown', clavier);
    document.addEventListener('click', clic);
    largeur.addEventListener('change', fermer);
    return () => {
      document.removeEventListener('keydown', clavier);
      document.removeEventListener('click', clic);
      largeur.removeEventListener('change', fermer);
    };
  }, [fermer]);

  const courant = (href: string) => (chemin === href ? ('page' as const) : undefined);
  const transparent = chemin === '/' && !defile && !menu;
  const classes = ['site-header', defile && 'scrolled', transparent && 'transparent'].filter(Boolean).join(' ');

  return (
    <>
      <header className={classes}>
        <div className="wrap header-in">
          <Link className="logo" href="/" aria-label="iPropre, accueil">
            <img src="/logo-blanc.svg" width={208} height={306} alt="iPropre" />
          </Link>
          <button className="burger" type="button" aria-expanded={menu} aria-controls="menu" onClick={() => setMenu(!menu)}>
            <span /><span /><span /><span className="sr">Menu</span>
          </button>
          <nav id="menu" className={menu ? 'nav open' : 'nav'} aria-label="Navigation principale">
            <ul className="nav-list">
              <li><Link className="nav-link" href="/" aria-current={courant('/')} onClick={fermer}>Accueil</Link></li>
              <li
                ref={bloc}
                className={chemin.startsWith('/nos-services') ? 'has-sub is-current' : 'has-sub'}
                onPointerEnter={(ev) => ev.pointerType === 'mouse' && !mobile() && setSous(true)}
                onPointerLeave={(ev) => ev.pointerType === 'mouse' && !mobile() && setSous(false)}
                onBlur={(ev) => !mobile() && !ev.currentTarget.contains(ev.relatedTarget) && setSous(false)}
              >
                <Link className="nav-link" href="/nos-services" aria-current={courant('/nos-services')} onClick={fermer}>Nos services</Link>
                <button className="sub-toggle" type="button" aria-expanded={sous} aria-controls="sous-menu" aria-label="Afficher les trois services" onClick={() => setSous(!sous)}>
                  <Icone nom="chevron" />
                </button>
                <ul id="sous-menu" className={sous ? 'sub open' : 'sub'}>
                  {SERVICES.map((s) => (
                    <li key={s.href}>
                      <Link href={s.href} aria-current={courant(s.href)} onClick={fermer}>
                        <span className="sub-img" aria-hidden="true">
                          <img className="ph" src={`https://images.unsplash.com/photo-${PHOTOS[s.photo].id}?auto=format&fit=crop&w=160&h=120&q=60`} alt="" loading="lazy" />
                        </span>
                        <span>{s.nom}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
              <li><Link className="nav-link" href="/a-propos" aria-current={courant('/a-propos')} onClick={fermer}>À propos</Link></li>
              <li><Link className="nav-link" href="/soumission" aria-current={courant('/soumission')} onClick={fermer}>Soumission</Link></li>
              <li>
                <button type="button" className="nav-link search-open" onClick={() => { fermer(); setRecherche(true); }}>
                  <Icone nom="search" /><span>Recherche</span>
                </button>
              </li>
            </ul>
            <a className="btn btn-gold header-cta" href={SITE.rendezVous} target="_blank" rel="noopener">Prendre rendez-vous</a>
          </nav>
        </div>
      </header>
      <FenetreRecherche ouverte={recherche} onFermer={fermerRecherche} />
    </>
  );
}
