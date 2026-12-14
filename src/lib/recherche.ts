// Recherche côté navigateur. L'index est construit à partir des mêmes données que les pages.
import { A_PROPOS, CONSULTING, ECOSYSTEME, GARANTIES, GESTION, NETTOYAGE, PILIERS, SOUMISSION, type Point } from '@/data/contenu';
import { EMPLOI_COMMUN, EMPLOIS } from '@/data/emplois';
import { POLITIQUE, POLITIQUE_INTRO } from '@/data/politique';
import { APERCU_SERVICES } from '@/data/services';
import { SITE } from '@/data/site';

export type Entree = { url: string; page: string; titre: string; texte: string };

const liste = (points: readonly Point[]) => points.map((p) => `${p.titre} : ${p.texte}`).join(' ');
const e = (url: string, page: string, titre: string, texte: string): Entree => ({ url, page, titre, texte });

const NET = '/nos-services/nettoyage-commercial';
const CON = '/nos-services/consulting-et-formations';
const GES = '/nos-services/gestion-des-edifices';

const INDEX: Entree[] = [
  e('/', 'Accueil', 'Votre leader en entretien ménager', 'Nettoyage commercial, gestion des édifices, consultations et formations : iPropre est votre partenaire dans votre succès.'),
  e('/#piliers', 'Accueil', 'Nos piliers de réussite', PILIERS.map(([a, b, c]) => `${a} : ${b} et ${c}.`).join(' ')),
  e('/#ecosysteme', 'Accueil', 'Écosystème numérique', ECOSYSTEME),
  e('/#contact', 'Contact', 'Contact et information', `Courriel ${SITE.courriel}. Téléphone ${SITE.telephone}. ${SITE.adresse.join(' ')}`),
  e('/nos-services', 'Nos services', 'Nos services', APERCU_SERVICES.map((s) => `${s.titre} : ${s.texte}`).join(' ')),
  e(NET, 'Nettoyage commercial', 'Nettoyage commercial', `${NETTOYAGE.intro} ${NETTOYAGE.bienvenue}`),
  e(`${NET}#prestations`, 'Nettoyage commercial', 'Services disponibles', liste(NETTOYAGE.prestations)),
  e(`${NET}#engagements`, 'Nettoyage commercial', 'Nos engagements', liste(NETTOYAGE.engagements)),
  e(`${NET}#principe`, 'Nettoyage commercial', 'Principe de travail', NETTOYAGE.principe.join(' ')),
  e(CON, 'Consulting et Formations', 'Consulting et Formations', `${CONSULTING.intro} ${CONSULTING.programme}`),
  e(`${CON}#avantages`, 'Consulting et Formations', 'Les avantages d’un tel service', liste(CONSULTING.avantages)),
  e(GES, 'Gestion des Édifices', 'Gestion des Édifices', `${GESTION.intro} ${GESTION.presentation.join(' ')}`),
  e(`${GES}#vedette`, 'Gestion des Édifices', 'Services en vedette', liste(GESTION.vedette)),
  e(`${GES}#avantages`, 'Gestion des Édifices', 'Les avantages de ce type de service', liste(GESTION.avantages)),
  e('/a-propos', 'À propos', 'Qui sommes-nous ?', `${A_PROPOS.accroche}. ${A_PROPOS.qui.join(' ')}`),
  e('/a-propos#philosophie', 'À propos', 'Notre philosophie de travail', A_PROPOS.philosophie.map((p) => `${p.titre} : ${p.textes.join(' ')} ${p.devise}`).join(' ') + ` ${A_PROPOS.formule.longue}. ${A_PROPOS.formule.texte}`),
  e('/a-propos#science', 'À propos', 'Science et expérience', `${A_PROPOS.science.join(' ')} ${A_PROPOS.coches.join('. ')}`),
  e('/soumission', 'Soumission', 'Demande de soumission', `${SOUMISSION.accroche} ${SOUMISSION.texte} ${liste(GARANTIES)}`),
  ...EMPLOIS.map((j) => e(`/emplois/${j.slug}`, 'Carrières', j.titre, `${EMPLOI_COMMUN} ${j.sections.map((s) => `${s.titre} : ${s.blocs.flat().join(', ')}`).join(' ')}`)),
  e('/politique-de-confidentialite', 'Politique de confidentialité', 'Politique de confidentialité', POLITIQUE_INTRO),
  ...POLITIQUE.map((p, i) => e(`/politique-de-confidentialite#p${i + 1}`, 'Politique de confidentialité', p.titre, p.blocs.flat().join(' '))),
];

export const plier = (s: string) => s.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/’/g, "'");

const VIDES = new Set(['de', 'des', 'du', 'la', 'le', 'les', 'un', 'une', 'et', 'en', 'au', 'aux']);

export function termes(requete: string) {
  const mots = plier(requete).split(/[^a-z0-9@.+]+/).filter((m) => m.length > 1);
  const utiles = mots.filter((m) => !VIDES.has(m));
  return utiles.length ? utiles : mots;
}

const PREPARE = INDEX.map((entree) => ({ entree, cle: plier(`${entree.titre} ${entree.texte}`), tete: plier(`${entree.titre} ${entree.page}`) }));

export function chercher(requete: string) {
  const mots = termes(requete);
  if (!mots.length) return [];
  return PREPARE.filter(({ cle, tete }) => mots.every((m) => cle.includes(m) || tete.includes(m)))
    .map(({ entree, cle, tete }) => ({ entree, score: mots.reduce((s, m) => s + (tete.includes(m) ? 10 : 0) + cle.split(m).length - 1, 0) }))
    .sort((a, b) => b.score - a.score)
    .map(({ entree }) => entree);
}

/** Un passage d'environ 170 caractères autour du premier mot trouvé. */
export function extrait(texte: string, mots: string[]) {
  const position = plier(texte).indexOf(mots[0] ?? '');
  const debut = Math.max(0, position - 60);
  let morceau = texte.slice(debut, debut + 170);
  if (debut) morceau = '… ' + morceau.slice(morceau.indexOf(' ') + 1);
  return texte.length > debut + 170 ? morceau.slice(0, morceau.lastIndexOf(' ')) + ' …' : morceau;
}
