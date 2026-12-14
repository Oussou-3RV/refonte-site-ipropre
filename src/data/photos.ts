// Photos Unsplash (licence gratuite), chargées en ligne. À remplacer par de vraies photos d'iPropre.
export const PHOTOS = {
  menage: { id: '1781637590564-01c65dbf2039', alt: 'Un préposé en gants jaunes passe l’aspirateur dans un bureau vitré', position: '50% 30%' },
  technique: { id: '1785682117413-ff63308090f2', alt: 'Un technicien en gilet et casque vérifie des installations au plafond d’un édifice', position: '55% 62%' },
  formation: { id: '1758873269013-d914addd5d3b', alt: 'Un formateur écrit au tableau devant son équipe', position: '50% 40%' },
  vitres: { id: '1795059405816-e3bdea965ab6', alt: 'Deux laveurs de vitres suspendus devant une façade vitrée', position: '50% 55%' },
  couloir: { id: '1497366754035-f200968a6e72', alt: 'Couloir de bureaux vitrés, propre et dégagé', position: '50% 50%' },
  surface: { id: '1627905646269-7f034dcc5738', alt: 'Mains gantées qui désinfectent la surface d’un bureau', position: '50% 60%' },
  silhouette: { id: '1603712725038-e9334ae8f39f', alt: 'Silhouette d’un préposé qui lave le plancher devant de grandes fenêtres', position: '60% 55%' },
  cirage: { id: '1771531072574-af6ed6b954c0', alt: 'Grand plancher ciré et brillant dans un local commercial', position: '50% 75%' },
  recurage: { id: '1718152421680-d1580e843cc9', alt: 'Un préposé passe une machine à disque rotatif sur un plancher mouillé', position: '35% 65%' },
  tapis: { id: '1781637590564-01c65dbf2039', alt: 'Un préposé en gants jaunes nettoie le tapis d’un bureau avec une machine', position: '50% 35%' },
} as const;

export type ClePhoto = keyof typeof PHOTOS;
