import { Outlet } from 'react-router-dom';
import NavbarComponent from '../components/ui/Navbar';
import Footer from '../components/ui/Footer';
import ScrollToTop from '../components/ui/ScrollToTop';

const MainLayout = () => {
  return (
    <>
      <div className="w-ambient-canvas" aria-hidden="true" />
      <ScrollToTop />
      <NavbarComponent />
      <main className="w-main">
        <Outlet />
      </main>
      <Footer />
    </>
  );
};

export default MainLayout;
