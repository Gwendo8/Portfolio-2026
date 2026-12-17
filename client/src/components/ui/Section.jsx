// Une section de la page : ancre pour le menu, titre h2 et chapeau. Le contenu va en enfants.
export default function Section({ id, titre, chapeau, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-titre`} className="py-11">
      <h2
        id={`${id}-titre`}
        className="m-0 text-[clamp(34px,5vw,54px)] leading-[1.05] font-extrabold tracking-[-0.02em] text-encre"
      >
        {titre}
      </h2>
      {chapeau && <p className="mt-1.5 mb-7 max-w-[60ch] text-doux">{chapeau}</p>}
      {children}
    </section>
  );
}
