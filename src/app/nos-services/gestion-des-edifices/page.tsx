import type { Metadata } from 'next';
import { BandeauSoumission, HeroPage, mietteServices, Points, Vignette } from '@/components/Blocs';
import { GESTION } from '@/data/contenu';

export const metadata: Metadata = { title: 'Gestion des Édifices', description: 'Service intégré de gestion des édifices.' };

export default function GestionDesEdifices() {
  return (
    <>
      <HeroPage titre="Gestion des Édifices" accroche={GESTION.intro} photo="technique" miettes={mietteServices('Gestion des Édifices')} />
      <section className="section" id="presentation">
        <div className="wrap prose-split">
          <h2>Un service professionnel créé pour nos clients</h2>
          <div>{GESTION.presentation.map((p) => <p key={p}>{p}</p>)}</div>
        </div>
      </section>
      <section className="section section-mist" id="vedette">
        <div className="wrap">
          <h2 className="title">Services en vedette</h2>
          <Points points={GESTION.vedette} className="def-cols" />
        </div>
      </section>
      <section className="section" id="avantages">
        <div className="wrap">
          <h2 className="title">Les avantages de ce type de service</h2>
          <div className="with-photo">
            <Points points={GESTION.avantages} className="def-list" />
            <Vignette photo="couloir" haute />
          </div>
        </div>
      </section>
      <BandeauSoumission />
    </>
  );
}
