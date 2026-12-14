import Link from 'next/link';
import { Aigle } from '@/components/Aigle';
import { Compteur } from '@/components/Compteur';
import { FormulaireSoumission } from '@/components/Formulaires';
import { Photo } from '@/components/Photo';
import { Reveal } from '@/components/Reveal';
import { RaccourcisServices, Vitrine } from '@/components/Vitrine';
import { ECOSYSTEME, PILIERS } from '@/data/contenu';
import { EMPLOIS } from '@/data/emplois';
import { SITE } from '@/data/site';

export default function Accueil() {
  return (
    <>
      <section className="hero-home" id="haut">
        {/* La photo de fond, floutée par le CSS. Pour la changer : la clé « couloir » (voir data/photos.ts). */}
        <div className="hero-fond" aria-hidden="true"><Photo cle="couloir" prioritaire decorative /></div>
        <div className="wrap hero-in">
          <Aigle />
          <div className="hero-copy">
            <h1><span>Votre leader</span> <span>en entretien</span> <span>ménager</span></h1>
            <p className="lead">Nettoyage commercial, gestion des édifices, consultations et formations&nbsp;: iPropre est votre partenaire dans votre succès.</p>
            <div className="actions">
              <Link className="btn btn-gold btn-big" href="/soumission">Demander une soumission</Link>
              <a className="btn btn-line btn-big" href="#services">Voir nos services</a>
            </div>
          </div>
        </div>
        <RaccourcisServices />
      </section>

      <Vitrine />

      <section className="stats" aria-label="iPropre en chiffres">
        <dl className="wrap">
          <div className="stat-big"><dd><Compteur valeur={170000} /><small> pi²</small></dd><dt>de superficie nettoyée par jour</dt></div>
          <div><dd><Compteur valeur={1129} /></dd><dt>bureaux nettoyés par jour</dt></div>
          <div><dd><span>1</span></dd><dt>insatisfait en 8 ans</dt></div>
        </dl>
      </section>

      <section className="section" id="piliers">
        <div className="wrap">
          <h2 className="title">Nos piliers de réussite</h2>
          <p className="intro">Performance, fiabilité et développement.</p>
        </div>
        <ul className="equations">
          {PILIERS.map(([a, b, c]) => (
            <li key={a}>
              <Reveal className="wrap eq reveal">
                <h3>{a}</h3>
                <p>
                  <span className="sr">égale </span><span className="op" aria-hidden="true">=</span><span>{b}</span>
                  <span className="op" aria-hidden="true">+</span><span className="sr"> plus </span><span>{c}</span>
                </p>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section className="ecosystem" id="ecosysteme">
        <figure className="eco-media"><Photo cle="silhouette" /></figure>
        <div className="wrap eco-text">
          <Reveal as="p" className="statement reveal">{ECOSYSTEME}</Reveal>
          <p><Link className="btn btn-gold btn-big" href="/soumission">Prenez un rendez-vous</Link></p>
        </div>
      </section>

      <section className="section section-mist" id="nous-joindre">
        <div className="wrap split-form">
          <div>
            <h2 className="title">Laissez-nous vous contacter</h2>
            <p className="intro">Profitez de notre expertise et réservez votre rendez-vous pour découvrir l’écosystème unique d’iPropre et obtenir une offre personnalisée, adaptée à vos besoins.</p>
            <p><a className="btn btn-dark btn-big" href={SITE.rendezVous} target="_blank" rel="noopener">Fixez un rendez-vous en ligne</a></p>
          </div>
          <FormulaireSoumission id="accueil" />
        </div>
      </section>

      <section className="section section-dark" id="carrieres">
        <div className="wrap">
          <h2 className="title">Rejoignez-nous</h2>
          <p className="intro">Les postes disponibles.</p>
          <ul className="jobs">
            {EMPLOIS.map((j) => (
              <Reveal as="li" key={j.slug}>
                <Link href={`/emplois/${j.slug}`}>
                  <img src={j.image} alt={j.alt} loading="lazy" />
                  <h3>{j.titre}</h3>
                  <p>Trois-Rivières. Publié le {j.date}.</p>
                  <span className="more">Voir les détails</span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
