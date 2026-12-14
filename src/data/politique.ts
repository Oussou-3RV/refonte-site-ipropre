// Un bloc est un paragraphe (texte) ou une liste à puces (tableau de textes).
import type { Bloc } from './emplois';

export const POLITIQUE_INTRO = "Chez iPropre, nous accordons une grande importance à la protection de vos données personnelles. Cette politique décrit comment nous collectons, utilisons, partageons et protégeons les informations que vous nous communiquez par notre site web, notamment par les formulaires de prise de rendez-vous de soumission.";

export const POLITIQUE: ReadonlyArray<{ titre: string; blocs: Bloc[] }> = [
  {
    "titre": "Données collectées",
    "blocs": [
      "Nous collectons des informations personnelles lorsque vous remplissez un formulaire de contact sur notre site pour organiser un rendez-vous de soumission. Les données que nous pouvons collecter incluent :",
      [
        "Nom et prénom",
        "Adresse courriel",
        "Numéro de téléphone",
        "Nom de votre entreprise",
        "Toute autre information que vous choisissez de fournir dans le formulaire"
      ]
    ]
  },
  {
    "titre": "Utilisation des données",
    "blocs": [
      "Les informations que nous recueillons sont utilisées exclusivement pour :",
      [
        "Fixer un rendez-vous de soumission",
        "Gérer et répondre à vos demandes pour l’un de nos services",
        "Communiquer avec vous au sujet d’informations ou de mises à jour sur nos services"
      ],
      "Nous nous engageons à ne pas utiliser vos informations personnelles à d’autres fins que celles décrites ici sans votre consentement explicite."
    ]
  },
  {
    "titre": "Consentement",
    "blocs": [
      "En soumettant vos informations personnelles par nos formulaires de contact, vous consentez à leur collecte et à leur utilisation aux fins mentionnées ci-dessus."
    ]
  },
  {
    "titre": "Partage des données",
    "blocs": [
      "Nous ne partageons pas vos informations personnelles avec des tiers, sauf si cela est nécessaire pour traiter votre demande (par exemple, avec des sous-traitants pour des services spécifiques) ou lorsque la loi l’exige."
    ]
  },
  {
    "titre": "Sécurité des données",
    "blocs": [
      "Nous mettons en œuvre des mesures de sécurité appropriées pour protéger vos informations personnelles contre l’accès non autorisé, la divulgation, la modification ou la destruction. Cela inclut l’utilisation de technologies de sécurité avancées sur notre site web."
    ]
  },
  {
    "titre": "Durée de conservation des données",
    "blocs": [
      "Vos données personnelles sont conservées aussi longtemps que nécessaire pour vous fournir nos services ou pour répondre à des obligations légales. Une fois cette durée écoulée, nous nous engageons à les supprimer de manière sécurisée."
    ]
  },
  {
    "titre": "Vos droits",
    "blocs": [
      "Conformément aux lois applicables sur la protection des données, vous disposez des droits suivants :",
      [
        "Accéder à vos données personnelles",
        "Demander la correction de vos données",
        "Retirer votre consentement à tout moment",
        "Demander la suppression de vos données personnelles"
      ],
      "Pour exercer l’un de ces droits, écrivez-nous à info@ipropre.ca."
    ]
  },
  {
    "titre": "Modifications de la politique",
    "blocs": [
      "Nous nous réservons le droit de mettre à jour cette politique de confidentialité à tout moment. Les modifications seront publiées sur cette page avec la date de la dernière mise à jour."
    ]
  }
];
