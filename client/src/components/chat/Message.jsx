// Une bulle de la conversation : Gwendoline à gauche, le visiteur (sa question) à droite en or.
export default function Message({ de, children }) {
  const style =
    de === 'visiteur'
      ? 'self-end rounded-[16px_16px_4px_16px] bg-or font-semibold text-sur-or'
      : 'self-start rounded-[16px_16px_16px_4px] bg-panneau';
  return (
    <p
      className={`m-0 max-w-[88%] border-2 border-encre px-3 py-[9px] text-[15px] leading-[1.45] ${style}`}
    >
      {children}
    </p>
  );
}
