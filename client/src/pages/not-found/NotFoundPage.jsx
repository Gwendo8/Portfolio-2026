import { Link } from 'react-router';
import Case from '../../components/ui/Case.jsx';
import useLanguage from '../../hooks/i18n/useLanguage.js';

// Page affichée pour une adresse inconnue : même style que le site, FR et EN.
export default function NotFoundPage() {
  const { t } = useLanguage();

  return (
    <section className="py-11">
      <Case effet="trame" className="max-w-[640px] p-[clamp(22px,3vw,36px)]">
        <h1 className="m-0 mb-3.5 text-[clamp(34px,5vw,54px)] leading-[1.05] font-extrabold tracking-[-0.02em] text-encre">
          {t.notFound.titre}
        </h1>
        <p className="m-0 mb-5 text-doux">{t.notFound.texte}</p>
        <Link className="btn btn-plein" to="/">
          {t.notFound.retour}
        </Link>
      </Case>
    </section>
  );
}
