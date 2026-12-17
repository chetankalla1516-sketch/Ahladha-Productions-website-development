import { Outlet } from 'react-router-dom';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

export function Layout() {
  return (
    <div className="flex flex-col min-h-svh relative">
      <Navbar />
      <main className="flex-1 relative">{<Outlet />}</main>
      <Footer />
    </div>
  );
}
