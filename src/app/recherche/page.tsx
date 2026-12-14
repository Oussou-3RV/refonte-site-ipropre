import type { Metadata } from 'next';
import { Suspense } from 'react';
import { PageRecherche } from '@/components/PageRecherche';

export const metadata: Metadata = { title: 'Recherche', description: 'Rechercher dans le contenu du site.' };

export default function Recherche() {
  return (
    <div className="wrap doc search-page">
      <h1>Recherche</h1>
      <Suspense>
        <PageRecherche />
      </Suspense>
      <noscript><p>La recherche a besoin de JavaScript. Activez-le dans votre navigateur.</p></noscript>
    </div>
  );
}
