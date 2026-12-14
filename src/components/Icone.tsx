const TRACES = {
  search: <><circle cx="11" cy="11" r="7" /><path d="M16.5 16.5 21 21" /></>,
  chevron: <path d="m6 9 6 6 6-6" />,
  facebook: <path d="M14 8.5V7c0-.8.3-1.2 1.3-1.2H17V3h-2.6C11.8 3 11 4.6 11 6.6v1.9H9V11h2v10h3V11h2.5l.4-2.5z" />,
  instagram: <><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17" cy="7" r=".8" /></>,
  linkedin: <path d="M5 9.5V20M5 5v.2M10 20V9.5M10 13.5c0-2.3 1.5-4 3.8-4s3.7 1.5 3.7 4.3V20" />,
  youtube: <><rect x="3" y="6" width="18" height="12" rx="3.5" /><path d="m10.5 9.5 4.5 2.5-4.5 2.5z" /></>,
} as const;

export function Icone({ nom }: { nom: keyof typeof TRACES }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {TRACES[nom]}
    </svg>
  );
}
