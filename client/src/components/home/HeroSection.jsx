import useLanguage from '../../hooks/i18n/useLanguage.js';
import Button from '../ui/Button.jsx';
import Case from '../ui/Case.jsx';

// Accueil : trois cases de manga. Nom et bulle à gauche, portrait en pleine hauteur à droite
// (en téléphone : portrait d'abord, puis nom, puis bulle).
export default function HeroSection() {
  const { t } = useLanguage();
  const { hero } = t;

  return (
    <section
      id="accueil"
      aria-label={hero.prenom + ' ' + hero.nom}
      className="grid grid-cols-[1.9fr_1fr] gap-3.5 pt-7 pb-11 max-[760px]:grid-cols-1 max-[760px]:pt-6"
    >
      <Case effet="vitesse" className="flex flex-col justify-end p-[clamp(22px,3vw,36px)]">
        <h1 className="m-0 mb-3.5 text-[clamp(36px,5vw,66px)] leading-none font-extrabold tracking-[-0.03em] text-encre">
          {hero.prenom} <span className="block text-menthe-texte">{hero.nom}</span>
        </h1>
        <ul className="m-0 mb-5 list-none p-0">
          {hero.situation.map((ligne) => (
            <li
              key={ligne}
              className="font-manuscrit text-[clamp(22px,2.2vw,26px)] leading-[1.3] font-bold text-menthe-texte"
            >
              {ligne}
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-3.5">
          <Button href="#projets">{hero.voirProjets}</Button>
          <Button href="#contact" variante="trait">
            {hero.contact}
          </Button>
        </div>
      </Case>

      <Case
        effet="trame"
        className="grid place-items-center px-[22px] pt-[18px] pb-[34px] max-[760px]:order-1"
      >
        <p className="bulle m-0 max-w-[32ch] px-9 py-5 max-[560px]:px-5 text-center text-[clamp(18px,1.7vw,21px)] leading-[1.35] font-bold">
          {hero.accroche}
        </p>
      </Case>

      <Case
        as="figure"
        className="m-0 rotate-1 col-start-2 row-span-2 row-start-1 max-[760px]:col-auto max-[760px]:row-auto max-[760px]:aspect-[4/5] max-[760px]:max-h-[300px] max-[760px]:-order-1"
      >
        <img
          src="/img/portrait.jpg"
          alt={hero.portraitAlt}
          className="absolute inset-0 h-full w-full object-cover object-[50%_20%]"
        />
      </Case>
    </section>
  );
}
