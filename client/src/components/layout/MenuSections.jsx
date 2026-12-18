import { useEffect, useRef } from 'react';

// Menu des sections. En ordinateur, des liens dans la barre ; sous 860 px, les « intercalaires » :
// une rangée d'onglets sous la barre, qui glisse au doigt (styles/intercalaires.css).
// Un seul menu pour les deux largeurs : un lecteur d'écran n'entend pas deux fois la même liste.
export default function MenuSections({ sections, active, libelles, label }) {
  const ref = useRef(null);

  // Quand la section change, la rangée glisse pour centrer l'onglet actif (sans effet si tout tient).
  useEffect(() => {
    const rangee = ref.current;
    const onglet = rangee?.querySelector('[aria-current]');
    if (!onglet || typeof rangee.scrollTo !== 'function') return;
    if (rangee.scrollWidth <= rangee.clientWidth) return;
    const reduit =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    rangee.scrollTo({
      left: onglet.offsetLeft - (rangee.clientWidth - onglet.offsetWidth) / 2,
      behavior: reduit ? 'auto' : 'smooth',
    });
  }, [active]);

  return (
    <nav ref={ref} aria-label={label} className="intercalaires">
      {sections.map((id) => (
        <a key={id} href={`#${id}`} aria-current={id === active ? 'true' : undefined}>
          {libelles[id]}
        </a>
      ))}
    </nav>
  );
}
