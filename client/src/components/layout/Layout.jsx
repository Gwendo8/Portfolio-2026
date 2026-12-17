import { Outlet } from 'react-router';
import Header from './Header.jsx';

// Cadre commun à toutes les pages : en-tête collé, puis la page courante à la place de <Outlet />.
export default function Layout() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-[1240px] px-5">
        <Outlet />
      </main>
    </>
  );
}
