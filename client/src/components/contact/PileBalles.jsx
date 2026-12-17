// Pile de balles de ping : décorative (cachée aux lecteurs d'écran). L'animation de chute est dans styles/contact.css.
export default function PileBalles({ balles, pileRef }) {
  return (
    <div
      ref={pileRef}
      aria-hidden="true"
      className="pile-balles pointer-events-none absolute inset-x-0 bottom-0 h-40 max-[520px]:h-[110px]"
    >
      {balles.map(({ id, t, l, b, d, blanche }) => (
        <i
          key={id}
          className={blanche ? 'blanche' : undefined}
          style={{ '--t': `${t}px`, '--l': `${l}px`, '--b': `${b}px`, '--d': `${d}s` }}
        />
      ))}
    </div>
  );
}
