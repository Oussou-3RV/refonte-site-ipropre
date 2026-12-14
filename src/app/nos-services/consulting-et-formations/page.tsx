import type { Metadata } from 'next';
import { BandeauSoumission, HeroPage, mietteServices, Points } from '@/components/Blocs';
import { CONSULTING } from '@/data/contenu';

export const metadata: Metadata = { title: 'Consulting et Formations', description: 'Formation et consulting en entretien ménager professionnel.' };

export default function ConsultingEtFormations() {
  return (
    <>
      <HeroPage titre="Consulting et Formations" accroche={CONSULTING.intro} photo="formation" miettes={mietteServices('Consulting et Formations')} />
      <section className="section" id="programme">
        <div className="wrap prose-split">
          <h2>Former votre équipe, optimiser vos opérations</h2>
          <p>{CONSULTING.programme}</p>
        </div>
      </section>
      <section className="section section-mist" id="avantages">
        <div className="wrap">
          <h2 className="title">Les avantages d’un tel service</h2>
          <Points points={CONSULTING.avantages} className="def-cols two" />
        </div>
      </section>
      <BandeauSoumission />
    </>
  );
}
