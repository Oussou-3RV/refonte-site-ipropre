// Coordonnées et liens utilisés un peu partout. Un seul endroit à modifier.
export const SITE = {
  officiel: process.env.NEXT_PUBLIC_SITE_OFFICIEL === 'true',
  courriel: 'info@ipropre.ca',
  telephone: '+1 819-995-2414',
  telephoneLien: 'tel:+18199952414',
  adresse: ['3085, autoroute Jean-Noël-Lavoie, bureau 202', 'Laval (Québec) H7P 4W5, Canada'],
  rendezVous: 'https://calendar.app.google/VqCQaKeNBtuLn11Z9',
  candidature: 'https://docs.google.com/forms/d/e/1FAIpQLSf91P4i9wM0v-cTdy6m8_pdlwMhsuFFHQpXhdUO4Rjrk7_wqQ/viewform',
  carte: 'https://maps.app.goo.gl/3X3L8D9BASxw7KAAA',
  carteIntegree:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5585.825504104032!2d-73.7639632179847!3d45.57219309649714!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4cc923e5abd459a1%3A0xc483d792af2783f1!2siPropre!5e0!3m2!1sfr!2sca!4v1727792474868!5m2!1sfr!2sca',
  sociaux: [
    { nom: 'Facebook', icone: 'facebook', url: 'https://www.facebook.com/profile.php?id=61560221206260' },
    { nom: 'Instagram', icone: 'instagram', url: 'https://www.instagram.com/ipropre_inc/' },
    { nom: 'LinkedIn', icone: 'linkedin', url: 'https://www.linkedin.com/company/ipropre-inc/' },
    { nom: 'YouTube', icone: 'youtube', url: 'https://www.youtube.com/@iPropre' },
  ],
} as const;
