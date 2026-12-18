import { useEffect, useRef } from 'react';
import ElleEcrit from './ElleEcrit.jsx';
import Message from './Message.jsx';

// La case ouverte : en-tête, conversation, questions à cliquer et mention « pas une IA ».
// Affichage seulement : tout l'état vient de useChat, par props.
export default function ChatPanneau({ t, chat, onFermer, onEcrire }) {
  const titre = useRef(null);
  const fil = useRef(null);
  const liste = useRef(null);
  // Une question posée retire sa pilule, qui avait le focus : on le rend à la question suivante
  // (ou au titre s'il n'en reste plus), sinon le clavier repart du haut de la page.
  const rendreFocus = useRef(false);
  const { posees, repondues, restantes, termine, poser } = chat;

  // À l'ouverture, le focus entre dans la case (sur le titre, qui n'est pas un bouton)
  useEffect(() => {
    titre.current?.focus();
  }, []);

  useEffect(() => {
    if (!rendreFocus.current) return;
    rendreFocus.current = false;
    const suivante = liste.current?.querySelector('button');
    (suivante ?? titre.current)?.focus();
  }, [restantes.length]);

  // La conversation reste calée sur le dernier message
  useEffect(() => {
    if (fil.current) fil.current.scrollTop = fil.current.scrollHeight;
  }, [posees.length, repondues]);

  return (
    <div role="dialog" aria-labelledby="chat-titre" id="chat-case" className="chat-case trame">
      <div className="flex shrink-0 items-center gap-2.5 border-b-2 border-encre bg-panneau px-3.5 py-3">
        <div>
          <h2
            ref={titre}
            id="chat-titre"
            tabIndex={-1}
            className="m-0 text-lg leading-[1.1] font-extrabold outline-none"
          >
            {t.titre}
          </h2>
          <p className="m-0 mt-0.5 font-manuscrit text-lg leading-none font-bold text-menthe-texte">
            {t.sous}
          </p>
        </div>
        <button
          type="button"
          onClick={() => onFermer({ rendreFocus: true })}
          className="ml-auto cursor-pointer rounded-full border-2 border-encre bg-panneau px-[11px] py-[7px] text-sm leading-none font-semibold"
        >
          {t.fermer}
        </button>
      </div>

      <div
        ref={fil}
        aria-live="polite"
        className="flex min-h-[120px] flex-1 flex-col gap-2.5 overflow-y-auto p-3.5"
      >
        <Message de="gwendoline">{t.accueil}</Message>
        {posees.map((numero, rang) => (
          <div key={numero} className="flex flex-col gap-2.5">
            <Message de="visiteur">{t.questions[numero].q}</Message>
            {rang < repondues ? (
              <Message de="gwendoline">{t.questions[numero].r}</Message>
            ) : (
              rang === repondues && <ElleEcrit texte={t.ecrit} />
            )}
          </div>
        ))}
      </div>

      {termine ? (
        <div className="shrink-0 border-t-2 border-encre bg-panneau px-3.5 pt-2.5 pb-1.5 text-[15px]">
          <p className="m-0">{t.fin}</p>
          <a
            href="#contact"
            onClick={onEcrire}
            className="mt-1 inline-block font-semibold text-menthe-texte"
          >
            {t.ecrire}
          </a>
        </div>
      ) : (
        <ul
          ref={liste}
          aria-label={t.listeQuestions}
          className="m-0 flex min-h-0 list-none flex-wrap overflow-y-auto gap-1.5 border-t-2 border-encre bg-panneau px-3.5 pt-2.5 pb-1.5"
        >
          {restantes.map((numero) => (
            <li key={numero}>
              <button
                type="button"
                onClick={() => {
                  rendreFocus.current = true;
                  poser(numero);
                }}
                className="cursor-pointer rounded-full border-2 border-encre bg-panneau px-[11px] py-[7px] text-left text-sm leading-[1.2] font-semibold hover:bg-or hover:text-sur-or"
              >
                {t.questions[numero].q}
              </button>
            </li>
          ))}
        </ul>
      )}
      {/* En téléphone, la balle posée par-dessus occupe le coin bas droit : on lui réserve la place */}
      <p className="chat-mention m-0 shrink-0 bg-panneau px-3.5 pb-2.5 font-manuscrit text-[17px] leading-[1.2] font-bold text-doux">
        {t.mention}
      </p>
    </div>
  );
}
