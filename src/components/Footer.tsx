import Link from 'next/link';
import { SITE } from '@/data/site';
import { FormulaireInfolettre } from './Formulaires';
import { Icone } from './Icone';

export function Footer() {
  return (
    <>
      <section className="newsletter" aria-labelledby="titre-infolettre">
        <div className="wrap split-news">
          <h2 id="titre-infolettre">Infolettre</h2>
          <FormulaireInfolettre />
        </div>
      </section>
      <section className="contact" id="contact" aria-labelledby="titre-contact">
        <div className="wrap">
          <h2 id="titre-contact">Contact et information</h2>
          <dl className="coords">
            <div><dt>Courriel</dt><dd><a href={`mailto:${SITE.courriel}`}>{SITE.courriel}</a></dd></div>
            <div><dt>Téléphone</dt><dd><a href={SITE.telephoneLien}>{SITE.telephone}</a></dd></div>
            <div><dt>Adresse iPropre</dt><dd><a href={SITE.carte} target="_blank" rel="noopener">{SITE.adresse[0]}<br />{SITE.adresse[1]}</a></dd></div>
          </dl>
        </div>
        <iframe className="map" title="Carte : bureau d’iPropre à Laval" src={SITE.carteIntegree} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      </section>
      <footer className="site-footer">
        <div className="wrap foot">
          <img src="/logo-blanc.svg" width={208} height={306} alt="iPropre" className="foot-logo" />
          <ul className="foot-links">
            <li><Link href="/politique-de-confidentialite">Politique de confidentialité</Link></li>
            <li><Link href="/soumission">Soumission</Link></li>
            <li><Link href="/a-propos">À propos</Link></li>
          </ul>
          <ul className="social">
            {SITE.sociaux.map((s) => (
              <li key={s.nom}><a href={s.url} target="_blank" rel="noopener" aria-label={s.nom}><Icone nom={s.icone} /></a></li>
            ))}
          </ul>
          <p className="legal">
            © Copyright <a href="https://www.linkedin.com/in/yasmine-sassi/" target="_blank" rel="noopener">Yasmine</a>.
            {!SITE.officiel && ' Maquette de refonte proposée, non officielle. Photos : Unsplash.'}
          </p>
        </div>
        <p className="foot-geant" aria-hidden="true">iPropre</p>
      </footer>
    </>
  );
}
