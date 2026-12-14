import type { Metadata } from 'next';
import { Points } from '@/components/Blocs';
import { FormulaireSoumission } from '@/components/Formulaires';
import { GARANTIES, SOUMISSION } from '@/data/contenu';
import { SITE } from '@/data/site';

export const metadata: Metadata = { title: 'Demande de soumission', description: 'Demandez une soumission pour des services d’entretien.' };

export default function Soumission() {
  return (
    <>
      <section className="section section-dark quote-page" id="demande">
        <div className="wrap split-form">
          <div>
            <h1>Demande de soumission</h1>
            <p className="lead">{SOUMISSION.accroche}</p>
            <p>{SOUMISSION.texte}</p>
            <p><a className="btn btn-line btn-big" href={SITE.rendezVous} target="_blank" rel="noopener">Fixez un rendez-vous en ligne</a></p>
            <p>Ou laissez-nous vous contacter à l’aide du formulaire.</p>
          </div>
          <FormulaireSoumission id="soumission" />
        </div>
      </section>
      <section className="section" id="garanties">
        <div className="wrap">
          <h2 className="title">Ce qui accompagne votre service</h2>
          <Points points={GARANTIES} className="def-cols" />
        </div>
      </section>
    </>
  );
}
