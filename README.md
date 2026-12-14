# Site iPropre (maquette de refonte)

Refonte du site [ipropre.ca](https://ipropre.ca/) avec **Next.js (App Router), React et TypeScript**.
Il s'agit d'une **maquette non officielle** : les formulaires n'envoient rien et les photos viennent d'Unsplash.

## Lancer le site sur son ordinateur

```bash
npm install     # une seule fois : télécharge les dépendances
npm run dev     # puis ouvrir http://localhost:3000
```

## Où se trouve quoi

| Dossier | Contenu |
| --- | --- |
| `src/app/` | Une page par dossier : l'adresse du site suit l'arborescence |
| `src/components/` | Les morceaux réutilisés (en-tête, carrousels, formulaires, écran de chargement) |
| `src/data/` | **Tous les textes**, coordonnées, liens, photos et offres d'emploi |
| `src/styles/` | Le CSS, un fichier par grande zone |
| `public/` | Logos et images locales |

### Changements courants

- Un numéro, un courriel, un lien : `src/data/site.ts`
- Un texte d'une page : `src/data/contenu.ts`
- Un nouveau poste : ajouter un bloc dans `src/data/emplois.ts` (la page est créée toute seule)
- Une photo : `src/data/photos.ts`
- La photo floutée de l'accueil : `cle="couloir"` dans `src/app/page.tsx` (essayer `"cirage"`), réglage du flou dans `src/styles/nouveautes.css`


## Avant une vraie mise en ligne

- [ ] Accord d'iPropre pour l'utilisation du nom, du logo et des textes
- [ ] Brancher le formulaire de soumission et l'infolettre à un service d'envoi
- [ ] Remplacer les photos Unsplash par de vraies photos de l'entreprise
- [ ] Faire confirmer les chiffres (170 000 pi², 1 129 bureaux, 1 insatisfait en 8 ans, « jamais perdu un client », « leader »)
- [ ] Vérifier la ville mise de l'avant (Trois-Rivières, Laval, Québec apparaissent) et les offres d'emploi (datées de 2019 et 2024)
- [ ] Faire relire la politique de confidentialité
