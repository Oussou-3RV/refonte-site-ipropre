'use client';
import Image, { type ImageLoaderProps } from 'next/image';
import { useState } from 'react';
import { PHOTOS, type ClePhoto } from '@/data/photos';

// Unsplash redimensionne lui-même les photos : next/image lui demande la bonne largeur.
const unsplash = ({ src, width }: ImageLoaderProps) =>
  `https://images.unsplash.com/photo-${src}?auto=format&fit=max&w=${width}&q=72`;

type Props = { cle: ClePhoto; sizes?: string; prioritaire?: boolean; decorative?: boolean };

/** Remplit son parent (qui doit être positionné). Sans réseau, on voit l'aigle du fond. */
export function Photo({ cle, sizes = '100vw', prioritaire = false, decorative = false }: Props) {
  const photo = PHOTOS[cle];
  const [absente, setAbsente] = useState(false);
  return (
    <Image
      loader={unsplash}
      src={photo.id}
      alt={decorative ? '' : photo.alt}
      fill
      sizes={sizes}
      className={absente ? 'ph ph-off' : 'ph'}
      style={{ objectPosition: photo.position }}
      loading={prioritaire ? 'eager' : 'lazy'}
      fetchPriority={prioritaire ? 'high' : 'auto'}
      onError={() => setAbsente(true)}
      onLoad={() => setAbsente(false)}
    />
  );
}
