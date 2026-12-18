// Une case de l'inventaire : image décorative en fond sous un voile sombre, nom en blanc et
// étiquette du type (animé / jeu). L'image est en CSS (fond) : seul le texte est lu par les
// lecteurs d'écran.
export default function HobbyCase({ nom, typeLibelle, type, image, position }) {
  const etiquette = type === 'jeu' ? 'bg-or text-sur-or' : 'bg-menthe text-sur-menthe';

  return (
    <li
      style={{ '--img': `url(${image})`, '--pos': position }}
      className="relative flex min-h-[84px] items-end justify-center overflow-hidden rounded-[10px] border-2 border-encre bg-[var(--voile-inventaire-fond)] bg-[image:linear-gradient(to_top,rgba(var(--voile-inventaire),0.9)_0%,rgba(var(--voile-inventaire),0.55)_55%,rgba(var(--voile-inventaire),0.25)_100%),var(--img)] bg-cover bg-[position:var(--pos)] px-1.5 pt-[22px] pb-2.5 text-center text-sm leading-[1.15] font-bold text-white [text-shadow:0_1px_3px_rgba(0,0,0,0.8)] min-[1021px]:min-h-[84px] min-[1021px]:text-[15px]"
    >
      <span
        className={`absolute top-[5px] left-[7px] rounded px-[5px] text-[11px] font-extrabold tracking-[0.06em] uppercase [text-shadow:none] ${etiquette}`}
      >
        {typeLibelle}
      </span>
      <span>{nom}</span>
    </li>
  );
}
