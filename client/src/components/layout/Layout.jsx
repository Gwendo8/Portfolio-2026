import { Outlet } from 'react-router';
import JeuModal from '../game/JeuModal.jsx';
import JeuProvider from '../game/JeuProvider.jsx';
import ChatWidget from '../chat/ChatWidget.jsx';
import Header from './Header.jsx';
import SkipLink from './SkipLink.jsx';

// Cadre commun à toutes les pages : lien d'évitement, en-tête collé, puis la page courante à la place de <Outlet />.
export default function Layout() {
  return (
    <JeuProvider>
      <SkipLink />
      <Header />
      <main id="contenu" tabIndex={-1} className="mx-auto max-w-[1240px] px-5">
        <Outlet />
      </main>
      <ChatWidget />
      <JeuModal />
    </JeuProvider>
  );
}
