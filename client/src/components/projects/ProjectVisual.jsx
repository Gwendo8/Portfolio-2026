// Visuel de la face avant d'une carte : captures d'écran ou autocollant, selon `visuel`
// (« duo », « ecrans » ou « logo », voir data/projets.js). `alts` : descriptions des images, dans l'ordre.
export default function ProjectVisual({ visuel, images, alts }) {
  const img = (src, i, classe) => (
    <img key={src} className={classe} src={src} alt={alts[i]} loading="lazy" decoding="async" />
  );

  if (visuel === 'duo') {
    return (
      <span className="visuel v-duo">
        {images.map((src, i) => img(src, i, i === 0 ? 'ordi' : 'tel'))}
      </span>
    );
  }
  return (
    <span className={`visuel ${visuel === 'ecrans' ? 'v-ecrans' : 'v-logo'}`}>
      {images.map((src, i) => img(src, i))}
    </span>
  );
}
