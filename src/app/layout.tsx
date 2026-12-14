import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import type { ReactNode } from 'react';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { Preloader } from '@/components/Preloader';
import { SITE } from '@/data/site';
import '@/styles/base.css';
import '@/styles/entete.css';
import '@/styles/accueil.css';
import '@/styles/pages.css';
import '@/styles/a-propos.css';
import '@/styles/cartes.css';
import '@/styles/formulaires.css';
import '@/styles/nouveautes.css';

// Les polices sont dans le projet : aucun appel à un serveur extérieur.
const titre = localFont({ src: '../fonts/bricolage.woff2', variable: '--font-titre', weight: '200 800', declarations: [{ prop: 'font-stretch', value: '75% 100%' }], display: 'swap' });
const texte = localFont({ src: '../fonts/instrument.woff2', variable: '--font-texte', weight: '400 700', display: 'swap' });

export const metadata: Metadata = {
  title: { default: 'iPropre, votre leader en entretien ménager', template: '%s | iPropre' },
  description: 'Nettoyage commercial, consulting et formations, gestion des édifices.',
  robots: SITE.officiel ? { index: true, follow: true } : { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: '#000000' };

// Exécuté avant l'affichage : signale que JavaScript est actif, avec un filet de sécurité
// qui libère la page si le reste ne se chargeait pas.
const AMORCE = `var d=document.documentElement;d.classList.add('js');setTimeout(function(){d.classList.add('pret')},8000)`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr-CA" className={`${titre.variable} ${texte.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: AMORCE }} />
      </head>
      <body>
        <Preloader />
        <a className="skip" href="#contenu">Aller au contenu</a>
        {!SITE.officiel && <p className="badge-maquette">Maquette, site non officiel</p>}
        <Header />
        <main id="contenu">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
