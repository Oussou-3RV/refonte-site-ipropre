'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react';
import { SERVICES } from '@/data/services';
import { SITE } from '@/data/site';
import { Icone } from './Icone';
import { Photo } from './Photo';
import { FenetreRecherche } from './Recherche';

const mobile = () => window.matchMedia('(max-width: 1100px)').matches;

export function Header() {
  const chemin = usePathname();
  const [menu, setMenu] = useState(false);
  const [sous, setSous] = useState(false);
  const [recherche, setRecherche] = useState(false);
  const [defile, setDefile] = useState(false);
  const bloc = useRef<HTMLLIElement>(null);
  const piste = useRef<HTMLDivElement>(null);
  const [survol, setSurvol] = useState<number | null>(null);
  const [pastille, setPastille] = useState<{ x: number; largeur: number } | null>(null);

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
    setSurvol(null);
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

  // La pastille blanche glisse vers le lien survolé, sinon revient sur la page en cours.
  const rang = chemin === '/' ? 0 : chemin.startsWith('/nos-services') ? 1 : chemin === '/a-propos' ? 2 : chemin === '/soumission' ? 3 : null;
  const vise = survol ?? (sous ? 1 : rang);

  useEffect(() => {
    const conteneur = piste.current!;
    const mesurer = () => {
      const element = vise === null ? null : conteneur.querySelectorAll<HTMLElement>('.nav-list > li')[vise];
      setPastille(element ? { x: element.offsetLeft, largeur: element.offsetWidth } : null);
    };
    mesurer();
    const observateur = new ResizeObserver(mesurer);
    observateur.observe(conteneur);
    return () => observateur.disconnect();
  }, [vise]);

  const survoler = (i: number) => (ev: PointerEvent) => ev.pointerType === 'mouse' && !mobile() && setSurvol(i);
  const classe = (i: number, base = '') => [base, pastille && vise === i && 'sous'].filter(Boolean).join(' ') || undefined;

  const courant = (href: string) => (chemin === href ? ('page' as const) : undefined);
  const classes = ['site-header', defile && 'scrolled', menu && 'menu-ouvert'].filter(Boolean).join(' ');

  return (
    <>
      <header className={classes}>
        <div className="header-in">
          <Link className="logo" href="/" aria-label="iPropre, accueil" onClick={fermer}>
            <img src="/logo-horizontal.svg" width={6958} height={2432} alt="iPropre" />
          </Link>

          <nav id="menu" className={menu ? 'nav open' : 'nav'} aria-label="Navigation principale">
            <div ref={piste} className="nav-track" onPointerLeave={() => setSurvol(null)}>
              <span className="nav-pill" aria-hidden="true" style={pastille ? { width: pastille.largeur, transform: `translateX(${pastille.x}px)`, opacity: 1 } : undefined} />
              <ul className={pastille ? 'nav-list mesuree' : 'nav-list'}>
                <li className={classe(0)} onPointerEnter={survoler(0)}>
                  <Link className="nav-link" href="/" aria-current={courant('/')} onClick={fermer}>Accueil</Link>
                </li>
                <li
                  ref={bloc}
                  className={classe(1, chemin.startsWith('/nos-services') ? 'has-sub is-current' : 'has-sub')}
                  onPointerEnter={(ev) => { survoler(1)(ev); if (ev.pointerType === 'mouse' && !mobile()) setSous(true); }}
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
                          <span className="sub-img" aria-hidden="true"><Photo cle={s.photo} sizes="260px" decorative /></span>
                          <strong>{s.nom}</strong>
                          <small>{s.resume}</small>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
                <li className={classe(2)} onPointerEnter={survoler(2)}>
                  <Link className="nav-link" href="/a-propos" aria-current={courant('/a-propos')} onClick={fermer}>À propos</Link>
                </li>
                <li className={classe(3)} onPointerEnter={survoler(3)}>
                  <Link className="nav-link" href="/soumission" aria-current={courant('/soumission')} onClick={fermer}>Soumission</Link>
                </li>
              </ul>
            </div>
            <a className="btn btn-gold btn-big menu-cta" href={SITE.rendezVous} target="_blank" rel="noopener">Prendre rendez-vous</a>
          </nav>

          <div className="header-actions">
            <button type="button" className="search-open" aria-label="Recherche" onClick={() => { fermer(); setRecherche(true); }}>
              <Icone nom="search" />
            </button>
            <a className="btn btn-gold header-cta" href={SITE.rendezVous} target="_blank" rel="noopener">Prendre rendez-vous</a>
            <button className="burger" type="button" aria-expanded={menu} aria-controls="menu" onClick={() => setMenu(!menu)}>
              <span /><span /><span className="sr">Menu</span>
            </button>
          </div>
        </div>
      </header>
      <FenetreRecherche ouverte={recherche} onFermer={fermerRecherche} />
    </>
  );
}
