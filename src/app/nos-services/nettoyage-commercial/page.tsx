import type { Metadata } from 'next';
import { BandeauSoumission, HeroPage, mietteServices, Points } from '@/components/Blocs';
import { CartesEmpilees } from '@/components/Cartes';
import { NETTOYAGE } from '@/data/contenu';

export const metadata: Metadata = { title: 'Nettoyage commercial', description: 'Service de nettoyage commercial professionnel pour les établissements de toutes tailles.' };

export default function NettoyageCommercial() {
  return (
    <>
      <HeroPage titre="Nettoyage commercial" accroche={NETTOYAGE.intro} photo="silhouette" miettes={mietteServices('Nettoyage commercial')} />
      <section className="section" id="bienvenue">
        <div className="wrap prose-split">
          <h2>Bienvenue chez iPropre</h2>
          <p>{NETTOYAGE.bienvenue}</p>
        </div>
      </section>
      <CartesEmpilees />
      <section className="section" id="engagements">
        <div className="wrap">
          <h2 className="title">Nos engagements</h2>
          <p className="intro">Les avantages de ce type de service.</p>
          <Points points={NETTOYAGE.engagements} className="def-cols" />
        </div>
      </section>
      <section className="section section-dark" id="principe">
        <div className="wrap prose-split">
          <h2>Principe de travail</h2>
          <div>{NETTOYAGE.principe.map((p) => <p key={p}>{p}</p>)}</div>
        </div>
      </section>
      <BandeauSoumission />
    </>
  );
}
