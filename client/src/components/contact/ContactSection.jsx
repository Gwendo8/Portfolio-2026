import { COORDONNEES } from '../../data/contact.js';
import useLanguage from '../../hooks/i18n/useLanguage.js';
import LienExterne from '../ui/LienExterne.jsx';
import Section from '../ui/Section.jsx';

const CLASSE_LIEN =
  'text-[19px] font-bold no-underline [overflow-wrap:break-word] hover:underline hover:decoration-wavy';

// Dans l'adresse e-mail, une coupure est possible après « @ » (sans couper un mot au milieu).
function Texte({ id, texte }) {
  if (id !== 'email') return texte;
  const [nom, domaine] = texte.split('@');
  return (
    <>
      {nom}@<wbr />
      {domaine}
    </>
  );
}

// Section « Contact » : la liste des coordonnées et un post-it.
export default function ContactSection() {
  const { t } = useLanguage();

  return (
    <Section id="contact" titre={t.sections.contact.titre} chapeau={t.sections.contact.chapeau}>
      <div className="grid grid-cols-[1.4fr_1fr] items-center gap-14 max-[761px]:grid-cols-1 max-[761px]:gap-9">
        <ul aria-label={t.contact.listeLabel} className="m-0 list-none p-0">
          {COORDONNEES.map(({ id, href, texte, externe }) => (
            <li
              key={id}
              className="flex flex-wrap justify-between gap-x-4 gap-y-1.5 border-b-2 border-encre py-3.5"
            >
              <span className="text-doux">{t.contact[id]}</span>
              {externe ? (
                <LienExterne href={href} className={CLASSE_LIEN}>
                  {texte}
                </LienExterne>
              ) : (
                <a href={href} className={CLASSE_LIEN}>
                  <Texte id={id} texte={texte} />
                </a>
              )}
            </li>
          ))}
        </ul>
        <p className="m-0 max-w-[340px] rotate-[2.5deg] justify-self-center bg-or px-6 pt-[26px] pb-[30px] font-manuscrit text-[28px] leading-[1.2] font-bold text-sur-or shadow-papier max-[761px]:justify-self-start">
          {t.contact.postit}
        </p>
      </div>
    </Section>
  );
}
