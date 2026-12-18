// Les trois balles qui rebondissent pendant que Gwendoline « écrit ». Les balles sont décoratives :
// le texte caché est annoncé une fois par le lecteur d'écran (zone aria-live de la case).
export default function ElleEcrit({ texte }) {
  return (
    <div className="chat-ecrit self-start rounded-[16px_16px_16px_4px] border-2 border-encre bg-panneau px-3 py-2.5">
      <span className="sr-only">{texte}</span>
      <span aria-hidden="true" className="flex gap-[5px]">
        <i />
        <i />
        <i />
      </span>
    </div>
  );
}
