// Un bloc est un paragraphe (texte) ou une liste à puces (tableau de textes).
export type Bloc = string | string[];

export const EMPLOI_COMMUN =
  "iPropre est une entreprise d’entretien ménager commercial qui s’occupe de plusieurs immeubles à Trois-Rivières et à Montréal. Elle donne l’occasion d’apprendre en travaillant, dans un environnement sûr et sain. Travailler avec iPropre vous permet de vous perfectionner dans les différentes tâches du service de ménage et d’acquérir de nouvelles compétences : autonomie au travail, intelligence et, surtout, sens de l’organisation et des responsabilités.";

export const EMPLOIS: ReadonlyArray<{ slug: string; titre: string; date: string; image: string; alt: string; sections: { titre: string; blocs: Bloc[] }[] }> = [
  {
    "slug": "prepose",
    "titre": "Préposé(e) à l’entretien ménager",
    "date": "26 septembre 2024",
    "image": "/images/poste-prepose.jpg",
    "alt": "Mains gantées nettoyant un écran d’ordinateur",
    "sections": [
      {
        "titre": "Description du poste",
        "blocs": [
          "Préposé à l’entretien ménager est un métier de service essentiel qui demande une personne méticuleuse, fiable et amoureuse du travail bien fait. iPropre offre la formation et le matériel nécessaires pour effectuer les tâches demandées."
        ]
      },
      {
        "titre": "Tâches essentielles",
        "blocs": [
          [
            "Nettoyage des bureaux",
            "Vider les poubelles",
            "Passer l’aspirateur",
            "Laver le plancher",
            "Nettoyer les toilettes",
            "Laver les fenêtres",
            "Autres tâches saisonnières : lavage des tapis, décapage et cirage, grand ménage"
          ]
        ]
      },
      {
        "titre": "Rôle et responsabilités",
        "blocs": [
          [
            "Être une personne fiable, ponctuelle et autonome",
            "Avoir une bonne condition physique, très nécessaire au poste",
            "Aimer son travail et assurer la propreté des lieux dans tous ses détails"
          ]
        ]
      },
      {
        "titre": "Expérience et qualifications",
        "blocs": [
          [
            "Aucune expérience requise (une expérience dans le domaine est un plus)",
            "Flexibilité pour l’horaire de travail",
            "Sens des responsabilités et esprit d’équipe",
            "Bonne communication"
          ]
        ]
      },
      {
        "titre": "Avantages",
        "blocs": [
          [
            "Primes et bonis",
            "Abonnement en salle de sport",
            "Salaire à partir de 20,00 $ l’heure",
            "Équipement de travail"
          ]
        ]
      }
    ]
  },
  {
    "slug": "superviseur",
    "titre": "Superviseur en entretien ménager commercial",
    "date": "1er janvier 2019",
    "image": "/images/poste-superviseur.jpg",
    "alt": "Inspection d’un poste de travail avec une tablette",
    "sections": [
      {
        "titre": "Description du poste",
        "blocs": [
          "Sous la responsabilité du directeur des opérations, le superviseur gère les contrats d’un secteur géographique donné."
        ]
      },
      {
        "titre": "Tâches essentielles",
        "blocs": [
          [
            "Accompagner les employés durant leur travail",
            "Travailler en équipe",
            "Encadrer et former les employés",
            "Assurer les remplacements des employés absents en collaboration avec le directeur de la répartition",
            "Effectuer les inspections en milieu de travail selon les normes et procédures de la compagnie",
            "Remplir les documents administratifs requis",
            "Promouvoir la culture et les valeurs de l’organisation au sein des équipes"
          ]
        ]
      },
      {
        "titre": "Compétences requises",
        "blocs": [
          [
            "Leadership d’influence et mobilisant",
            "Être courageux",
            "Aimer les humains, pour vrai",
            "Incarner la bienveillance",
            "Facilité à gérer le temps, les priorités et les défis quotidiens",
            "Être un joueur d’équipe de première ligne",
            "Méthodique, logique, analytique, mais adepte inconditionnel du gros bon sens",
            "Mode solution très aiguisé",
            "De nature optimiste et enthousiaste"
          ]
        ]
      },
      {
        "titre": "Nos exigences",
        "blocs": [
          [
            "Diplôme collégial ou universitaire dans un domaine pertinent, ou expérience équivalente",
            "Minimum de 3 ans d’expérience, ou l’équivalent, dans un rôle similaire",
            "Expérience en nettoyage : 1 an (obligatoire)",
            "Français (obligatoire)",
            "Disponibilité de jour et de soir (obligatoire)",
            "Travail en présentiel",
            "Poste permanent à temps plein"
          ]
        ]
      },
      {
        "titre": "Avantages",
        "blocs": [
          [
            "Primes et bonis",
            "Abonnement en salle de sport",
            "Programme de santé",
            "Heures flexibles",
            "Prime d’innovation et de performance"
          ]
        ]
      }
    ]
  }
];
