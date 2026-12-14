'use client';
import { useRef, useState, type FormEvent } from 'react';
import { SERVICES } from '@/data/services';
import { SITE } from '@/data/site';

const CHAMPS = [
  { nom: 'nom', etiquette: 'Nom complet', type: 'text', requis: true, auto: 'name' },
  { nom: 'entreprise', etiquette: 'Nom de l’entreprise', type: 'text', requis: true, auto: 'organization' },
  { nom: 'telephone', etiquette: 'Numéro de téléphone', type: 'tel', requis: false, auto: 'tel' },
  { nom: 'courriel', etiquette: 'Adresse courriel', type: 'email', requis: true, auto: 'email' },
] as const;

type Champ = (typeof CHAMPS)[number];
const TYPES = ['Entreprise', 'Clinique', 'École'];

function probleme(champ: Champ, valeur: string) {
  const v = valeur.trim();
  if (champ.requis && !v) return 'Remplissez ce champ.';
  if (champ.type === 'email' && v && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return 'Écrivez une adresse complète, par exemple nom@entreprise.ca.';
  if (champ.type === 'tel' && v && v.replace(/\D/g, '').length < 10) return 'Indiquez au moins 10 chiffres, avec l’indicatif régional.';
  return '';
}

/**
 * Démonstration : rien n'est envoyé. Une fois le formulaire valide, on propose un courriel prérempli.
 * Pour un vrai envoi, il faudra une « Route Handler » ou un service de formulaires.
 */
export function FormulaireSoumission({ id }: { id: string }) {
  const [valeurs, setValeurs] = useState<Record<Champ['nom'], string>>({ nom: '', entreprise: '', telephone: '', courriel: '' });
  const [services, setServices] = useState<string[]>([]);
  const [types, setTypes] = useState<string[]>([]);
  const [erreurs, setErreurs] = useState<Partial<Record<Champ['nom'] | 'type', string>>>({});
  const [courriel, setCourriel] = useState('');
  const formulaire = useRef<HTMLFormElement>(null);

  const basculer = (liste: string[], v: string) => (liste.includes(v) ? liste.filter((x) => x !== v) : [...liste, v]);

  const changer = (champ: Champ, v: string) => {
    setValeurs({ ...valeurs, [champ.nom]: v });
    setCourriel('');
    if (erreurs[champ.nom]) setErreurs({ ...erreurs, [champ.nom]: probleme(champ, v) });
  };

  const envoyer = (ev: FormEvent) => {
    ev.preventDefault();
    const trouvees: typeof erreurs = {};
    for (const champ of CHAMPS) {
      const message = probleme(champ, valeurs[champ.nom]);
      if (message) trouvees[champ.nom] = message;
    }
    if (!types.length) trouvees.type = 'Choisissez au moins une option.';
    setErreurs(trouvees);
    const premiere = Object.keys(trouvees)[0];
    if (premiere) {
      formulaire.current?.querySelector<HTMLInputElement>(`[name="${premiere}"]`)?.focus();
      setCourriel('');
      return;
    }
    const corps = [
      `Nom : ${valeurs.nom}`, `Entreprise : ${valeurs.entreprise}`, `Téléphone : ${valeurs.telephone || 'non indiqué'}`,
      `Courriel : ${valeurs.courriel}`, `Service souhaité : ${services.join(', ') || 'à discuter'}`, `Type : ${types.join(', ')}`,
    ].join('\r\n');
    setCourriel(`mailto:${SITE.courriel}?subject=${encodeURIComponent('Demande de soumission')}&body=${encodeURIComponent(corps)}`);
  };

  return (
    <form ref={formulaire} className="quote-form" noValidate onSubmit={envoyer}>
      <p className="demo-note"><strong>Démonstration.</strong> Ce formulaire n’envoie pas encore les demandes.</p>
      <div className="fields">
        {CHAMPS.map((c) => (
          <div className="field" key={c.nom}>
            <label htmlFor={`${id}-${c.nom}`}>{c.etiquette} {c.requis && <span aria-hidden="true">*</span>}</label>
            <input
              id={`${id}-${c.nom}`} name={c.nom} type={c.type} autoComplete={c.auto} required={c.requis}
              value={valeurs[c.nom]} onChange={(ev) => changer(c, ev.target.value)}
              aria-invalid={Boolean(erreurs[c.nom])} aria-describedby={erreurs[c.nom] ? `${id}-${c.nom}-e` : undefined}
            />
            <p className="error" id={`${id}-${c.nom}-e`}>{erreurs[c.nom]}</p>
          </div>
        ))}
      </div>
      <fieldset>
        <legend>Service souhaité</legend>
        <div className="chips">
          {SERVICES.map((s) => (
            <label className="chip" key={s.nom}>
              <input type="checkbox" name="service" checked={services.includes(s.nom)} onChange={() => { setServices(basculer(services, s.nom)); setCourriel(''); }} />
              <span>{s.nom}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset className="kinds">
        <legend>Vous êtes ? <span aria-hidden="true">*</span></legend>
        <div className="chips">
          {TYPES.map((t) => (
            <label className="chip" key={t}>
              <input type="checkbox" name="type" checked={types.includes(t)} onChange={() => { setTypes(basculer(types, t)); setErreurs({ ...erreurs, type: '' }); setCourriel(''); }} />
              <span>{t}</span>
            </label>
          ))}
        </div>
        <p className="error">{erreurs.type}</p>
      </fieldset>
      <button className="btn btn-gold btn-big" type="submit">Vérifier ma demande</button>
      {courriel && (
        <div className="form-result" role="status" tabIndex={-1} ref={(el) => el?.focus()}>
          <h3>Votre demande n’a pas été envoyée</h3>
          <p>Cette maquette n’est reliée à aucun service de réception. Pour joindre iPropre, choisissez une de ces options.</p>
          <p className="actions">
            <a className="btn btn-gold mail-link" href={courriel}>Préparer un courriel</a>
            <a className="btn btn-line" href={SITE.rendezVous} target="_blank" rel="noopener">Fixer un rendez-vous en ligne</a>
          </p>
        </div>
      )}
    </form>
  );
}

export function FormulaireInfolettre() {
  const [statut, setStatut] = useState('');
  const envoyer = (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const champ = ev.currentTarget.elements.namedItem('courriel') as HTMLInputElement;
    setStatut(champ.value && champ.checkValidity()
      ? 'Adresse valide, mais non enregistrée : l’infolettre n’est pas encore branchée.'
      : 'Écrivez une adresse courriel valide.');
  };
  return (
    <form className="news-form" noValidate onSubmit={envoyer}>
      <label htmlFor="news-email">Adresse courriel</label>
      <div className="news-row">
        <input id="news-email" name="courriel" type="email" required autoComplete="email" />
        <button className="btn btn-dark" type="submit">S’abonner</button>
      </div>
      <p className="form-note">Démonstration : aucune inscription n’est enregistrée.</p>
      <p className="news-status" role="status">{statut}</p>
    </form>
  );
}
