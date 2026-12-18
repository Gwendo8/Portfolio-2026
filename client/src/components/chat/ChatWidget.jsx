import { useCallback, useEffect, useRef } from 'react';
import useJeu from '../../hooks/game/useJeu.js';
import useChat from '../../hooks/chat/useChat.js';
import useChatPage from '../../hooks/chat/useChatPage.js';
import useMotAccueil from '../../hooks/chat/useMotAccueil.js';
import useLanguage from '../../hooks/i18n/useLanguage.js';
import ChatPanneau from './ChatPanneau.jsx';

// Durée du mot « Une question ? » à l'arrivée (choix de l'utilisatrice : 5 s)
const DUREE_MOT = 5000;

// Le chat « posez-moi une question » : une balle fixée en bas à droite, partout sur la page, qui
// ouvre une conversation de questions préparées (aucune IA). Placé dans Layout.
export default function ChatWidget() {
  const { t } = useLanguage();
  const texte = t.chat;
  const chat = useChat(texte.questions.length);
  const balle = useRef(null);
  const motVisible = useMotAccueil(DUREE_MOT, chat.ouvert);

  const fermer = useCallback(
    ({ rendreFocus = false } = {}) => {
      chat.fermer();
      if (rendreFocus) balle.current?.focus();
    },
    [chat.fermer], // eslint-disable-line react-hooks/exhaustive-deps
  );
  useChatPage(chat.ouvert, fermer);

  // Tant que le jeu est ouvert, la balle du chat n'est pas affichée (choix de l'utilisatrice) ; un chat
  // resté ouvert se ferme (sa conversation est gardée), sinon sa case resterait sans balle pour la fermer.
  const jeu = useJeu();
  useEffect(() => {
    if (jeu.ouvert) chat.fermer();
  }, [jeu.ouvert, chat.fermer]); // eslint-disable-line react-hooks/exhaustive-deps
  if (jeu.ouvert) return null;

  return (
    <>
      {chat.ouvert && <ChatPanneau t={texte} chat={chat} onEcrire={() => fermer()} />}
      <span aria-hidden="true" data-visible={motVisible} className="chat-mot">
        {texte.mot}
      </span>
      <button
        ref={balle}
        type="button"
        aria-label={chat.ouvert ? texte.fermerChat : texte.ouvrir}
        onClick={() => (chat.ouvert ? fermer() : chat.ouvrir())}
        className="chat-balle"
      >
        <span aria-hidden="true">{chat.ouvert ? '×' : '?'}</span>
      </button>
    </>
  );
}
