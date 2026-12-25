import { Link } from 'react-router-dom';
import { trips } from '../../data/Trips';
import BrandLogo from './BrandLogo';

const popularLinks = trips.slice(0, 6);
const CURRENT_YEAR = new Date().getFullYear();

const Footer = () => {
  return (
    <footer className="w-footer">
      <div className="w-container">
        <div className="w-footer-grid">
          <div>
            <BrandLogo light />
            <p
              style={{
                color: 'rgba(255, 255, 255, 0.68)',
                fontSize: '0.92rem',
                maxWidth: '340px',
                marginTop: '1rem',
                lineHeight: 1.65,
              }}
            >
              Curated international itineraries designed for travelers who value thoughtful stays,
              transparent pricing, and seamless trip planning.
            </p>
          </div>

          <div>
            <h3 className="w-footer-heading">Explore</h3>
            <ul className="w-footer-links">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/trips">All Destinations</Link>
              </li>
              <li>
                <Link to="/trips?difficulty=Easy">Easy Getaways</Link>
              </li>
              <li>
                <Link to="/trips?difficulty=Moderate">Active Adventures</Link>
              </li>
              <li>
                <Link to="/trips?difficulty=Challenging">Expeditions</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="w-footer-heading">Popular Trips</h3>
            <ul className="w-footer-links">
              {popularLinks.map((trip) => (
                <li key={trip.id}>
                  <Link to={`/trips/${trip.id}`}>{trip.destination}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="w-footer-heading">Account</h3>
            <ul className="w-footer-links">
              <li>
                <Link to="/auth?mode=login">Log in</Link>
              </li>
              <li>
                <Link to="/auth?mode=signup">Create Account</Link>
              </li>
              <li>
                <Link to="/MyBooking">My Bookings</Link>
              </li>
              <li>
                <Link to="/trips?saved=1">Saved Trips</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="w-footer-bottom">
          <span>© {CURRENT_YEAR} Wanderly. All rights reserved.</span>
          <span>Secure booking powered by Firebase Authentication &amp; Cloud Firestore.</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
