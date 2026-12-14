import type { Metadata } from 'next';
import { TexteEnBlocs } from '@/components/TexteEnBlocs';
import { POLITIQUE, POLITIQUE_INTRO } from '@/data/politique';

export const metadata: Metadata = { title: 'Politique de confidentialité', description: 'Protection des données personnelles chez iPropre.' };

export default function Politique() {
  return (
    <div className="wrap doc">
      <h1>Politique de confidentialité et de protection des données personnelles</h1>
      <p className="intro">{POLITIQUE_INTRO}</p>
      <ol className="toc">{POLITIQUE.map((s, i) => <li key={s.titre}><a href={`#p${i + 1}`}>{s.titre}</a></li>)}</ol>
      {POLITIQUE.map((s, i) => (
        <section key={s.titre} id={`p${i + 1}`}>
          <h2>{i + 1}. {s.titre}</h2>
          <TexteEnBlocs blocs={s.blocs} />
        </section>
      ))}
    </div>
  );
}
