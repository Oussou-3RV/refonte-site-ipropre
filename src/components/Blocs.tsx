// Petits blocs réutilisés par plusieurs pages (composants serveur).
import Link from 'next/link';
import type { Point } from '@/data/contenu';
import type { ClePhoto } from '@/data/photos';
import { SITE } from '@/data/site';
import { Photo } from './Photo';
import { Reveal } from './Reveal';

export type Miette = { nom: string; href?: string };

export function FilAriane({ miettes }: { miettes: Miette[] }) {
  return (
    <nav aria-label="Fil d’Ariane">
      <ol className="crumbs">
        {miettes.map((m) => (m.href ? <li key={m.nom}><Link href={m.href}>{m.nom}</Link></li> : <li key={m.nom} aria-current="page">{m.nom}</li>))}
      </ol>
    </nav>
  );
}

export const mietteServices = (nom: string): Miette[] => [{ nom: 'Accueil', href: '/' }, { nom: 'Nos services', href: '/nos-services' }, { nom }];

export function HeroPage({ titre, accroche, photo, miettes }: { titre: string; accroche: string; photo: ClePhoto; miettes: Miette[] }) {
  return (
    <section className="hero-page">
      <figure className="hero-media"><Photo cle={photo} prioritaire /></figure>
      <div className="wrap hero-page-text">
        <FilAriane miettes={miettes} />
        <h1>{titre}</h1>
        <p className="lead">{accroche}</p>
      </div>
    </section>
  );
}

export function BandeauSoumission() {
  return (
    <section className="banner">
      <div className="wrap banner-in">
        <h2>Demandez votre soumission</h2>
        <div className="actions">
          <Link className="btn btn-gold btn-big" href="/soumission">Soumission</Link>
          <a className="btn btn-line btn-big" href={SITE.rendezVous} target="_blank" rel="noopener">Fixer un rendez-vous en ligne</a>
        </div>
      </div>
    </section>
  );
}

export function Points({ points, className }: { points: readonly Point[]; className: string }) {
  return (
    <ul className={className}>
      {points.map((p) => (
        <Reveal as="li" key={p.titre}><h3>{p.titre}</h3><p>{p.texte}</p></Reveal>
      ))}
    </ul>
  );
}

export function Vignette({ photo, haute = false }: { photo: ClePhoto; haute?: boolean }) {
  return (
    <Reveal as="figure" className={haute ? 'photo tall' : 'photo'}>
      <Photo cle={photo} sizes="(max-width: 860px) 100vw, 50vw" />
    </Reveal>
  );
}
