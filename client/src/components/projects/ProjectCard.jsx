import useFlipCard from '../../hooks/projects/useFlipCard.js';
import useLanguage from '../../hooks/i18n/useLanguage.js';
import LienExterne from '../ui/LienExterne.jsx';
import ProjectVisual from './ProjectVisual.jsx';

// Une carte projet : face avant (bouton qui retourne), face arrière (description, lien, « Retourner »).
// `projet` vient de data/projets.js ; les textes de t.projets.cartes[projet.id].
// La face cachée est `inert` (ni clavier ni lecteur d'écran) ; Échap ramène à la face avant.
export default function ProjectCard({ projet }) {
  const { t } = useLanguage();
  const textes = t.projets.cartes[projet.id];
  const { retournee, retourner, revenir, avantRef, retourRef } = useFlipCard();
  const libelleLien = projet.typeLien === 'code' ? t.projets.voirLeCode : t.projets.voirEnLigne;

  return (
    <article
      className={`carte${retournee ? ' retournee' : ''}`}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && retournee) revenir();
      }}
    >
      <div className="carte-interieur">
        <button
          ref={avantRef}
          type="button"
          className="face face-avant"
          aria-label={t.projets.retournerCarte.replace('{nom}', projet.nom)}
          inert={retournee}
          onClick={retourner}
        >
          <ProjectVisual visuel={projet.visuel} images={projet.images} alts={textes.alts} />
          <span className="nom">
            {projet.nom}{' '}
            <small>
              {textes.domaine} · {projet.annee}
            </small>
          </span>
        </button>
        <div className="face face-arriere" inert={!retournee}>
          <h3>{projet.nom}</h3>
          <p>{textes.description}</p>
          <div className="techno">{textes.technos}</div>
          <div className="liens">
            <LienExterne href={projet.lien}>{libelleLien}</LienExterne>
            <button ref={retourRef} type="button" className="retour" onClick={revenir}>
              {t.projets.retourner}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
