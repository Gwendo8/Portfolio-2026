// Une ligne de chiffre en case : libellé à gauche, valeur à droite.
// `petit` : valeur en petit (texte, comme le nom du club) au lieu d'un grand chiffre.
export default function StatBox({ libelle, petit = false, children }) {
  const taille = petit ? 'text-[22px]' : 'text-[clamp(30px,4vw,42px)]';

  return (
    <div className="flex flex-wrap items-center justify-between gap-2.5 rounded-xl bg-emplacement px-[18px] py-3">
      <dt className="text-doux">{libelle}</dt>
      <dd className={`m-0 leading-[1.1] font-bold tracking-[-0.02em] text-encre ${taille}`}>
        {children}
      </dd>
    </div>
  );
}
