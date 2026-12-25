import { useContext, useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import Offcanvas from 'react-bootstrap/Offcanvas';
import { signOut } from 'firebase/auth';
import {
  Briefcase,
  ChevronDown,
  Heart,
  LogOut,
  Menu,
  X,
} from 'lucide-react';
import { authContext } from '../../context/authContext';
import { firebaseAuth } from '../../config/firebase';
import { getInitials } from '../../utils/format';
import { useWishlist } from '../../hooks/useWishlist';
import BrandLogo from './BrandLogo';

function NavbarComponents() {
  const { user } = useContext(authContext);
  const { savedCount } = useWishlist();
  const location = useLocation();
  const navigate = useNavigate();

  const [scrolled, setScrolled] = useState(false);
  const [menuOpenPath, setMenuOpenPath] = useState(null);
  const [mobileOpenPath, setMobileOpenPath] = useState(null);
  const dropdownRef = useRef(null);

  const routeKey = `${location.pathname}${location.search}`;
  const menuOpen = menuOpenPath === routeKey;
  const mobileOpen = mobileOpenPath === routeKey;

  const isHome = location.pathname === '/';
  const overHero = isHome && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setMenuOpenPath(null);
      }
    };
    const handleEsc = (event) => {
      if (event.key === 'Escape') setMenuOpenPath(null);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(firebaseAuth);
      setMenuOpenPath(null);
      setMobileOpenPath(null);
      navigate('/');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const displayName = user?.displayName || user?.email?.split('@')[0] || 'Traveler';
  const initials = getInitials(user?.displayName || user?.email);

  return (
    <>
      <header className={`w-nav ${scrolled ? 'is-scrolled' : ''} ${overHero ? 'is-over-hero' : ''}`}>
        <div className="w-container w-nav-inner">
          <BrandLogo light={overHero} />

          <nav className="w-nav-links" aria-label="Primary navigation">
            <NavLink to="/" end className="w-nav-link">
              Home
            </NavLink>
            <NavLink to="/trips" className="w-nav-link">
              Destinations
            </NavLink>
            {savedCount > 0 && (
              <NavLink to="/trips?saved=1" className="w-nav-link">
                <Heart size={15} />
                Saved
                <span className="w-count-pill">{savedCount}</span>
              </NavLink>
            )}
            {user && (
              <NavLink to="/MyBooking" className="w-nav-link">
                My Bookings
              </NavLink>
            )}
          </nav>

          <div className="w-nav-actions">
            {user ? (
              <div className="w-profile-wrap" ref={dropdownRef}>
                <button
                  type="button"
                  className="w-profile-btn"
                  onClick={() => setMenuOpenPath((prev) => (prev === routeKey ? null : routeKey))}
                  aria-expanded={menuOpen}
                  aria-haspopup="menu"
                >
                  <span className="w-avatar">{initials}</span>
                  <span style={{ maxWidth: '120px', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {displayName}
                  </span>
                  <ChevronDown size={15} />
                </button>

                {menuOpen && (
                  <div className="w-profile-menu" role="menu">
                    <div className="w-profile-header">
                      <p className="w-profile-name">{displayName}</p>
                      <p className="w-profile-email">{user.email}</p>
                    </div>
                    <Link to="/MyBooking" className="w-profile-item" role="menuitem">
                      <span className="d-inline-flex align-items-center gap-2">
                        <Briefcase size={16} />
                        My Bookings
                      </span>
                    </Link>
                    <Link to="/trips?saved=1" className="w-profile-item" role="menuitem">
                      <span className="d-inline-flex align-items-center gap-2">
                        <Heart size={16} />
                        Saved Trips
                      </span>
                      <span className="w-count-pill">{savedCount}</span>
                    </Link>
                    <hr className="my-1" style={{ borderColor: 'var(--w-border)' }} />
                    <button
                      type="button"
                      className="w-profile-item is-danger"
                      onClick={handleLogout}
                      role="menuitem"
                    >
                      <span className="d-inline-flex align-items-center gap-2">
                        <LogOut size={16} />
                        Sign Out
                      </span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link
                  to="/auth?mode=login"
                  className={`w-btn w-btn-sm ${overHero ? 'w-btn-glass' : 'w-btn-ghost'}`}
                >
                  Log in
                </Link>
                <Link to="/auth?mode=signup" className="w-btn w-btn-sm w-btn-coral">
                  Sign up
                </Link>
              </>
            )}
          </div>

          <button
            type="button"
            className="w-nav-toggle"
            onClick={() => setMobileOpenPath(routeKey)}
            aria-label="Open navigation menu"
          >
            <Menu size={20} />
          </button>
        </div>
      </header>

      <Offcanvas
        show={mobileOpen}
        onHide={() => setMobileOpenPath(null)}
        placement="end"
        style={{ backgroundColor: 'var(--w-bg)', maxWidth: '320px' }}
      >
        <Offcanvas.Header className="border-bottom" style={{ borderColor: 'var(--w-border)' }}>
          <BrandLogo />
          <button
            type="button"
            className="w-btn w-btn-icon w-btn-ghost"
            onClick={() => setMobileOpenPath(null)}
            aria-label="Close navigation menu"
          >
            <X size={20} />
          </button>
        </Offcanvas.Header>
        <Offcanvas.Body className="d-flex flex-column">
          <nav className="d-flex flex-column gap-1" aria-label="Mobile navigation">
            <NavLink to="/" end className="w-mobile-nav-link">
              Home
            </NavLink>
            <NavLink to="/trips" className="w-mobile-nav-link">
              Destinations
            </NavLink>
            <NavLink to="/trips?saved=1" className="w-mobile-nav-link">
              <span>Saved Trips</span>
              {savedCount > 0 && <span className="w-count-pill">{savedCount}</span>}
            </NavLink>
            {user && (
              <NavLink to="/MyBooking" className="w-mobile-nav-link">
                My Bookings
              </NavLink>
            )}
          </nav>

          <div className="mt-auto pt-3 border-top" style={{ borderColor: 'var(--w-border)' }}>
            {user ? (
              <div className="d-flex flex-column gap-3">
                <div className="d-flex align-items-center gap-2 px-2">
                  <span className="w-avatar">{initials}</span>
                  <div style={{ minWidth: 0 }}>
                    <p className="w-profile-name">{displayName}</p>
                    <p className="w-profile-email">{user.email}</p>
                  </div>
                </div>
                <button type="button" className="w-btn w-btn-outline w-100" onClick={handleLogout}>
                  <LogOut size={16} />
                  Sign Out
                </button>
              </div>
            ) : (
              <div className="d-flex flex-column gap-2">
                <Link to="/auth?mode=signup" className="w-btn w-btn-coral w-100">
                  Create Account
                </Link>
                <Link to="/auth?mode=login" className="w-btn w-btn-outline w-100">
                  Log in
                </Link>
              </div>
            )}
          </div>
        </Offcanvas.Body>
      </Offcanvas>
    </>
  );
}

export default NavbarComponents;
