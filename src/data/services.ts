import type { ClePhoto } from './photos';

export const SERVICES = [
  { href: '/nos-services/nettoyage-commercial', nom: 'Nettoyage commercial', photo: 'menage', resume: 'Planchers, vitres et tapis' },
  { href: '/nos-services/consulting-et-formations', nom: 'Consulting et Formations', photo: 'formation', resume: 'Des programmes sur mesure pour votre équipe' },
  { href: '/nos-services/gestion-des-edifices', nom: 'Gestion des Édifices', photo: 'technique', resume: 'Maintenance, suivi et réparations' },
] as const satisfies ReadonlyArray<{ href: string; nom: string; photo: ClePhoto; resume: string }>;

export const DIAPOS = [
  { href: '/nos-services/nettoyage-commercial', titre: 'Nettoyage commercial', photo: 'menage', lien: 'Découvrir le nettoyage commercial',
    texte: 'Décapage et cirage, récurage du plancher, lavage des vitres et des tapis, pour des locaux sains et soignés.' },
  { href: '/nos-services/gestion-des-edifices', titre: 'Gestion des édifices', photo: 'technique', lien: 'Découvrir la gestion des édifices',
    texte: 'Maintenance préventive, surveillance des équipements, gestion des déchets et coordination des réparations.' },
  { href: '/nos-services/consulting-et-formations', titre: 'Consultations et formations', photo: 'formation', lien: 'Découvrir le consulting et les formations',
    texte: 'Des programmes sur mesure pour former votre personnel et optimiser vos opérations de nettoyage.' },
] as const satisfies ReadonlyArray<{ href: string; titre: string; photo: ClePhoto; lien: string; texte: string }>;

export const APERCU_SERVICES = [
  { href: '/nos-services/nettoyage-commercial', titre: 'Nettoyage commercial', photo: 'menage', lien: 'Explorer le nettoyage commercial',
    texte: 'Un service de nettoyage professionnel adapté aux besoins des établissements commerciaux, garantissant l’entretien des équipements, une productivité accrue et un environnement sain.' },
  { href: '/nos-services/consulting-et-formations', titre: 'Consulting et Formations', photo: 'formation', lien: 'Explorer le consulting et les formations',
    texte: 'Un service de formation et de consulting pour perfectionner les compétences en entretien ménager, avec des programmes sur mesure pour optimiser vos opérations de nettoyage.' },
  { href: '/nos-services/gestion-des-edifices', titre: 'Gestion des Édifices', photo: 'technique', lien: 'Explorer la gestion des édifices',
    texte: 'Un service complet de gestion des édifices couvrant la maintenance préventive, la surveillance des équipements, la gestion des déchets et la coordination des réparations.' },
] as const satisfies ReadonlyArray<{ href: string; titre: string; photo: ClePhoto; lien: string; texte: string }>;
