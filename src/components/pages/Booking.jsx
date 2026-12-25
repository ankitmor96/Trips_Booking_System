import { useContext, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { addDoc, collection } from 'firebase/firestore';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Compass,
  Mail,
  MapPin,
  Minus,
  Phone,
  Plus,
  ShieldCheck,
  User,
} from 'lucide-react';
import { trips } from '../../data/Trips';
import { authContext } from '../../context/authContext';
import { db } from '../../config/firebase';
import {
  formatDate,
  formatPriceINR,
  getDifficultyMeta,
  getTodayInputDate,
} from '../../utils/format';

const Booking = () => {
  const { id } = useParams();
  const location = useLocation();
  const { user } = useContext(authContext);

  const trip = trips.find((t) => t.id === Number(id));
  const initialMembers = Math.max(1, Math.min(20, Number(location.state?.members) || 1));

  const [booking, setBooking] = useState({
    name: user?.displayName || '',
    email: user?.email || '',
    mobile: '',
    date: '',
    members: initialMembers,
    description: location.state?.description || '',
  });

  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState(null);

  if (!trip) {
    return (
      <section className="w-section">
        <div className="w-container">
          <div className="w-panel text-center mx-auto py-5" style={{ maxWidth: '520px' }}>
            <Compass size={32} style={{ color: 'var(--w-ocean-900)' }} className="mb-3" />
            <h1 className="h4 fw-bold mb-2">Trip not found</h1>
            <p className="mb-4">We could not load this trip for booking. Please choose a destination.</p>
            <Link to="/trips" className="w-btn w-btn-ocean">
              Explore Destinations
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const membersCount = Math.max(1, Number(booking.members) || 1);
  const totalAmount = trip.price * membersCount;
  const difficulty = getDifficultyMeta(trip.difficulty);
  const minDate = getTodayInputDate();

  const handleChange = (field, value) => {
    setBooking((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
    if (submitError) setSubmitError('');
  };

  const validate = () => {
    const next = {};
    if (!booking.name.trim()) next.name = 'Please enter the primary traveler name.';
    if (!booking.email.trim() || !booking.email.includes('@')) {
      next.email = 'Please enter a valid email address.';
    }
    const digits = booking.mobile.replace(/\D/g, '');
    if (digits.length < 10) {
      next.mobile = 'Please enter a valid mobile number (at least 10 digits).';
    }
    if (!booking.date) {
      next.date = 'Please select your preferred travel start date.';
    } else if (booking.date < minDate) {
      next.date = 'Start date cannot be in the past.';
    }
    if (membersCount < 1) {
      next.members = 'At least 1 traveler is required.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    setSubmitError('');

    try {
      const bookingData = {
        id: user.uid,
        name: booking.name.trim(),
        email: booking.email.trim(),
        mobile: booking.mobile.trim(),
        date: booking.date,
        members: membersCount,
        total: totalAmount,
        description: booking.description.trim(),
        tripId: trip.id,
        tripName: trip.name,
        userId: user.uid,
        createdAt: new Date(),
      };

      const docRef = await addDoc(collection(db, 'bookings'), bookingData);
      setConfirmation({
        referenceId: docRef.id,
        ...bookingData,
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
      console.error('Booking Error:', error);
      setSubmitError('We could not save your booking right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmation) {
    return (
      <section className="w-booking-backdrop-section">
        <img src={trip.image} alt="" aria-hidden="true" className="w-booking-backdrop-img" />
        <div className="w-booking-backdrop-scrim" aria-hidden="true" />
        <div className="w-container position-relative" style={{ zIndex: 2 }}>
          <div className="w-panel mx-auto" style={{ maxWidth: '680px', padding: '2.5rem 2rem' }}>
            <div className="w-steps justify-content-center mb-4">
              <span className="w-step is-done">
                <span className="w-step-dot"><Check size={14} /></span>
                Trip Selected
              </span>
              <span style={{ color: 'var(--w-border-strong)' }}>—</span>
              <span className="w-step is-done">
                <span className="w-step-dot"><Check size={14} /></span>
                Details Submitted
              </span>
              <span style={{ color: 'var(--w-border-strong)' }}>—</span>
              <span className="w-step is-done">
                <span className="w-step-dot"><Check size={14} /></span>
                Confirmed
              </span>
            </div>

            <div className="text-center mb-4">
              <div
                className="mx-auto mb-3 d-inline-flex align-items-center justify-content-center"
                style={{
                  width: '68px',
                  height: '68px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--w-teal-50)',
                  color: 'var(--w-teal-700)',
                }}
              >
                <CheckCircle2 size={36} />
              </div>
              <h1 className="h2 fw-bold mb-2">Booking Confirmed</h1>
              <p className="mb-2">
                Your reservation for <strong>{trip.name}</strong> has been saved to your account.
              </p>
              <span className="w-badge w-badge-navy w-tabular">
                Reference ID: {confirmation.referenceId.slice(0, 10).toUpperCase()}
              </span>
            </div>

            <div className="w-booking-facts mb-4">
              <div>
                <span className="w-fact-label">Destination</span>
                <span className="w-fact-val">{trip.destination}</span>
              </div>
              <div>
                <span className="w-fact-label">Start Date</span>
                <span className="w-fact-val">{formatDate(confirmation.date)}</span>
              </div>
              <div>
                <span className="w-fact-label">Travelers</span>
                <span className="w-fact-val w-tabular">
                  {confirmation.members} {confirmation.members === 1 ? 'Guest' : 'Guests'}
                </span>
              </div>
              <div>
                <span className="w-fact-label">Total</span>
                <span className="w-fact-val w-tabular">{formatPriceINR(confirmation.total)}</span>
              </div>
            </div>

            <div className="d-flex flex-wrap justify-content-center gap-2">
              <Link to="/MyBooking" className="w-btn w-btn-coral">
                View My Bookings
                <ArrowRight size={16} />
              </Link>
              <Link to="/trips" className="w-btn w-btn-outline">
                Explore More Trips
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="w-booking-backdrop-section">
      <img src={trip.image} alt="" aria-hidden="true" className="w-booking-backdrop-img" />
      <div className="w-booking-backdrop-scrim" aria-hidden="true" />
      <div className="w-container position-relative" style={{ zIndex: 2 }}>
        <div className="mb-3">
          <Link
            to={`/trips/${trip.id}`}
            className="w-btn w-btn-glass w-btn-sm"
          >
            <ArrowLeft size={15} />
            Back to {trip.name}
          </Link>
        </div>

        <h1
          style={{
            color: '#FFFFFF',
            fontSize: 'var(--w-text-h1)',
            fontWeight: 800,
            marginBottom: '0.5rem',
            textShadow: '0 2px 20px rgba(6, 24, 41, 0.4)',
          }}
        >
          Complete your booking
        </h1>
        <p className="mb-3" style={{ maxWidth: '600px', color: 'rgba(255, 255, 255, 0.88)' }}>
          Enter your traveler details below to reserve <strong>{trip.name}</strong>. Your total is
          calculated live.
        </p>

        {/* Progress Steps */}
        <div className="w-steps w-steps-glass">
          <span className="w-step is-done">
            <span className="w-step-dot"><Check size={14} /></span>
            Trip Selected
          </span>
          <span style={{ color: 'var(--w-border-strong)' }}>—</span>
          <span className="w-step is-active">
            <span className="w-step-dot">2</span>
            Traveler Details
          </span>
          <span style={{ color: 'var(--w-border-strong)' }}>—</span>
          <span className="w-step">
            <span className="w-step-dot">3</span>
            Confirmation
          </span>
        </div>

        <div className="w-checkout-layout">
          {/* Booking Form */}
          <form onSubmit={handleSubmit} noValidate className="w-panel">
            <h2 className="h5 fw-bold mb-1" style={{ color: 'var(--w-ocean-900)' }}>
              Primary Traveler Information
            </h2>
            <p className="mb-4" style={{ fontSize: '0.88rem' }}>
              Used to identify your reservation inside your Wanderly account.
            </p>

            {submitError && (
              <div className="w-alert w-alert-danger mb-4" role="alert">
                <AlertCircle size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
                <span>{submitError}</span>
              </div>
            )}

            <div className="row g-3">
              <div className="col-md-6">
                <div className="w-field">
                  <label htmlFor="booking-name" className="w-label">
                    Full Name *
                  </label>
                  <div className="w-input-icon-wrap">
                    <span className="w-input-icon"><User size={16} /></span>
                    <input
                      id="booking-name"
                      type="text"
                      className={`w-input w-input-with-icon ${errors.name ? 'is-invalid' : ''}`}
                      placeholder="Enter your full name"
                      value={booking.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      disabled={submitting}
                    />
                  </div>
                  {errors.name && <span className="w-field-error">{errors.name}</span>}
                </div>
              </div>

              <div className="col-md-6">
                <div className="w-field">
                  <label htmlFor="booking-email" className="w-label">
                    Email Address *
                  </label>
                  <div className="w-input-icon-wrap">
                    <span className="w-input-icon"><Mail size={16} /></span>
                    <input
                      id="booking-email"
                      type="email"
                      className={`w-input w-input-with-icon ${errors.email ? 'is-invalid' : ''}`}
                      placeholder="name@example.com"
                      value={booking.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      disabled={submitting}
                    />
                  </div>
                  {errors.email && <span className="w-field-error">{errors.email}</span>}
                </div>
              </div>

              <div className="col-md-6">
                <div className="w-field">
                  <label htmlFor="booking-mobile" className="w-label">
                    Mobile Number *
                  </label>
                  <div className="w-input-icon-wrap">
                    <span className="w-input-icon"><Phone size={16} /></span>
                    <input
                      id="booking-mobile"
                      type="tel"
                      className={`w-input w-input-with-icon ${errors.mobile ? 'is-invalid' : ''}`}
                      placeholder="+91 98765 43210"
                      value={booking.mobile}
                      onChange={(e) => handleChange('mobile', e.target.value)}
                      disabled={submitting}
                    />
                  </div>
                  {errors.mobile && <span className="w-field-error">{errors.mobile}</span>}
                </div>
              </div>

              <div className="col-md-6">
                <div className="w-field">
                  <label htmlFor="booking-date" className="w-label">
                    Preferred Start Date *
                  </label>
                  <div className="w-input-icon-wrap">
                    <span className="w-input-icon"><Calendar size={16} /></span>
                    <input
                      id="booking-date"
                      type="date"
                      min={minDate}
                      className={`w-input w-input-with-icon ${errors.date ? 'is-invalid' : ''}`}
                      value={booking.date}
                      onChange={(e) => handleChange('date', e.target.value)}
                      disabled={submitting}
                    />
                  </div>
                  {errors.date && <span className="w-field-error">{errors.date}</span>}
                </div>
              </div>

              <div className="col-md-6">
                <div className="w-field">
                  <span className="w-label">Number of Travelers *</span>
                  <div className="w-stepper">
                    <button
                      type="button"
                      className="w-stepper-btn"
                      onClick={() => handleChange('members', Math.max(1, membersCount - 1))}
                      disabled={membersCount <= 1 || submitting}
                      aria-label="Decrease travelers"
                    >
                      <Minus size={15} />
                    </button>
                    <span className="w-stepper-val w-tabular">
                      {membersCount} {membersCount === 1 ? 'Traveler' : 'Travelers'}
                    </span>
                    <button
                      type="button"
                      className="w-stepper-btn"
                      onClick={() => handleChange('members', Math.min(20, membersCount + 1))}
                      disabled={submitting}
                      aria-label="Increase travelers"
                    >
                      <Plus size={15} />
                    </button>
                  </div>
                  {errors.members && <span className="w-field-error">{errors.members}</span>}
                </div>
              </div>

              <div className="col-md-6">
                <div className="w-field">
                  <label htmlFor="booking-total" className="w-label">
                    Calculated Grand Total
                  </label>
                  <input
                    id="booking-total"
                    type="text"
                    readOnly
                    className="w-input w-tabular fw-bold"
                    style={{ backgroundColor: 'var(--w-sand-50)', color: 'var(--w-ocean-900)' }}
                    value={formatPriceINR(totalAmount)}
                  />
                </div>
              </div>

              <div className="col-12">
                <div className="w-field">
                  <label htmlFor="booking-notes" className="w-label">
                    Special Requests (Optional)
                  </label>
                  <textarea
                    id="booking-notes"
                    className="w-textarea"
                    placeholder="Meal preferences, accessibility needs, or arrival notes..."
                    value={booking.description}
                    onChange={(e) => handleChange('description', e.target.value)}
                    disabled={submitting}
                  />
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-top" style={{ borderColor: 'var(--w-border)' }}>
              <button
                type="submit"
                className="w-btn w-btn-coral w-btn-lg w-100"
                disabled={submitting}
              >
                {submitting ? (
                  <span className="w-loader-inline">
                    <span className="w-loader-ring w-loader-ring-sm" aria-hidden="true" />
                    <span>Saving your booking...</span>
                  </span>
                ) : (
                  <>
                    Confirm Booking · {formatPriceINR(totalAmount)}
                    <ArrowRight size={17} />
                  </>
                )}
              </button>
              <p
                className="d-flex align-items-center justify-content-center gap-1 mt-3 mb-0 text-center"
                style={{ fontSize: '0.8rem', color: 'var(--w-text-muted)' }}
              >
                <ShieldCheck size={14} style={{ color: 'var(--w-teal-600)' }} />
                Stored securely in your Wanderly account via Cloud Firestore
              </p>
            </div>
          </form>

          {/* Sticky Trip Summary */}
          <aside className="w-sticky-book">
            <div className="w-summary-thumb">
              <img src={trip.image} alt={`${trip.name} in ${trip.destination}`} />
            </div>

            <div className="d-flex flex-wrap gap-2 mb-2">
              <span className={`w-badge ${difficulty.badgeClass}`}>{difficulty.label}</span>
              <span className="w-badge w-badge-sand">{trip.duration}</span>
            </div>

            <h2 className="h5 fw-bold mb-1" style={{ color: 'var(--w-ocean-900)' }}>
              {trip.name}
            </h2>
            <p
              className="d-inline-flex align-items-center gap-1 mb-3"
              style={{ fontSize: '0.88rem', color: 'var(--w-text-muted)' }}
            >
              <MapPin size={14} style={{ color: 'var(--w-coral-500)' }} />
              {trip.destination}
            </p>

            <div
              className="py-3 border-top border-bottom mb-3"
              style={{ borderColor: 'var(--w-border)' }}
            >
              <div className="w-price-row">
                <span>Price per traveler</span>
                <span className="w-tabular fw-semibold">{formatPriceINR(trip.price)}</span>
              </div>
              <div className="w-price-row">
                <span>Travelers</span>
                <span className="w-tabular fw-semibold">× {membersCount}</span>
              </div>
              {booking.date && (
                <div className="w-price-row">
                  <span>Start date</span>
                  <span className="fw-semibold">{formatDate(booking.date)}</span>
                </div>
              )}
              <div className="w-price-total">
                <span>Total Amount</span>
                <span className="w-tabular" style={{ fontSize: '1.3rem' }}>
                  {formatPriceINR(totalAmount)}
                </span>
              </div>
            </div>

            <p
              className="fw-bold mb-2"
              style={{
                fontSize: '0.76rem',
                textTransform: 'uppercase',
                letterSpacing: '0.07em',
                color: 'var(--w-text-muted)',
              }}
            >
              Included in package
            </p>
            <ul className="list-unstyled d-flex flex-column gap-1 mb-3">
              {trip.inclusions.map((item) => (
                <li
                  key={item}
                  className="d-flex align-items-center gap-2"
                  style={{ fontSize: '0.86rem', color: 'var(--w-text-secondary)' }}
                >
                  <Check size={14} style={{ color: 'var(--w-teal-600)', flexShrink: 0 }} />
                  {item}
                </li>
              ))}
            </ul>

            <div
              className="d-flex align-items-center gap-2"
              style={{ fontSize: '0.8rem', color: 'var(--w-text-muted)' }}
            >
              <Clock size={14} />
              <span>Best time: {trip.bestTimeToVisit}</span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default Booking;
