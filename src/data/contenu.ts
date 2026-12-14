// Les textes des pages. Les pages et la recherche lisent ce fichier : un texte modifié ici l'est partout.
export type Point = { titre: string; texte: string };

export const PILIERS = [
  ['Performance', 'Savoir-faire', 'Expérience'],
  ['Fiabilité', 'Suivi', 'Autonomie'],
  ['Développement', 'Compétition', 'Amélioration'],
] as const;

export const ECOSYSTEME = 'iPropre invite ses futurs clients à découvrir une expérience unique au sein d’un écosystème numérique.';

export const NETTOYAGE = {
  intro: 'Le service de nettoyage commercial professionnel d’iPropre répond aux besoins des établissements commerciaux de toutes tailles.',
  bienvenue: 'Nous comprenons l’importance d’un environnement de travail propre et hygiénique, non seulement pour le bien-être et le confort de vos employés, mais aussi pour l’impression laissée à vos précieux clients. Toute l’équipe d’iPropre est qualifiée pour vous fournir un service de nettoyage complet et efficace, qui ne laisse aucun détail au hasard. Notre approche est adaptée aux exigences uniques de votre espace de travail, pour une propreté optimale et une atmosphère accueillante.',
  prestations: [
    { photo: 'cirage', titre: 'Décapage et cirage', texte: 'Un service spécialement conçu pour apporter une nouvelle vie à vos surfaces de sol.' },
    { photo: 'recurage', titre: 'Récurage du plancher', texte: 'Une méthode spécialisée qui retire les saletés incrustées et les taches tenaces, et redonne à vos sols un aspect propre et neuf.' },
    { photo: 'vitres', titre: 'Lavage des vitres', texte: 'Spécialement conçu pour apporter une transparence éclatante à vos environnements intérieurs et extérieurs.' },
    { photo: 'tapis', titre: 'Lavage des tapis', texte: 'Ce service redonne à vos tapis leur éclat d’origine tout en assurant un environnement propre et sain.' },
  ],
  engagements: [
    { titre: 'Entretien des équipements', texte: 'Un nettoyage régulier peut contribuer à prolonger la durée de vie de vos équipements et installations, et réduire ainsi les coûts de remplacement et de réparation.' },
    { titre: 'Productivité accrue', texte: 'Un environnement de travail propre et bien entretenu peut stimuler la productivité des employés en créant un cadre de travail agréable et organisé.' },
    { titre: 'Santé et bien-être', texte: 'Un nettoyage régulier contribue à réduire la propagation des germes et à maintenir un environnement sain, ce qui peut aider à prévenir les maladies et à améliorer le bien-être des employés.' },
  ],
  principe: [
    'Nous sommes fiers de redéfinir les normes de l’entretien ménager commercial à Québec. En tant que leader du secteur, notre engagement envers le professionnalisme et la qualité de service fait de nous le choix privilégié des entreprises soucieuses de leur image.',
    'En offrant une gamme complète de services d’entretien ménager commercial, nous assurons la propreté et l’hygiène impeccables de vos espaces. Que vous soyez une entreprise, un bureau, un commerce ou une institution, notre équipe expérimentée veille à créer un environnement impeccable pour vos clients, employés et visiteurs.',
  ],
} as const;

export const CONSULTING = {
  intro: 'Des services de formation et de consulting dans l’entretien ménager professionnel.',
  programme: 'iPropre propose un service de formation et de consulting qui se concentre sur l’amélioration des compétences en entretien ménager professionnel. Nous proposons des programmes conçus pour former votre personnel et optimiser les opérations de nettoyage au sein de votre entreprise.',
  avantages: [
    { titre: 'Expertise spécialisée', texte: 'Notre équipe de formateurs possède une expertise approfondie dans les techniques d’entretien ménager professionnel, pour une formation de qualité et des conseils pertinents.' },
    { titre: 'Optimisation des processus', texte: 'Nous fournissons des conseils stratégiques pour optimiser vos processus d’entretien ménager, améliorer l’efficacité opérationnelle et réduire les coûts.' },
    { titre: 'Formation personnalisée', texte: 'Chaque entreprise a des besoins uniques. Nos programmes de formation sont adaptés à votre secteur d’activité et à vos exigences.' },
    { titre: 'Respect de l’environnement', texte: 'Toutes nos formations mettent l’accent sur la sécurité des employés et les pratiques respectueuses de l’environnement, pour un lieu de travail plus sain.' },
  ],
} as const;

export const GESTION = {
  intro: 'Chez iPropre, nous allons au-delà du simple nettoyage commercial en offrant un service intégré de gestion des édifices.',
  presentation: [
    'Notre engagement envers l’excellence dans l’entretien ménager s’étend à la gestion globale de vos bâtiments, pour créer un environnement harmonieux, efficace et durable pour votre entreprise.',
    'Nos services de gestion de bâtiments incluent la maintenance préventive, la surveillance des équipements, la gestion des déchets, la coordination des travaux de réparation et bien plus encore.',
  ],
  vedette: [
    { titre: 'Réparation et ajustements', texte: 'Nous comprenons l’importance de maintenir vos installations en parfait état de fonctionnement. Notre équipe spécialisée intervient de manière proactive pour résoudre les défauts potentiels avant qu’ils ne deviennent des problèmes majeurs.' },
    { titre: 'Coordination', texte: 'Notre service de coordination des travaux multidisciplinaires simplifie l’ensemble du processus lorsque différents corps de métier doivent intervenir. Notre équipe spécialisée prend en charge chaque étape pour garantir l’efficacité et la qualité des travaux.' },
    { titre: 'Amélioration', texte: 'Notre service de développement et d’amélioration de l’écosystème de fonctionnement des édifices vise des environnements de travail qui intègrent les aspects écologiques, économiques et opérationnels, et qui optimisent durablement l’efficacité de vos installations.' },
  ],
  avantages: [
    { titre: 'Suivi régulier', texte: 'Nous sommes proactifs pour anticiper d’éventuels défauts.' },
    { titre: 'Contrôle qualité permanent', texte: 'Nous nous assurons que chaque aspect des travaux répond aux normes les plus élevées.' },
    { titre: 'Inspection approfondie', texte: 'Pour identifier les défauts éventuels.' },
    { titre: 'Sélection d’experts', texte: 'Nous disposons d’un réseau d’experts dans chaque domaine.' },
    { titre: 'Planification cohérente', texte: 'Pour minimiser les perturbations et maximiser l’efficacité.' },
  ],
} as const;

export const GARANTIES: readonly Point[] = [
  { titre: 'Automatisation et suivi', texte: 'iPropre optimise les opérations, assure une gestion intelligente et un suivi en temps réel, réduit les erreurs humaines et augmente la productivité.' },
  { titre: 'Développement et consultation', texte: 'iPropre offre des solutions adaptées, en optimisant les processus et en guidant les décisions pour atteindre des résultats efficaces et fiables.' },
  { titre: 'Garantie et performance', texte: 'iPropre assure des résultats constants et fiables grâce à son écosystème unique de suivi et à une formation continue de haute qualité.' },
];

export const SOUMISSION = {
  accroche: 'Simplifiez votre vie : une soumission en quelques clics pour des services d’entretien de qualité.',
  texte: 'Nous sommes ravis que vous ayez choisi nos services d’entretien ménager. Soyez assuré(e) que nous mettons tout en œuvre pour traiter votre demande avec la plus grande attention. Dans les plus brefs délais, l’un de nos représentants vous contactera pour discuter de vos besoins et convenir d’un rendez-vous.',
} as const;

export const A_PROPOS = {
  accroche: 'Votre partenaire en propreté commerciale à Québec',
  qui: [
    'Nous sommes fiers de redéfinir les normes de l’entretien ménager commercial au Québec. En tant que leader du secteur, notre engagement envers le professionnalisme et la qualité de service fait de nous le choix privilégié des entreprises soucieuses de leur image.',
    'En offrant une gamme complète de services d’entretien ménager commercial, nous assurons la propreté et l’hygiène impeccables de vos espaces. Que vous soyez une entreprise, un bureau, un commerce ou une institution, notre équipe expérimentée veille à créer un environnement impeccable pour vos clients, employés et visiteurs.',
  ],
  philosophie: [
    { cle: 'per', titre: 'Performance', devise: 'La performance, c’est être le plus efficace, pas le plus rapide.', textes: [
      'Nous ne prétendons pas être les plus rapides. Nous prétendons être les plus efficaces.',
      'Notre savoir-faire et notre expérience nous permettent de vous garantir le meilleur service dans les meilleurs délais.',
      'Dans les situations d’urgence, nous nous démarquons par notre rapidité et notre efficacité.' ] },
    { cle: 'fia', titre: 'Fiabilité', devise: 'La fiabilité est une qualité rare.', textes: [
      'Il est facile de fournir un bon service durant la première semaine ou le premier mois, mais rares sont les entreprises capables de maintenir une qualité constante à long terme. C’est pourquoi iPropre n’a jamais perdu un client.',
      'Grâce à notre écosystème numérique, nous assurons un suivi du travail en temps réel et anticipons les imprévus pour intervenir avant même qu’ils ne soient signalés.' ] },
    { cle: 'dev', titre: 'Développement', devise: 'Ne pas évoluer, c’est prendre du retard.', textes: [
      'iPropre est convaincu que la numérisation du domaine des services représente l’avenir. La véritable concurrence ne repose pas seulement sur un prix équitable, mais sur l’expérience client, fondée sur la tranquillité d’esprit, la satisfaction et la fiabilité.',
      'Dans un contexte d’avancées technologiques rapides, iPropre estime que rester compétitif exige une amélioration continue.' ] },
  ],
  formule: {
    longue: 'iPropre = (Performance + Fiabilité) × Développement',
    courte: 'iP = (P + F) × D',
    texte: 'Une performance et une fiabilité irréprochables, assurées par un écosystème innovant et soutenues par un esprit de développement continu fondé sur la science et l’expérience.',
  },
  coches: ['Permet d’obtenir le résultat optimal', 'Permet de minimiser les risques pour l’environnement', 'Permet de minimiser les risques d’usure', 'Permet de minimiser les coûts'],
  science: [
    'iPropre s’appuie sur la science et l’expérience. La maîtrise de la bonne proportion entre les quatre paramètres de nettoyage, adaptée à la spécificité de chaque tâche, fait toute la différence.',
    'L’approche d’iPropre intègre les principes scientifiques du nettoyage efficace, combinés à notre riche expérience, pour garantir des résultats optimaux. En comprenant les particularités de chaque environnement, nous ajustons judicieusement nos méthodes, nos produits et nos équipes.',
    'Ainsi, la combinaison de la connaissance scientifique et de l’expertise pratique guide notre engagement envers l’excellence dans chaque mission de nettoyage.',
  ],
} as const;
