import type { Metadata } from 'next';
import { Aigle } from '@/components/Aigle';
import { BandeauSoumission, FilAriane } from '@/components/Blocs';
import { Philosophie } from '@/components/Philosophie';
import { Photo } from '@/components/Photo';
import { Reveal } from '@/components/Reveal';
import { Roue } from '@/components/Roue';
import { A_PROPOS } from '@/data/contenu';

export const metadata: Metadata = { title: 'À propos', description: 'Qui est iPropre et comment nous travaillons.' };

export default function APropos() {
  return (
    <>
      <section className="hero-about">
        <div className="hero-about-mark"><Aigle /></div>
        <div className="wrap">
          <h1>À propos</h1>
          <FilAriane miettes={[{ nom: 'Accueil', href: '/' }, { nom: 'À propos' }]} />
        </div>
      </section>
      <section className="welcome" id="bienvenue">
        <div className="wrap">
          <Reveal as="h2" className="drop">Bienvenue chez <span className="nom">iPropre</span></Reveal>
          <Reveal as="p">{A_PROPOS.accroche}</Reveal>
        </div>
      </section>
      <section className="who" id="qui">
        <Reveal as="figure" className="photo who-photo"><Photo cle="couloir" sizes="(max-width: 860px) 100vw, 45vw" prioritaire /></Reveal>
        <div className="who-text">
          <Reveal as="h2" className="drop">Qui sommes-nous ?</Reveal>
          {A_PROPOS.qui.map((p) => <Reveal as="p" key={p}>{p}</Reveal>)}
        </div>
      </section>
      <section className="section philosophy" id="philosophie">
        <div className="wrap">
          <Reveal as="p" className="over reveal">iPropre</Reveal>
          <Reveal as="h2" className="drop">Notre philosophie de travail !</Reveal>
          <Philosophie />
        </div>
      </section>
      <section className="section section-mist" id="science">
        <div className="wrap science">
          <Roue />
          <div>
            <Reveal as="h2" className="drop">Science et expérience</Reveal>
            <ul className="ticks">{A_PROPOS.coches.map((c) => <Reveal as="li" key={c}>{c}</Reveal>)}</ul>
            {A_PROPOS.science.map((p) => <p key={p}>{p}</p>)}
          </div>
        </div>
      </section>
      <BandeauSoumission />
    </>
  );
}
