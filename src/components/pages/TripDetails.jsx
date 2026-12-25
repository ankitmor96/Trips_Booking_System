import { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Modal from 'react-bootstrap/Modal';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Compass,
  Heart,
  MapPin,
  MessageSquare,
  Minus,
  Plus,
  Share2,
  ShieldCheck,
  Star,
  X,
} from 'lucide-react';
import { trips } from '../../data/Trips';
import { formatPriceINR, getDifficultyMeta } from '../../utils/format';
import { useWishlist } from '../../hooks/useWishlist';
import TripCard from '../ui/TripCard';

const TripDetails = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { isSaved, toggleSave } = useWishlist();

  const trip = trips.find((t) => t.id === Number(id));

  const [openDays, setOpenDays] = useState([0]);
  const [previewGuests, setPreviewGuests] = useState(2);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquirySubmitted, setInquirySubmitted] = useState(false);
  const [inquiryText, setInquiryText] = useState('');
  const [toast, setToast] = useState('');

  const relatedTrips = useMemo(() => {
    if (!trip) return [];
    const others = trips.filter((t) => t.id !== trip.id);
    return others
      .sort((a, b) => {
        const sameDiffA = a.difficulty === trip.difficulty ? 0 : 1;
        const sameDiffB = b.difficulty === trip.difficulty ? 0 : 1;
        if (sameDiffA !== sameDiffB) return sameDiffA - sameDiffB;
        return Math.abs(a.price - trip.price) - Math.abs(b.price - trip.price);
      })
      .slice(0, 3);
  }, [trip]);

  if (!trip) {
    return (
      <section className="w-section">
        <div className="w-container">
          <div className="w-panel text-center mx-auto py-5" style={{ maxWidth: '540px' }}>
            <div
              className="mx-auto mb-3 d-inline-flex align-items-center justify-content-center"
              style={{
                width: '64px',
                height: '64px',
                borderRadius: '16px',
                backgroundColor: 'var(--w-ocean-50)',
                color: 'var(--w-ocean-900)',
              }}
            >
              <Compass size={30} />
            </div>
            <h1 className="h3 fw-bold mb-2">Trip not found</h1>
            <p className="mb-4">
              We could not locate that itinerary. It may have been removed or the link may be
              incorrect.
            </p>
            <Link to="/trips" className="w-btn w-btn-ocean">
              <ArrowLeft size={16} />
              Back to Destinations
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const difficulty = getDifficultyMeta(trip.difficulty);
  const saved = isSaved(trip.id);
  const estimatedTotal = trip.price * previewGuests;

  const toggleDay = (idx) => {
    setOpenDays((prev) => (prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]));
  };

  const allExpanded = openDays.length === trip.itinerary.length;
  const toggleAllDays = () => {
    setOpenDays(allExpanded ? [] : trip.itinerary.map((_, idx) => idx));
  };

  const handleShare = async () => {
    const url = window.location.href;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
      }
      setToast('Trip link copied to clipboard');
      window.setTimeout(() => setToast(''), 2600);
    } catch {
      setToast('Copy the URL from your browser address bar');
      window.setTimeout(() => setToast(''), 2600);
    }
  };

  const handleBookNow = () => {
    navigate(`/booking/${trip.id}`, { state: { members: previewGuests } });
  };

  const handleInquirySubmit = (event) => {
    event.preventDefault();
    setInquirySubmitted(true);
  };

  return (
    <>
      <section className="w-detail-page-wrap">
        <div className="w-container">
          {/* Breadcrumbs + Top Utility Bar */}
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-3">
            <nav className="w-breadcrumbs w-glass-pill-bar" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <ChevronRight size={14} />
              <Link to="/trips">Destinations</Link>
              <ChevronRight size={14} />
              <span style={{ color: 'var(--w-ocean-900)', fontWeight: 600 }}>{trip.name}</span>
            </nav>

            <div className="d-flex align-items-center gap-2">
              <button type="button" className="w-btn w-btn-outline w-btn-sm" onClick={handleShare}>
                <Share2 size={15} />
                Share
              </button>
              <button
                type="button"
                className={`w-btn w-btn-sm ${saved ? 'w-btn-coral' : 'w-btn-outline'}`}
                onClick={() => toggleSave(trip.id)}
                aria-pressed={saved}
              >
                <Heart size={15} fill={saved ? 'currentColor' : 'none'} />
                {saved ? 'Saved' : 'Save Trip'}
              </button>
            </div>
          </div>

          {/* Large Hero Image Showcase with Floating Liquid Glass Info Slab */}
          <div className="w-detail-hero mb-4">
            <img src={trip.image} alt={`${trip.name} in ${trip.destination}`} />
            <div className="w-detail-hero-overlay">
              <div className="w-detail-hero-glass">
                <div className="d-flex flex-wrap align-items-center gap-2 mb-2">
                  <span className="w-badge w-badge-glass">{difficulty.label}</span>
                  <span className="w-badge w-badge-glass w-tabular">
                    <Star size={12} fill="#D97706" color="#D97706" />
                    {trip.rating.toFixed(1)} rating
                  </span>
                  <span className="w-badge w-badge-glass">{trip.duration}</span>
                  <span className="w-badge w-badge-glass">
                    <Calendar size={12} />
                    {trip.bestTimeToVisit}
                  </span>
                </div>
                <h1
                  style={{
                    color: '#FFFFFF',
                    fontSize: 'var(--w-text-h1)',
                    fontWeight: 800,
                    marginBottom: '0.35rem',
                    textShadow: '0 2px 18px rgba(6, 24, 41, 0.35)',
                  }}
                >
                  {trip.name}
                </h1>
                <p
                  className="d-inline-flex align-items-center gap-1 mb-0 fw-semibold"
                  style={{ color: 'rgba(255, 255, 255, 0.92)', fontSize: '1rem' }}
                >
                  <MapPin size={17} style={{ color: '#FF9B7E' }} />
                  {trip.destination}
                </p>
              </div>
            </div>
          </div>

          {/* Content Grid + Sticky Booking Card */}
          <div className="w-detail-layout">
            <div className="d-flex flex-column gap-4">
              {/* Quick Facts Bar */}
              <div className="w-meta-strip">
                <div className="w-meta-box">
                  <span className="w-meta-box-label">Duration</span>
                  <span className="w-meta-box-val">{trip.duration}</span>
                </div>
                <div className="w-meta-box">
                  <span className="w-meta-box-label">Pace</span>
                  <span className="w-meta-box-val">{trip.difficulty}</span>
                </div>
                <div className="w-meta-box">
                  <span className="w-meta-box-label">Rating</span>
                  <span className="w-meta-box-val w-tabular">{trip.rating.toFixed(1)} / 5.0</span>
                </div>
                <div className="w-meta-box">
                  <span className="w-meta-box-label">Best Time</span>
                  <span className="w-meta-box-val" style={{ fontSize: '0.84rem' }}>
                    {trip.bestTimeToVisit}
                  </span>
                </div>
              </div>

              {/* Overview */}
              <div className="w-panel">
                <h2 className="h4 fw-bold mb-2">About this journey</h2>
                <p style={{ fontSize: '1rem', lineHeight: 1.75, margin: 0 }}>{trip.overview}</p>
              </div>

              {/* Highlights */}
              <div className="w-panel">
                <h2 className="h4 fw-bold mb-3">Trip highlights</h2>
                <div className="w-highlight-grid">
                  {trip.highlights.map((item) => (
                    <div key={item} className="w-highlight-item">
                      <CheckCircle2
                        size={18}
                        style={{ color: 'var(--w-teal-600)', flexShrink: 0 }}
                      />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Day-by-Day Itinerary */}
              <div className="w-panel">
                <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
                  <div>
                    <h2 className="h4 fw-bold mb-1">Day-by-day itinerary</h2>
                    <p className="mb-0" style={{ fontSize: '0.88rem' }}>
                      {trip.itinerary.length} thoughtfully paced days in {trip.destination}.
                    </p>
                  </div>
                  <button
                    type="button"
                    className="btn btn-link btn-sm p-0 text-decoration-none fw-semibold"
                    style={{ color: 'var(--w-coral-600)' }}
                    onClick={toggleAllDays}
                  >
                    {allExpanded ? 'Collapse all' : 'Expand all'}
                  </button>
                </div>

                <div className="w-itinerary-list">
                  {trip.itinerary.map((day, idx) => {
                    const isOpen = openDays.includes(idx);
                    return (
                      <div key={day.day} className={`w-itinerary-item ${isOpen ? 'is-open' : ''}`}>
                        <button
                          type="button"
                          className="w-itinerary-trigger"
                          onClick={() => toggleDay(idx)}
                          aria-expanded={isOpen}
                        >
                          <div className="d-flex align-items-center gap-3">
                            <span className="w-day-num w-tabular">
                              {String(day.day).padStart(2, '0')}
                            </span>
                            <div>
                              <span
                                className="d-block"
                                style={{
                                  fontSize: '0.72rem',
                                  fontWeight: 700,
                                  textTransform: 'uppercase',
                                  letterSpacing: '0.07em',
                                  color: 'var(--w-text-muted)',
                                }}
                              >
                                Day {day.day}
                              </span>
                              <span
                                className="fw-bold"
                                style={{ color: 'var(--w-ocean-900)', fontSize: '0.98rem' }}
                              >
                                {day.title}
                              </span>
                            </div>
                          </div>
                          <ChevronDown
                            size={18}
                            style={{
                              color: 'var(--w-text-muted)',
                              transform: isOpen ? 'rotate(180deg)' : 'none',
                              transition: 'transform 200ms ease',
                            }}
                          />
                        </button>
                        {isOpen && <div className="w-itinerary-body">{day.description}</div>}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Inclusions & Exclusions */}
              <div className="row g-3">
                <div className="col-md-6">
                  <div className="w-panel h-100">
                    <h3 className="h5 fw-bold mb-3" style={{ color: 'var(--w-teal-700)' }}>
                      What&apos;s included
                    </h3>
                    <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
                      {trip.inclusions.map((item) => (
                        <li key={item} className="d-flex align-items-start gap-2" style={{ fontSize: '0.94rem' }}>
                          <Check
                            size={17}
                            style={{ color: 'var(--w-teal-600)', marginTop: '3px', flexShrink: 0 }}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="w-panel h-100">
                    <h3 className="h5 fw-bold mb-3" style={{ color: 'var(--w-rose-700)' }}>
                      Not included
                    </h3>
                    <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
                      {trip.exclusions.map((item) => (
                        <li key={item} className="d-flex align-items-start gap-2" style={{ fontSize: '0.94rem' }}>
                          <X
                            size={17}
                            style={{ color: '#BE123C', marginTop: '3px', flexShrink: 0 }}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div>
                <Link to="/trips" className="w-btn w-btn-outline">
                  <ArrowLeft size={16} />
                  Back to all destinations
                </Link>
              </div>
            </div>

            {/* Sticky Booking Sidebar */}
            <aside className="d-none d-lg-block">
              <div className="w-sticky-book">
                <span className="w-trip-price-label">Price per traveler</span>
                <div className="d-flex align-items-baseline justify-content-between gap-2 mb-3">
                  <span
                    className="w-tabular fw-bold"
                    style={{ fontSize: '1.9rem', color: 'var(--w-ocean-900)', letterSpacing: '-0.03em' }}
                  >
                    {formatPriceINR(trip.price)}
                  </span>
                  <span className="w-rating-inline w-tabular">
                    <Star size={14} fill="#D97706" color="#D97706" />
                    {trip.rating.toFixed(1)}
                  </span>
                </div>

                <div
                  className="d-flex align-items-center gap-2 mb-3 pb-3 border-bottom"
                  style={{ borderColor: 'var(--w-border)', fontSize: '0.88rem', color: 'var(--w-text-secondary)' }}
                >
                  <Clock size={15} style={{ color: 'var(--w-coral-500)' }} />
                  <span>{trip.duration}</span>
                </div>

                <div className="w-field mb-3">
                  <span className="w-label">Estimate for travelers</span>
                  <div className="w-stepper">
                    <button
                      type="button"
                      className="w-stepper-btn"
                      onClick={() => setPreviewGuests((g) => Math.max(1, g - 1))}
                      disabled={previewGuests <= 1}
                      aria-label="Decrease travelers"
                    >
                      <Minus size={15} />
                    </button>
                    <span className="w-stepper-val w-tabular">
                      {previewGuests} {previewGuests === 1 ? 'Guest' : 'Guests'}
                    </span>
                    <button
                      type="button"
                      className="w-stepper-btn"
                      onClick={() => setPreviewGuests((g) => Math.min(20, g + 1))}
                      aria-label="Increase travelers"
                    >
                      <Plus size={15} />
                    </button>
                  </div>
                </div>

                <div
                  className="p-3 rounded-3 mb-3"
                  style={{ backgroundColor: 'var(--w-sand-50)', border: '1px solid var(--w-border)' }}
                >
                  <div className="w-price-row py-1">
                    <span className="w-tabular">
                      {formatPriceINR(trip.price)} × {previewGuests}
                    </span>
                    <span className="w-tabular fw-semibold">{formatPriceINR(estimatedTotal)}</span>
                  </div>
                  <div className="w-price-total">
                    <span>Estimated total</span>
                    <span className="w-tabular">{formatPriceINR(estimatedTotal)}</span>
                  </div>
                </div>

                <div className="d-grid gap-2">
                  <button type="button" className="w-btn w-btn-coral w-btn-lg" onClick={handleBookNow}>
                    Book This Trip
                    <ArrowRight size={16} />
                  </button>
                  <button
                    type="button"
                    className="w-btn w-btn-outline"
                    onClick={() => {
                      setInquirySubmitted(false);
                      setInquiryOpen(true);
                    }}
                  >
                    <MessageSquare size={15} />
                    Ask a Question
                  </button>
                </div>

                <p
                  className="d-flex align-items-center justify-content-center gap-1 mt-3 mb-0 text-center"
                  style={{ fontSize: '0.78rem', color: 'var(--w-text-muted)' }}
                >
                  <ShieldCheck size={14} style={{ color: 'var(--w-teal-600)' }} />
                  Final details confirmed on the next step
                </p>
              </div>
            </aside>
          </div>

          {/* Related Trips */}
          {relatedTrips.length > 0 && (
            <section style={{ marginTop: '4.25rem' }}>
              <div className="w-section-head">
                <div>
                  <span className="w-eyebrow">Similar Journeys</span>
                  <h2 className="w-section-title">You might also like</h2>
                </div>
                <Link to="/trips" className="w-link-arrow">
                  View all
                  <ArrowRight size={15} />
                </Link>
              </div>

              <div className="w-trips-grid">
                {relatedTrips.map((item) => (
                  <TripCard
                    key={item.id}
                    trip={item}
                    saved={isSaved(item.id)}
                    onToggleSave={toggleSave}
                  />
                ))}
              </div>
            </section>
          )}
        </div>
      </section>

      {/* Mobile Sticky Bottom Booking Bar */}
      <div className="w-mobile-book-bar">
        <div>
          <span className="w-trip-price-label">Per person</span>
          <span className="w-trip-price-val w-tabular">{formatPriceINR(trip.price)}</span>
        </div>
        <button type="button" className="w-btn w-btn-coral" onClick={handleBookNow}>
          Book Now
          <ArrowRight size={15} />
        </button>
      </div>

      {/* Inquiry Modal */}
      <Modal show={inquiryOpen} onHide={() => setInquiryOpen(false)} centered>
        <Modal.Header closeButton className="border-bottom" style={{ borderColor: 'var(--w-border)' }}>
          <Modal.Title className="h5 fw-bold mb-0" style={{ color: 'var(--w-ocean-900)' }}>
            Question about {trip.destination}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {inquirySubmitted ? (
            <div className="text-center py-3">
              <CheckCircle2 size={42} style={{ color: 'var(--w-teal-600)' }} className="mb-2" />
              <h3 className="h5 fw-bold mb-2">Note saved for this trip</h3>
              <p style={{ fontSize: '0.9rem' }} className="mb-3">
                You can attach this request directly inside the <strong>Special Requests</strong>{' '}
                field when confirming your booking.
              </p>
              <div className="d-flex justify-content-center gap-2">
                <button
                  type="button"
                  className="w-btn w-btn-coral"
                  onClick={() => {
                    setInquiryOpen(false);
                    navigate(`/booking/${trip.id}`, {
                      state: { members: previewGuests, description: inquiryText },
                    });
                  }}
                >
                  Continue to Booking
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleInquirySubmit} className="d-flex flex-column gap-3">
              <p className="mb-0" style={{ fontSize: '0.88rem' }}>
                Draft a question or custom preference for <strong>{trip.name}</strong> and carry it
                straight into your booking form.
              </p>
              <div className="w-field">
                <label htmlFor="inquiry-note" className="w-label">
                  Your question or note
                </label>
                <textarea
                  id="inquiry-note"
                  className="w-textarea"
                  placeholder="e.g. Vegetarian meals, airport pickup timing, or room preferences..."
                  required
                  value={inquiryText}
                  onChange={(e) => setInquiryText(e.target.value)}
                />
              </div>
              <button type="submit" className="w-btn w-btn-ocean w-100">
                Save Note &amp; Continue
              </button>
            </form>
          )}
        </Modal.Body>
      </Modal>

      {toast && (
        <div className="w-toast" role="status" aria-live="polite">
          <CheckCircle2 size={16} style={{ color: 'var(--w-coral-400)' }} />
          {toast}
        </div>
      )}
    </>
  );
};

export default TripDetails;
