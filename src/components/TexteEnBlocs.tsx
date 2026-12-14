import { Fragment } from 'react';
import type { Bloc } from '@/data/emplois';
import { SITE } from '@/data/site';

// L'adresse courriel écrite dans un paragraphe devient un lien.
function avecCourriel(texte: string) {
  return texte.split(SITE.courriel).map((morceau, i) => (
    <Fragment key={i}>
      {i > 0 && <a href={`mailto:${SITE.courriel}`}>{SITE.courriel}</a>}
      {morceau}
    </Fragment>
  ));
}

/** Affiche des paragraphes et des listes venus des fichiers de données. */
export function TexteEnBlocs({ blocs }: { blocs: Bloc[] }) {
  return blocs.map((bloc, i) =>
    Array.isArray(bloc)
      ? <ul key={i}>{bloc.map((item) => <li key={item}>{item}</li>)}</ul>
      : <p key={i}>{avecCourriel(bloc)}</p>,
  );
}
