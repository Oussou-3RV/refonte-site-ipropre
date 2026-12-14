'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { chercher, extrait, plier, termes } from '@/lib/recherche';

// Surligne les mots trouvés. React échappe le texte : la saisie n'est jamais interprétée comme du HTML.
function surligner(texte: string, mots: string[]) {
  const plat = [...texte].map((c) => plier(c)[0] ?? c).join('');
  const marques: [number, number][] = [];
  for (const mot of mots) {
    for (let i = plat.indexOf(mot); i !== -1; i = plat.indexOf(mot, i + mot.length)) marques.push([i, i + mot.length]);
  }
  marques.sort((a, b) => a[0] - b[0]);
  const morceaux: ReactNode[] = [];
  let fin = 0;
  for (const [a, b] of marques) {
    if (a < fin) continue;
    morceaux.push(texte.slice(fin, a), <mark key={a}>{texte.slice(a, b)}</mark>);
    fin = b;
  }
  morceaux.push(texte.slice(fin));
  return morceaux;
}

export function Resultats({ requete, onChoisir }: { requete: string; onChoisir?: () => void }) {
  const mots = termes(requete);
  const trouves = chercher(requete);
  const statut = !mots.length
    ? requete.trim() ? 'Tapez au moins deux caractères.' : ''
    : trouves.length
      ? `${trouves.length} résultat${trouves.length > 1 ? 's' : ''}`
      : 'Aucun résultat. Essayez un autre mot, comme « vitres » ou « soumission ».';
  return (
    <>
      <p className="search-status" role="status">{statut}</p>
      <ul className="results">
        {trouves.slice(0, 12).map((r) => (
          <li key={r.url}>
            <Link href={r.url} onClick={onChoisir}>
              <strong>{surligner(r.titre, mots)}</strong>
              <small>{r.page}</small>
              <span>{surligner(extrait(r.texte, mots), mots)}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

/** La fenêtre de recherche ouverte depuis le menu. */
export function FenetreRecherche({ ouverte, onFermer }: { ouverte: boolean; onFermer: () => void }) {
  const dialogue = useRef<HTMLDialogElement>(null);
  const champ = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const [requete, setRequete] = useState('');

  useEffect(() => {
    const d = dialogue.current;
    if (!d) return;
    if (ouverte && !d.open) {
      d.showModal();
      champ.current?.focus();
    }
    if (!ouverte && d.open) d.close();
  }, [ouverte]);

  const envoyer = (ev: FormEvent) => {
    ev.preventDefault();
    onFermer();
    router.push(`/recherche?q=${encodeURIComponent(requete)}`);
  };

  return (
    <dialog ref={dialogue} className="search-dialog" aria-labelledby="titre-recherche" onClose={onFermer} onClick={(ev) => ev.target === ev.currentTarget && onFermer()}>
      <div className="wrap">
        <div className="search-head">
          <h2 id="titre-recherche">Rechercher sur le site</h2>
          <button type="button" className="search-close" onClick={onFermer}>Fermer</button>
        </div>
        <form role="search" onSubmit={envoyer}>
          <label className="sr" htmlFor="q-dialog">Votre recherche</label>
          <input ref={champ} id="q-dialog" type="search" value={requete} onChange={(ev) => setRequete(ev.target.value)} placeholder="Par exemple : vitres, formation, tapis" autoComplete="off" />
          <button className="btn btn-gold" type="submit">Rechercher</button>
        </form>
        <Resultats requete={requete} onChoisir={onFermer} />
      </div>
    </dialog>
  );
}
