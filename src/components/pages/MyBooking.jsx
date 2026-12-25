import { useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { collection, getDocs, orderBy, query, where } from 'firebase/firestore';
import {
  AlertCircle,
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  Plus,
} from 'lucide-react';
import { authContext } from '../../context/authContext';
import { trips } from '../../data/Trips';
import { db } from '../../config/firebase';
import { formatDate, formatPriceINR } from '../../utils/format';
import { BookingCardSkeleton } from '../ui/Skeletons';

const MyBooking = () => {
  const { user } = useContext(authContext);
  const [state, setState] = useState({
    bookings: [],
    loading: Boolean(user?.uid),
    error: '',
  });

  useEffect(() => {
    if (!user?.uid) return undefined;

    let cancelled = false;

    const fetchBookings = async () => {
      try {
        const q = query(
          collection(db, 'bookings'),
          where('userId', '==', user.uid),
          orderBy('createdAt', 'desc'),
        );
        const querySnapshot = await getDocs(q);
        const bookingData = querySnapshot.docs.map((docSnap) => ({
          id: docSnap.id,
          ...docSnap.data(),
        }));
        if (!cancelled) {
          setState({ bookings: bookingData, loading: false, error: '' });
        }
      } catch (err) {
        console.error('Failed to fetch bookings:', err);
        if (!cancelled) {
          setState({
            bookings: [],
            loading: false,
            error:
              'Unable to load your bookings right now. Please refresh the page or check your Firestore connection.',
          });
        }
      }
    };

    fetchBookings();
    return () => {
      cancelled = true;
    };
  }, [user?.uid]);

  const { bookings, loading, error } = state;

  return (
    <>
      <section className="w-page-banner">
        <img
          src={trips.find((t) => t.id === 12)?.image || trips[0].image}
          alt=""
          aria-hidden="true"
        />
        <div className="w-container w-page-banner-inner d-flex flex-wrap align-items-end justify-content-between gap-3">
          <div>
            <span className="w-eyebrow" style={{ color: '#F7D9C4' }}>
              Traveler Dashboard
            </span>
            <h1 className="w-section-title" style={{ color: '#FFFFFF' }}>
              My Bookings
            </h1>
            <p className="w-section-sub mb-0" style={{ color: 'rgba(255,255,255,0.84)' }}>
              {user?.email
                ? `Showing reservations linked to ${user.email}.`
                : 'Review and manage your confirmed trips.'}
            </p>
          </div>
          <Link to="/trips" className="w-btn w-btn-coral">
            <Plus size={16} />
            Book Another Trip
          </Link>
        </div>
      </section>

      <section className="w-section" style={{ paddingTop: '2.5rem' }}>
        <div className="w-container">

        {error && (
          <div className="w-alert w-alert-danger mb-4" role="alert">
            <AlertCircle size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
            <span>{error}</span>
          </div>
        )}

        {loading ? (
          <div className="d-flex flex-column gap-3">
            <BookingCardSkeleton />
            <BookingCardSkeleton />
          </div>
        ) : bookings.length === 0 ? (
          <div className="w-panel text-center mx-auto py-5" style={{ maxWidth: '580px' }}>
            <div
              className="mx-auto mb-3 d-inline-flex align-items-center justify-content-center"
              style={{
                width: '66px',
                height: '66px',
                borderRadius: '18px',
                backgroundColor: 'var(--w-ocean-50)',
                color: 'var(--w-ocean-900)',
              }}
            >
              <Briefcase size={30} />
            </div>
            <h2 className="h4 fw-bold mb-2">No trips booked yet</h2>
            <p className="mb-4 mx-auto" style={{ maxWidth: '420px' }}>
              Your itinerary list is ready for its first stamp. Explore curated destinations and
              reserve your next escape.
            </p>
            <Link to="/trips" className="w-btn w-btn-coral w-btn-lg">
              Explore Destinations
              <ArrowRight size={16} />
            </Link>
          </div>
        ) : (
          <div className="d-flex flex-column gap-3">
            {bookings.map((b) => {
              const bookedTrip = trips.find((t) => t.id === Number(b.tripId));
              const title = bookedTrip?.name || b.tripName || 'Curated Journey';
              const destination = bookedTrip?.destination || 'International Destination';
              const imageSrc = bookedTrip?.image || trips[0].image;

              return (
                <article key={b.id} className="w-booking-card">
                  <div className="w-booking-thumb">
                    <img src={imageSrc} alt={title} loading="lazy" />
                  </div>

                  <div className="w-booking-body">
                    <div className="d-flex flex-wrap align-items-start justify-content-between gap-2">
                      <div>
                        <span className="w-badge w-badge-teal mb-2">
                          <CheckCircle2 size={13} />
                          Confirmed
                        </span>
                        <h2 className="h4 fw-bold mb-1" style={{ color: 'var(--w-ocean-900)' }}>
                          {title}
                        </h2>
                        <p
                          className="d-inline-flex align-items-center gap-1 mb-0"
                          style={{ fontSize: '0.88rem', color: 'var(--w-text-muted)' }}
                        >
                          <MapPin size={14} style={{ color: 'var(--w-coral-500)' }} />
                          {destination}
                        </p>
                      </div>
                      <span
                        className="w-badge w-badge-sand w-tabular"
                        style={{ fontSize: '0.72rem' }}
                      >
                        Ref: {String(b.id).slice(0, 8).toUpperCase()}
                      </span>
                    </div>

                    <div className="w-booking-facts">
                      <div>
                        <span className="w-fact-label">Travel Date</span>
                        <span className="w-fact-val">{formatDate(b.date)}</span>
                      </div>
                      <div>
                        <span className="w-fact-label">Travelers</span>
                        <span className="w-fact-val w-tabular">
                          {b.members || 1} {Number(b.members) === 1 ? 'Guest' : 'Guests'}
                        </span>
                      </div>
                      <div>
                        <span className="w-fact-label">Total Amount</span>
                        <span className="w-fact-val w-tabular">{formatPriceINR(b.total)}</span>
                      </div>
                      <div>
                        <span className="w-fact-label">Booked On</span>
                        <span className="w-fact-val">{formatDate(b.createdAt, '—')}</span>
                      </div>
                    </div>

                    {(b.email || b.mobile || b.description) && (
                      <div
                        className="d-flex flex-wrap gap-3"
                        style={{ fontSize: '0.84rem', color: 'var(--w-text-secondary)' }}
                      >
                        {b.email && (
                          <span className="d-inline-flex align-items-center gap-1">
                            <Mail size={14} style={{ color: 'var(--w-text-muted)' }} />
                            {b.email}
                          </span>
                        )}
                        {b.mobile && (
                          <span className="d-inline-flex align-items-center gap-1">
                            <Phone size={14} style={{ color: 'var(--w-text-muted)' }} />
                            {b.mobile}
                          </span>
                        )}
                      </div>
                    )}

                    {b.description && (
                      <p
                        className="mb-0 px-3 py-2 rounded-2"
                        style={{
                          fontSize: '0.86rem',
                          backgroundColor: 'var(--w-ocean-50)',
                          color: 'var(--w-ocean-900)',
                        }}
                      >
                        <strong>Request:</strong> {b.description}
                      </p>
                    )}

                    <div className="d-flex flex-wrap gap-2 mt-auto pt-1">
                      {bookedTrip && (
                        <Link
                          to={`/trips/${bookedTrip.id}`}
                          className="w-btn w-btn-outline w-btn-sm"
                        >
                          View Itinerary
                          <ArrowRight size={14} />
                        </Link>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
      </section>
    </>
  );
};

export default MyBooking;
