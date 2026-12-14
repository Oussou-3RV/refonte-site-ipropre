import type { Metadata } from 'next';
import Link from 'next/link';
import { BandeauSoumission, HeroPage } from '@/components/Blocs';
import { Photo } from '@/components/Photo';
import { APERCU_SERVICES } from '@/data/services';

export const metadata: Metadata = { title: 'Nos services', description: 'Les services d’entretien professionnel d’iPropre.' };

export default function NosServices() {
  return (
    <>
      <HeroPage titre="Nos services" accroche="Explorez nos services d’entretien professionnel et notre engagement pour la qualité et l’innovation."
        photo="surface" miettes={[{ nom: 'Accueil', href: '/' }, { nom: 'Nos services' }]} />
      <section className="panneaux" id="liste">
        {APERCU_SERVICES.map((s) => (
          <article className="panneau" key={s.href} id={s.href.split('/').pop()}>
            <figure className="panneau-fond"><Photo cle={s.photo} sizes="(max-width: 900px) 100vw, 50vw" /></figure>
            <div className="panneau-texte">
              <h2>{s.titre}</h2>
              <p>{s.texte}</p>
              <Link className="btn btn-gold" href={s.href}>{s.lien}</Link>
            </div>
          </article>
        ))}
      </section>
      <BandeauSoumission />
    </>
  );
}
