import { CLASSEMENT, CLUB, POINTS } from '../../data/horsDuCode.js';
import useLanguage from '../../hooks/i18n/useLanguage.js';
import BoutonRaquette from '../game/BoutonRaquette.jsx';
import Case from '../ui/Case.jsx';

// Carte de joueuse (4e case de l'accueil) : cadre or, photo au service, badge du classement en
// haut à gauche (pour ne pas cacher le visage), légende club et points.
// Les chiffres viennent de data/horsDuCode.js, comme dans « Hors du code ».
export default function PlayerCard({ className = '' }) {
  const { t } = useLanguage();
  const { hero, hors } = t;

  return (
    <Case
      as="figure"
      className={`m-0 flex -rotate-[1.2deg] flex-col border-sur-or! bg-or! px-2.5 pt-2.5 text-sur-or ${className}`}
    >
      <div className="relative min-h-[110px] flex-1 overflow-hidden border-3 border-sur-or max-[761px]:aspect-[2/1] max-[761px]:min-h-0 max-[761px]:flex-none">
        <img
          src="/img/ping.jpg"
          alt={hero.carteAlt}
          className="absolute inset-0 h-full w-full object-cover object-[60%_12%]"
        />
        <p className="absolute top-1.5 left-1.5 m-0 grid size-16 place-content-center rounded-full border-3 border-sur-or bg-balle text-center text-lg leading-none font-extrabold">
          <span>
            {CLASSEMENT}
            <sup>{hors.rang.exposant}</sup>
          </span>
          <small className="mt-0.5 block font-manuscrit text-[13px] font-bold">
            {hors.rang.precision}
          </small>
        </p>
      </div>
      <BoutonRaquette variante="carte" />
      <figcaption className="flex flex-wrap items-baseline justify-between gap-x-2 px-0.5 pt-1.5 pb-2 leading-[1.15]">
        <span className="font-manuscrit text-xl font-bold">
          {hero.carteSport} · <span className="whitespace-nowrap">{CLUB}</span>
        </span>
        <span className="text-lg font-extrabold whitespace-nowrap">
          {POINTS} {hero.carteUnite}
        </span>
      </figcaption>
    </Case>
  );
}
