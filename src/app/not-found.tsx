import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Page introuvable' };

export default function Introuvable() {
  return (
    <div className="wrap doc">
      <h1>Page introuvable</h1>
      <p className="intro">Cette adresse n’existe pas ou a changé.</p>
      <p><Link className="btn btn-dark btn-big" href="/">Retour à l’accueil</Link></p>
    </div>
  );
}
