import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  Compass,
  Headphones,
  MapPin,
  Minus,
  Plus,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
} from 'lucide-react';
import { trips } from '../../data/Trips';
import { formatPriceINR, getTodayInputDate } from '../../utils/format';
import { useWishlist } from '../../hooks/useWishlist';
import TripCard from '../ui/TripCard';
import Reveal from '../ui/Reveal';

const heroSlides = [
  trips.find((t) => t.id === 7) || trips[0],  // Santorini
  trips.find((t) => t.id === 4) || trips[1],  // Swiss Alps
  trips.find((t) => t.id === 16) || trips[2], // Amalfi Coast
];

const featuredIds = [7, 1, 5, 4, 2]; // Santorini, Paris, Tokyo, Swiss Alps, Bali
const featuredTrips = featuredIds
  .map((id) => trips.find((t) => t.id === id))
  .filter(Boolean);

const popularTrips = [...trips].sort((a, b) => b.rating - a.rating).slice(0, 6);

const valueTrips = [...trips].sort((a, b) => a.price - b.price).slice(0, 4);

const benefits = [
  {
    icon: Compass,
    title: 'Handpicked Itineraries',
    text: 'Every journey balances iconic landmarks with unhurried local discovery and clear day-by-day plans.',
  },
  {
    icon: ShieldCheck,
    title: 'Transparent Pricing',
    text: 'See exact per-person rates, inclusions, and exclusions upfront with instant live trip totals.',
  },
  {
    icon: Sparkles,
    title: 'Verified Accommodations',
    text: 'Stay in curated hotels, resorts, and alpine lodges selected for comfort, location, and character.',
  },
  {
    icon: Headphones,
    title: 'Seamless Booking Flow',
    text: 'Reserve securely with Firebase-backed account protection and track all your trips in one place.',
  },
];

const stories = [
  {
    quote:
      'Having the complete day-by-day itinerary, clear inclusions, and instant price calculation before booking made planning our Swiss Alps week effortless.',
    name: 'Aarav Mehta',
    trip: 'Swiss Alps Adventure',
    initials: 'AM',
  },
  {
    quote:
      'Santorini looked straight out of a magazine. Everything from the island tour rhythm to best-time recommendations matched our expectations.',
    name: 'Priya Sharma',
    trip: 'Santorini Island Retreat',
    initials: 'PS',
  },
  {
    quote:
      'Transparent pricing with zero guesswork. Our Bali escape was smooth from browsing destinations to checking our confirmed booking dashboard.',
    name: 'Rohan Kapoor',
    trip: 'Tropical Bali Escape',
    initials: 'RK',
  },
];

function Home() {
  const navigate = useNavigate();
  const { isSaved, toggleSave } = useWishlist();

  const [activeSlide, setActiveSlide] = useState(0);
  const [query, setQuery] = useState('');
  const [date, setDate] = useState('');
  const [guests, setGuests] = useState(2);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  const experienceCards = useMemo(() => {
    const categories = [
      {
        key: 'Easy',
        title: 'Relaxed Getaways',
        subtitle: 'Coastal retreats, cultural capitals, and effortless comfort.',
        image: trips.find((t) => t.id === 2)?.image || trips[0].image,
      },
      {
        key: 'Moderate',
        title: 'Active Adventures',
        subtitle: 'Alpine trains, desert camps, safaris, and Arctic skies.',
        image: trips.find((t) => t.id === 11)?.image || trips[0].image,
      },
      {
        key: 'Challenging',
        title: 'Signature Expeditions',
        subtitle: 'High-altitude treks and bucket-list ancient wonders.',
        image: trips.find((t) => t.id === 10)?.image || trips[0].image,
      },
    ];
    return categories.map((cat) => ({
      ...cat,
      count: trips.filter((t) => t.difficulty === cat.key).length,
    }));
  }, []);

  const currentHero = heroSlides[activeSlide];
  const minPrice = Math.min(...trips.map((t) => t.price));

  const handleSearch = (event) => {
    event.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set('q', query.trim());
    if (date) params.set('date', date);
    if (guests) params.set('guests', String(guests));
    const qs = params.toString();
    navigate(qs ? `/trips?${qs}` : '/trips');
  };

  return (
    <>
      {/* 1. Full-Bleed Photographic Hero */}
      <section className="w-hero" aria-label="Featured destinations hero">
        <div className="w-hero-slides" aria-hidden="true">
          {heroSlides.map((slide, idx) => (
            <div
              key={slide.id}
              className={`w-hero-slide ${idx === activeSlide ? 'is-active' : ''}`}
            >
              <img
                src={slide.image}
                alt=""
                loading={idx === 0 ? 'eager' : 'lazy'}
                decoding={idx === 0 ? 'sync' : 'async'}
              />
            </div>
          ))}
          <div className="w-hero-scrim" />
        </div>

        <div className="w-container w-hero-content">
          <div className="w-hero-kicker">
            <Compass size={14} />
            <span>{trips.length} Curated International Journeys</span>
          </div>

          <h1 className="w-hero-title">
            Travel the world with <em>clarity</em> and confidence
          </h1>

          <p className="w-hero-subtitle">
            Discover thoughtfully crafted trips across Europe, Asia, Africa, and the Americas — with
            transparent INR pricing, clear itineraries, and effortless booking.
          </p>

          <div className="d-flex flex-wrap gap-3">
            <Link to="/trips" className="w-btn w-btn-coral w-btn-lg">
              Explore Destinations
              <ArrowRight size={17} />
            </Link>
            <Link to={`/trips/${currentHero.id}`} className="w-btn w-btn-glass w-btn-lg">
              View {currentHero.destination.split(',')[0]}
            </Link>
          </div>

          <div className="w-hero-meta-row">
            <div className="w-hero-dots" role="tablist" aria-label="Hero slides">
              {heroSlides.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeSlide}
                  aria-label={`Show ${slide.destination}`}
                  className={`w-hero-dot ${idx === activeSlide ? 'is-active' : ''}`}
                  onClick={() => setActiveSlide(idx)}
                />
              ))}
            </div>

            <Link to={`/trips/${currentHero.id}`} className="w-hero-caption">
              <MapPin size={14} style={{ color: 'var(--w-coral-400)' }} />
              <span>{currentHero.destination}</span>
              <span style={{ opacity: 0.6 }}>·</span>
              <span className="w-tabular">{formatPriceINR(currentHero.price)}</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Floating Trip Search Console */}
      <div className="w-container w-search-dock">
        <form className="w-search-bar" onSubmit={handleSearch} role="search">
          <div className="w-search-cell">
            <span className="w-search-cell-icon">
              <MapPin size={19} />
            </span>
            <div className="w-search-cell-body">
              <label htmlFor="hero-destination" className="w-search-label">
                Destination
              </label>
              <input
                id="hero-destination"
                type="text"
                list="wanderly-destinations"
                className="w-search-input"
                placeholder="Paris, Bali, Tokyo, Swiss Alps..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <datalist id="wanderly-destinations">
                {trips.map((t) => (
                  <option key={t.id} value={t.destination} />
                ))}
              </datalist>
            </div>
          </div>

          <div className="w-search-cell">
            <span className="w-search-cell-icon">
              <Calendar size={19} />
            </span>
            <div className="w-search-cell-body">
              <label htmlFor="hero-date" className="w-search-label">
                Preferred Date
              </label>
              <input
                id="hero-date"
                type="date"
                className="w-search-input"
                min={getTodayInputDate()}
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>
          </div>

          <div className="w-search-cell">
            <span className="w-search-cell-icon">
              <Users size={19} />
            </span>
            <div className="w-search-cell-body">
              <span className="w-search-label">Travelers</span>
              <div className="d-flex align-items-center justify-content-between gap-2">
                <span className="w-search-input w-tabular" style={{ width: 'auto' }}>
                  {guests} {guests === 1 ? 'Guest' : 'Guests'}
                </span>
                <div className="d-flex align-items-center gap-1">
                  <button
                    type="button"
                    className="w-stepper-btn"
                    style={{ width: '28px', height: '28px' }}
                    onClick={() => setGuests((g) => Math.max(1, g - 1))}
                    aria-label="Decrease guests"
                    disabled={guests <= 1}
                  >
                    <Minus size={13} />
                  </button>
                  <button
                    type="button"
                    className="w-stepper-btn"
                    style={{ width: '28px', height: '28px' }}
                    onClick={() => setGuests((g) => Math.min(20, g + 1))}
                    aria-label="Increase guests"
                  >
                    <Plus size={13} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <button type="submit" className="w-btn w-btn-coral w-btn-lg">
            <Search size={17} />
            Search Trips
          </button>
        </form>
      </div>

      {/* 3. Featured Destinations Asymmetric Bento Grid */}
      <section className="w-section">
        <div className="w-container">
          <Reveal>
            <div className="w-section-head">
              <div>
                <span className="w-eyebrow">Featured Destinations</span>
                <h2 className="w-section-title">Iconic places, thoughtfully curated</h2>
                <p className="w-section-sub">
                  Explore our most sought-after escapes across oceans, peaks, and historic cities.
                </p>
              </div>
              <Link to="/trips" className="w-link-arrow">
                View all {trips.length} trips
                <ArrowRight size={15} />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="w-bento">
              {featuredTrips.map((trip) => (
                <Link key={trip.id} to={`/trips/${trip.id}`} className="w-bento-tile">
                  <img src={trip.image} alt={`${trip.name} in ${trip.destination}`} loading="lazy" />
                  <div className="w-bento-overlay">
                    <div className="w-bento-top">
                      <span className="w-badge w-badge-glass">{trip.duration}</span>
                      <span className="w-badge w-badge-glass w-tabular">
                        <Star size={12} fill="#D97706" color="#D97706" />
                        {trip.rating.toFixed(1)}
                      </span>
                    </div>
                    <span className="w-bento-place">
                      <MapPin size={13} />
                      {trip.destination}
                    </span>
                    <h3 className="w-bento-title">{trip.name}</h3>
                    <span className="w-bento-price w-tabular">
                      From {formatPriceINR(trip.price)} / person
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. Popular Top-Rated Trips */}
      <section className="w-section w-section-white">
        <div className="w-container">
          <Reveal>
            <div className="w-section-head">
              <div>
                <span className="w-eyebrow">Top Rated</span>
                <h2 className="w-section-title">Popular trips travelers love</h2>
                <p className="w-section-sub">
                  Our highest-rated international itineraries, ready to reserve in minutes.
                </p>
              </div>
              <Link to="/trips?sort=rating" className="w-link-arrow">
                Browse top rated
                <ArrowRight size={15} />
              </Link>
            </div>
          </Reveal>

          <div className="w-trips-grid">
            {popularTrips.map((trip, idx) => (
              <Reveal key={trip.id} delay={(idx % 3) * 70}>
                <TripCard trip={trip} saved={isSaved(trip.id)} onToggleSave={toggleSave} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Trending Travel Experiences by Pace */}
      <section className="w-section">
        <div className="w-container">
          <Reveal>
            <div className="w-section-head">
              <div>
                <span className="w-eyebrow">Trending Experiences</span>
                <h2 className="w-section-title">Travel at your own rhythm</h2>
                <p className="w-section-sub">
                  Filter journeys by activity level — from laid-back beaches to mountain trails.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="w-exp-grid">
            {experienceCards.map((cat, idx) => (
              <Reveal key={cat.key} delay={idx * 80}>
                <Link to={`/trips?difficulty=${encodeURIComponent(cat.key)}`} className="w-exp-card">
                  <img src={cat.image} alt={cat.title} loading="lazy" />
                  <div className="w-exp-content">
                    <span className="w-badge w-badge-glass mb-2">
                      {cat.count} {cat.count === 1 ? 'Trip' : 'Trips'}
                    </span>
                    <h3 style={{ color: '#FFFFFF', fontSize: '1.4rem', margin: '0 0 0.4rem' }}>
                      {cat.title}
                    </h3>
                    <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '0.9rem', margin: '0 0 0.9rem' }}>
                      {cat.subtitle}
                    </p>
                    <span
                      className="d-inline-flex align-items-center gap-1 fw-semibold"
                      style={{ color: 'var(--w-sand-200)', fontSize: '0.88rem' }}
                    >
                      Explore {cat.key} trips
                      <ArrowRight size={15} />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Why Choose Wanderly */}
      <section className="w-section w-section-sand">
        <div className="w-container">
          <Reveal>
            <div className="text-center mx-auto mb-5" style={{ maxWidth: '600px' }}>
              <span className="w-eyebrow justify-content-center">Why Wanderly</span>
              <h2 className="w-section-title">Designed around calm, confident travel</h2>
              <p className="w-section-sub mx-auto">
                No hidden fees, no cluttered menus — just curated international trips and clear
                planning tools from discovery to departure.
              </p>
            </div>
          </Reveal>

          <div className="w-feature-grid">
            {benefits.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 65}>
                  <div className="w-feature-card">
                    <div className="w-feature-icon">
                      <Icon size={22} />
                    </div>
                    <h3 style={{ fontSize: '1.08rem', marginBottom: '0.5rem', color: 'var(--w-ocean-900)' }}>
                      {item.title}
                    </h3>
                    <p style={{ fontSize: '0.9rem', margin: 0 }}>{item.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Best-Value International Escapes Spotlight */}
      <section className="w-section">
        <div className="w-container">
          <Reveal>
            <div className="w-spotlight">
              <div className="w-spotlight-media">
                <img
                  src={trips.find((t) => t.id === 12)?.image || trips[0].image}
                  alt="Scenic coastal destination spotlight"
                  loading="lazy"
                />
              </div>
              <div className="w-spotlight-body">
                <span className="w-eyebrow" style={{ color: 'var(--w-sand-200)' }}>
                  Smart Value Picks
                </span>
                <h2
                  style={{
                    color: '#FFFFFF',
                    fontSize: 'var(--w-text-h2)',
                    margin: '0 0 0.75rem',
                  }}
                >
                  Unforgettable escapes starting at {formatPriceINR(minPrice)}
                </h2>
                <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.96rem', margin: 0 }}>
                  Compare our lowest-priced curated international packages — every stay includes
                  guided highlights and clear day-by-day planning.
                </p>

                <div className="w-spotlight-list">
                  {valueTrips.map((trip) => (
                    <Link key={trip.id} to={`/trips/${trip.id}`} className="w-spotlight-mini">
                      <div style={{ minWidth: 0 }}>
                        <div
                          style={{
                            fontSize: '0.86rem',
                            fontWeight: 700,
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                          }}
                        >
                          {trip.destination.split(',')[0]}
                        </div>
                        <div style={{ fontSize: '0.75rem', opacity: 0.72 }}>{trip.duration}</div>
                      </div>
                      <span className="w-tabular fw-bold" style={{ fontSize: '0.86rem', color: 'var(--w-sand-200)' }}>
                        {formatPriceINR(trip.price)}
                      </span>
                    </Link>
                  ))}
                </div>

                <div>
                  <Link to="/trips?sort=price-asc" className="w-btn w-btn-coral">
                    Explore Value Trips
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 8. Traveler Stories — Liquid Glass Infinite Horizontal Marquee Slider */}
      <section className="w-section w-marquee-section">
        <img
          src={trips.find((t) => t.id === 7)?.image || trips[0].image}
          alt=""
          aria-hidden="true"
          className="w-marquee-bg-img"
          loading="lazy"
        />
        <div className="w-marquee-bg-scrim" aria-hidden="true" />

        <div className="w-container position-relative" style={{ zIndex: 2 }}>
          <Reveal>
            <div className="w-section-head">
              <div>
                <span className="w-eyebrow" style={{ color: '#F7D9C4' }}>
                  Traveler Reflections
                </span>
                <h2 className="w-section-title" style={{ color: '#FFFFFF' }}>
                  Stories from the Wanderly community
                </h2>
                <p className="w-section-sub" style={{ color: 'rgba(255, 255, 255, 0.82)' }}>
                  Illustrative notes highlighting the clarity and pacing our travelers appreciate.
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <div
          className="w-marquee position-relative"
          style={{ zIndex: 2 }}
          role="region"
          aria-label="Traveler testimonials carousel"
        >
          <div className="w-marquee-track">
            {[0, 1].map((copyIndex) => (
              <div
                key={copyIndex}
                className="w-marquee-group"
                aria-hidden={copyIndex === 1 ? true : undefined}
              >
                {[0, 1].map((repeatIndex) =>
                  stories.map((item) => (
                    <article
                      key={`${copyIndex}-${repeatIndex}-${item.name}`}
                      className="w-quote-card w-marquee-card"
                    >
                      <div className="d-flex gap-1" aria-hidden="true">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star key={star} size={15} fill="#D97706" color="#D97706" />
                        ))}
                      </div>
                      <p className="w-quote-text">&ldquo;{item.quote}&rdquo;</p>
                      <div className="w-quote-author">
                        <span className="w-avatar">{item.initials}</span>
                        <div>
                          <div
                            className="fw-bold"
                            style={{ fontSize: '0.92rem', color: '#FFFFFF' }}
                          >
                            {item.name}
                          </div>
                          <div style={{ fontSize: '0.78rem', color: 'rgba(255, 255, 255, 0.72)' }}>
                            {item.trip}
                          </div>
                        </div>
                      </div>
                    </article>
                  )),
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Final Call-to-Action Banner */}
      <section className="w-section">
        <div className="w-container">
          <Reveal>
            <div className="w-cta-banner">
              <img
                src={trips.find((t) => t.id === 13)?.image || trips[0].image}
                alt="Dramatic Iceland landscapes"
                loading="lazy"
              />
              <div className="w-cta-banner-content">
                <span className="w-eyebrow" style={{ color: 'var(--w-sand-200)' }}>
                  Start Planning
                </span>
                <h2
                  style={{
                    color: '#FFFFFF',
                    fontSize: 'clamp(1.85rem, 3.4vw, 2.75rem)',
                    marginBottom: '0.85rem',
                  }}
                >
                  Ready to turn your shortlist into boarding passes?
                </h2>
                <p style={{ color: 'rgba(255,255,255,0.84)', fontSize: '1rem', marginBottom: '1.75rem' }}>
                  Compare all {trips.length} destinations, save your favorites, and reserve with
                  instant pricing in just a few steps.
                </p>
                <div className="d-flex flex-wrap gap-3">
                  <Link to="/trips" className="w-btn w-btn-coral w-btn-lg">
                    Browse All Destinations
                    <ArrowRight size={17} />
                  </Link>
                  <Link to="/auth?mode=signup" className="w-btn w-btn-glass w-btn-lg">
                    Create Free Account
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

export default Home;
