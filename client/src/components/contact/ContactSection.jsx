import { useRef } from 'react';
import { EMAIL, PETITS_LIENS } from '../../data/contact.js';
import useChuteBalles from '../../hooks/contact/useChuteBalles.js';
import useCopie from '../../hooks/contact/useCopie.js';
import useLanguage from '../../hooks/i18n/useLanguage.js';
import Button from '../ui/Button.jsx';
import Case from '../ui/Case.jsx';
import LienExterne from '../ui/LienExterne.jsx';
import Section from '../ui/Section.jsx';
import IconeContact from './IconeContact.jsx';
import PileBalles from './PileBalles.jsx';

// Dans l'adresse e-mail, une coupure est possible après « @ » (sans couper un mot au milieu).
const [NOM, DOMAINE] = EMAIL.split('@');

const CLASSE_PETIT_LIEN = 'no-underline hover:underline hover:decoration-wavy';

// Section « Contact » : une case de manga. À gauche, la disponibilité et les moyens de me joindre ;
// à droite, une bulle et une pile de balles qui retombent à chaque retour sur la section.
export default function ContactSection() {
  const { t } = useLanguage();
  const { etat, copier } = useCopie(EMAIL);
  const coteRef = useRef(null);
  const pileRef = useRef(null);
  const balles = useChuteBalles(coteRef, pileRef);

  const libelleCopie = {
    repos: t.contact.copier,
    copie: `${t.contact.copie} ✓`,
    echec: t.contact.copieEchec,
  }[etat];

  return (
    <Section id="contact" titre={t.sections.contact.titre} chapeau={t.sections.contact.chapeau}>
      <Case className="grid grid-cols-[1.6fr_1fr] shadow-[8px_8px_0_var(--encre)] max-[860px]:grid-cols-1">
        <div className="vitesse px-10 pt-10 pb-9 max-[520px]:px-5 max-[520px]:pt-[26px] max-[520px]:pb-6">
          <span className="mb-3.5 inline-block -rotate-3 rounded-lg border-3 border-menthe-texte px-3 py-1 text-[15px] font-extrabold tracking-[0.04em] text-menthe-texte">
            {t.contact.tampon}
          </span>
          <p className="m-0 mb-[18px] text-[clamp(42px,7vw,88px)] leading-[0.95] font-extrabold tracking-[-0.03em] text-encre">
            {t.contact.titre}
          </p>
          <p className="-mt-2 mb-[18px] font-manuscrit text-[30px] leading-[1.2] font-bold text-menthe-texte">
            {t.contact.sous}
          </p>
          <p className="m-0 mb-1.5 text-[clamp(19px,2vw,24px)] font-semibold text-encre">
            {t.contact.cdi} <span className="surligne">{t.contact.cdiDate}</span>
          </p>
          <p className="m-0 mb-1.5 text-[clamp(19px,2vw,24px)] font-semibold text-encre">
            {t.contact.zone}
          </p>
          <a
            href={`mailto:${EMAIL}`}
            className="my-[18px] mb-[22px] inline-block text-[clamp(22px,3.1vw,38px)] leading-[1.25] font-extrabold tracking-[-0.01em] [overflow-wrap:break-word] no-underline hover:underline hover:decoration-wavy"
          >
            {NOM}@<wbr />
            {DOMAINE}
          </a>
          <div className="flex flex-wrap gap-3.5">
            <Button href={`mailto:${EMAIL}`}>{t.contact.ecrire}</Button>
            <button type="button" onClick={copier} className="btn btn-trait cursor-pointer">
              {libelleCopie}
            </button>
          </div>
          {/* Annonce le résultat de la copie aux lecteurs d'écran */}
          <p role="status" className="sr-only">
            {etat === 'copie' ? t.contact.copie : etat === 'echec' ? t.contact.copieEchec : ''}
          </p>
          <ul
            aria-label={t.contact.autresLiens}
            className="m-0 mt-[22px] flex list-none flex-wrap gap-x-5 gap-y-1.5 p-0 font-bold"
          >
            {PETITS_LIENS.map(({ id, href, texte, externe }) => {
              const contenu = (
                <>
                  <IconeContact nom={id} /> {texte ?? t.contact[id]}
                </>
              );
              return (
                <li key={id}>
                  {externe ? (
                    <LienExterne href={href} className={CLASSE_PETIT_LIEN}>
                      {contenu}
                    </LienExterne>
                  ) : (
                    <a href={href} className={CLASSE_PETIT_LIEN}>
                      {contenu}
                    </a>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
        <div
          ref={coteRef}
          className="trame relative grid min-h-80 place-items-center border-l-3 border-encre bg-emplacement px-6 pt-[30px] pb-10 max-[860px]:min-h-[330px] max-[860px]:place-items-start max-[860px]:justify-items-center max-[860px]:border-t-3 max-[860px]:border-l-0 max-[860px]:pt-7"
        >
          <p className="bulle relative z-10 m-0 max-w-[26ch] px-[30px] py-[26px] text-center text-xl font-bold text-encre">
            {t.contact.bulle}
          </p>
          <PileBalles balles={balles} pileRef={pileRef} />
        </div>
      </Case>
    </Section>
  );
}
