'use client';
import { createElement, type ReactNode } from 'react';
import { useInView } from '@/lib/hooks';

type Props = {
  as?: 'div' | 'li' | 'h2' | 'p' | 'figure';
  /** `reveal` : arrive par le bas. `drop` : arrive par le haut. */
  className?: string;
  children?: ReactNode;
};

export function Reveal({ as = 'div', className = 'reveal', children }: Props) {
  const [ref, vu] = useInView<HTMLElement>();
  return createElement(as, { ref, className: vu ? `${className} in` : className }, children);
}
