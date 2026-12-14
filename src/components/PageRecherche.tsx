'use client';
import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Resultats } from './Recherche';

export function PageRecherche() {
  const demandee = useSearchParams().get('q') ?? '';
  const [requete, setRequete] = useState(demandee);
  useEffect(() => setRequete(demandee), [demandee]);

  return (
    <>
      <form action="/recherche" method="get" role="search" onSubmit={(ev) => ev.preventDefault()}>
        <label className="sr" htmlFor="q-page">Votre recherche</label>
        <input id="q-page" name="q" type="search" placeholder="Par exemple : vitres, formation, tapis" value={requete} onChange={(ev) => setRequete(ev.target.value)} />
        <button className="btn btn-gold" type="submit">Rechercher</button>
      </form>
      <Resultats requete={requete} />
    </>
  );
}
