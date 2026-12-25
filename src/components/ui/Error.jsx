import { Link, useRouteError } from 'react-router-dom';
import { Compass, Home, MapPin } from 'lucide-react';

const ErrorPage = ({ title, message }) => {
  const routeError = useRouteError();
  const status = routeError?.status || 404;

  const resolvedTitle =
    title ||
    (status === 404 ? 'Looks like you wandered off the map' : 'Something went wrong');

  const resolvedMessage =
    message ||
    routeError?.statusText ||
    routeError?.message ||
    'The page you are looking for might have been moved or no longer exists.';

  return (
    <section className="w-section">
      <div className="w-container">
        <div
          className="w-panel text-center mx-auto"
          style={{ maxWidth: '560px', padding: '3rem 2rem' }}
        >
          <div
            className="mx-auto mb-3 d-inline-flex align-items-center justify-content-center"
            style={{
              width: '68px',
              height: '68px',
              borderRadius: '18px',
              backgroundColor: 'var(--w-ocean-50)',
              color: 'var(--w-ocean-900)',
            }}
          >
            <Compass size={32} />
          </div>
          <p className="w-eyebrow justify-content-center mb-2">Error {status}</p>
          <h1 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', marginBottom: '0.75rem' }}>
            {resolvedTitle}
          </h1>
          <p style={{ marginBottom: '1.75rem' }}>{resolvedMessage}</p>
          <div className="d-flex flex-wrap justify-content-center gap-2">
            <Link to="/" className="w-btn w-btn-ocean">
              <Home size={16} />
              Back to Home
            </Link>
            <Link to="/trips" className="w-btn w-btn-outline">
              <MapPin size={16} />
              Explore Trips
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ErrorPage;
