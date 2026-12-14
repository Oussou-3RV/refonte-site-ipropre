import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { FilAriane } from '@/components/Blocs';
import { Reveal } from '@/components/Reveal';
import { TexteEnBlocs } from '@/components/TexteEnBlocs';
import { EMPLOI_COMMUN, EMPLOIS } from '@/data/emplois';
import { SITE } from '@/data/site';

type Props = { params: Promise<{ slug: string }> };

// Les pages des postes sont générées au moment du « build » : ajouter un poste dans data/emplois.ts suffit.
export const generateStaticParams = () => EMPLOIS.map(({ slug }) => ({ slug }));
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const poste = EMPLOIS.find((j) => j.slug === slug);
  return poste ? { title: poste.titre, description: `Poste de ${poste.titre} à Trois-Rivières.` } : {};
}

export default async function Poste({ params }: Props) {
  const { slug } = await params;
  const poste = EMPLOIS.find((j) => j.slug === slug);
  if (!poste) notFound();
  return (
    <div className="wrap job">
      <article className="doc">
        <FilAriane miettes={[{ nom: 'Accueil', href: '/' }, { nom: 'Carrières', href: '/#carrieres' }, { nom: poste.titre }]} />
        <h1>{poste.titre}</h1>
        <p className="intro">Trois-Rivières (Québec). Publié le {poste.date}.</p>
        <p>{EMPLOI_COMMUN}</p>
        {poste.sections.map((s) => (
          <div key={s.titre}>
            <h2>{s.titre}</h2>
            <TexteEnBlocs blocs={s.blocs} />
          </div>
        ))}
        <h2>Postuler</h2>
        <p>Remplissez le formulaire pour postuler à nos offres d’emploi.</p>
        <p><a className="btn btn-gold btn-big" href={SITE.candidature} target="_blank" rel="noopener">Postuler par Google Forms</a></p>
      </article>
      <aside><Reveal as="figure" className="photo"><img src={poste.image} alt={poste.alt} /></Reveal></aside>
    </div>
  );
}
