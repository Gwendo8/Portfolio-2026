// Case de manga : panneau à bordure épaisse (DESIGN.md, « Cases manga »).
// `effet` : « trame » (points) ou « vitesse » (traits en éventail), facultatif.
export default function Case({ as: Balise = 'div', effet = '', className = '', children }) {
  return (
    <Balise
      className={`relative overflow-hidden border-3 border-encre bg-panneau ${effet} ${className}`}
    >
      {children}
    </Balise>
  );
}
