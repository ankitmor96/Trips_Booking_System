import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Offcanvas from 'react-bootstrap/Offcanvas';
import {
  Compass,
  Heart,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { trips } from '../../data/Trips';
import { formatPriceINR } from '../../utils/format';
import { useWishlist } from '../../hooks/useWishlist';
import TripCard from '../ui/TripCard';

const priceBounds = {
  min: Math.floor(Math.min(...trips.map((t) => t.price)) / 5000) * 5000,
  max: Math.ceil(Math.max(...trips.map((t) => t.price)) / 5000) * 5000,
};

const countries = [
  'All',
  ...Array.from(
    new Set(trips.map((t) => t.destination.split(',').pop().trim())),
  ).sort(),
];

const difficulties = ['All', 'Easy', 'Moderate', 'Challenging'];

const FilterPanel = ({
  searchQuery,
  setSearchQuery,
  country,
  setCountry,
  difficulty,
  setDifficulty,
  maxPrice,
  setMaxPrice,
  savedOnly,
  setSavedOnly,
  savedCount,
  onReset,
  hasActiveFilters,
}) => (
  <div>
    <div className="d-flex align-items-center justify-content-between mb-3">
      <h2 className="h6 fw-bold mb-0" style={{ color: 'var(--w-ocean-900)' }}>
        Filter Journeys
      </h2>
      {hasActiveFilters && (
        <button
          type="button"
          className="btn btn-link btn-sm p-0 text-decoration-none fw-semibold d-inline-flex align-items-center gap-1"
          style={{ color: 'var(--w-coral-600)' }}
          onClick={onReset}
        >
          <RotateCcw size={13} />
          Reset
        </button>
      )}
    </div>

    <div className="w-filter-group">
      <p className="w-filter-title">Search</p>
      <div className="w-input-icon-wrap">
        <span className="w-input-icon">
          <Search size={16} />
        </span>
        <input
          type="text"
          className="w-input w-input-with-icon"
          placeholder="City, country, or trip..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          aria-label="Search destinations"
        />
      </div>
    </div>

    <div className="w-filter-group">
      <p className="w-filter-title">Travel Pace / Category</p>
      <div className="d-flex flex-wrap gap-2">
        {difficulties.map((level) => (
          <button
            key={level}
            type="button"
            className={`w-chip ${difficulty === level ? 'is-active' : ''}`}
            onClick={() => setDifficulty(level)}
          >
            {level}
          </button>
        ))}
      </div>
    </div>

    <div className="w-filter-group">
      <div className="d-flex align-items-center justify-content-between mb-2">
        <p className="w-filter-title mb-0">Max Price / Person</p>
        <span className="w-tabular fw-bold" style={{ fontSize: '0.84rem', color: 'var(--w-ocean-900)' }}>
          {formatPriceINR(maxPrice)}
        </span>
      </div>
      <input
        type="range"
        className="w-range"
        min={priceBounds.min}
        max={priceBounds.max}
        step={5000}
        value={maxPrice}
        onChange={(e) => setMaxPrice(Number(e.target.value))}
        aria-label="Maximum price per person"
      />
      <div
        className="d-flex justify-content-between w-tabular mt-1"
        style={{ fontSize: '0.75rem', color: 'var(--w-text-muted)' }}
      >
        <span>{formatPriceINR(priceBounds.min)}</span>
        <span>{formatPriceINR(priceBounds.max)}</span>
      </div>
    </div>

    <div className="w-filter-group">
      <label htmlFor="filter-country" className="w-filter-title d-block">
        Destination Country
      </label>
      <select
        id="filter-country"
        className="w-select"
        value={country}
        onChange={(e) => setCountry(e.target.value)}
      >
        {countries.map((item) => (
          <option key={item} value={item}>
            {item === 'All' ? 'All countries' : item}
          </option>
        ))}
      </select>
    </div>

    <div className="w-filter-group">
      <button
        type="button"
        className={`w-chip w-100 justify-content-between ${savedOnly ? 'is-active' : ''}`}
        onClick={() => setSavedOnly((prev) => !prev)}
      >
        <span className="d-inline-flex align-items-center gap-2">
          <Heart size={15} fill={savedOnly ? 'currentColor' : 'none'} />
          Saved Trips Only
        </span>
        <span className="w-tabular">{savedCount}</span>
      </button>
    </div>
  </div>
);

const Trips = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { isSaved, toggleSave, savedIds, savedCount } = useWishlist();

  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [country, setCountry] = useState('All');
  const [difficulty, setDifficulty] = useState(searchParams.get('difficulty') || 'All');
  const [maxPrice, setMaxPrice] = useState(priceBounds.max);
  const [savedOnly, setSavedOnly] = useState(searchParams.get('saved') === '1');
  const [sortBy, setSortBy] = useState(searchParams.get('sort') || 'recommended');
  const [drawerOpen, setDrawerOpen] = useState(false);

  const preferredDate = searchParams.get('date') || '';
  const preferredGuests = searchParams.get('guests') || '';

  const filteredTrips = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = trips.filter((trip) => {
      if (q) {
        const hay = `${trip.name} ${trip.destination} ${trip.overview}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (country !== 'All') {
        const tripCountry = trip.destination.split(',').pop().trim();
        if (tripCountry !== country) return false;
      }
      if (difficulty !== 'All' && trip.difficulty !== difficulty) return false;
      if (trip.price > maxPrice) return false;
      if (savedOnly && !savedIds.includes(trip.id)) return false;
      return true;
    });

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    if (sortBy === 'rating') return [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [searchQuery, country, difficulty, maxPrice, savedOnly, savedIds, sortBy]);

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    country !== 'All' ||
    difficulty !== 'All' ||
    maxPrice < priceBounds.max ||
    savedOnly;

  const handleReset = () => {
    setSearchQuery('');
    setCountry('All');
    setDifficulty('All');
    setMaxPrice(priceBounds.max);
    setSavedOnly(false);
    setSortBy('recommended');
    setSearchParams({});
  };

  return (
    <>
      {/* Editorial Header Banner */}
      <section className="w-page-banner">
        <img
          src={trips.find((t) => t.id === 16)?.image || trips[0].image}
          alt=""
          aria-hidden="true"
        />
        <div className="w-container w-page-banner-inner">
          <span className="w-eyebrow" style={{ color: 'var(--w-sand-200)' }}>
            Explore the World
          </span>
          <h1
            style={{
              color: '#FFFFFF',
              fontSize: 'var(--w-text-h1)',
              fontWeight: 800,
              marginBottom: '0.55rem',
            }}
          >
            {savedOnly ? 'Your Saved Journeys' : 'Curated International Destinations'}
          </h1>
          <p
            style={{
              color: 'rgba(255,255,255,0.82)',
              fontSize: '1.02rem',
              maxWidth: '580px',
              margin: 0,
            }}
          >
            Browse {trips.length} handcrafted trips with upfront pricing, clear itineraries, and
            flexible filters.
            {(preferredDate || preferredGuests) && (
              <span>
                {' '}
                Showing ideas
                {preferredGuests ? ` for ${preferredGuests} guest${Number(preferredGuests) === 1 ? '' : 's'}` : ''}
                {preferredDate ? ` around ${preferredDate}` : ''}.
              </span>
            )}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="w-section" style={{ paddingTop: '2.5rem' }}>
        <div className="w-container">
          <div className="w-trips-layout">
            {/* Desktop Sticky Filter Sidebar */}
            <aside className="w-filter-sidebar" aria-label="Trip filters">
              <FilterPanel
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                country={country}
                setCountry={setCountry}
                difficulty={difficulty}
                setDifficulty={setDifficulty}
                maxPrice={maxPrice}
                setMaxPrice={setMaxPrice}
                savedOnly={savedOnly}
                setSavedOnly={setSavedOnly}
                savedCount={savedCount}
                onReset={handleReset}
                hasActiveFilters={hasActiveFilters}
              />
            </aside>

            {/* Results Area */}
            <div>
              <div className="w-results-bar">
                <div className="d-flex align-items-center gap-3 flex-wrap">
                  <button
                    type="button"
                    className="w-btn w-btn-outline w-btn-sm d-lg-none"
                    onClick={() => setDrawerOpen(true)}
                  >
                    <SlidersHorizontal size={15} />
                    Filters
                  </button>
                  <p className="mb-0 fw-semibold" style={{ color: 'var(--w-ocean-900)', fontSize: '0.94rem' }}>
                    <span className="w-tabular">{filteredTrips.length}</span>{' '}
                    {filteredTrips.length === 1 ? 'trip' : 'trips'} available
                  </p>
                </div>

                <div className="d-flex align-items-center gap-2">
                  <label
                    htmlFor="sort-trips"
                    className="fw-semibold mb-0"
                    style={{ fontSize: '0.84rem', color: 'var(--w-text-muted)', whiteSpace: 'nowrap' }}
                  >
                    Sort by
                  </label>
                  <select
                    id="sort-trips"
                    className="w-select"
                    style={{ minHeight: '40px', paddingBlock: '0.45rem', width: 'auto', minWidth: '175px' }}
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                  >
                    <option value="recommended">Recommended</option>
                    <option value="rating">Top Rated</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                  </select>
                </div>
              </div>

              {/* Active Filter Chips */}
              {hasActiveFilters && (
                <div className="d-flex flex-wrap align-items-center gap-2 mb-4">
                  {searchQuery.trim() && (
                    <button
                      type="button"
                      className="w-chip is-active"
                      onClick={() => setSearchQuery('')}
                    >
                      &ldquo;{searchQuery.trim()}&rdquo;
                      <X size={13} />
                    </button>
                  )}
                  {difficulty !== 'All' && (
                    <button
                      type="button"
                      className="w-chip is-active"
                      onClick={() => setDifficulty('All')}
                    >
                      {difficulty}
                      <X size={13} />
                    </button>
                  )}
                  {country !== 'All' && (
                    <button
                      type="button"
                      className="w-chip is-active"
                      onClick={() => setCountry('All')}
                    >
                      {country}
                      <X size={13} />
                    </button>
                  )}
                  {maxPrice < priceBounds.max && (
                    <button
                      type="button"
                      className="w-chip is-active"
                      onClick={() => setMaxPrice(priceBounds.max)}
                    >
                      Up to {formatPriceINR(maxPrice)}
                      <X size={13} />
                    </button>
                  )}
                  {savedOnly && (
                    <button
                      type="button"
                      className="w-chip is-active"
                      onClick={() => setSavedOnly(false)}
                    >
                      Saved only
                      <X size={13} />
                    </button>
                  )}
                </div>
              )}

              {filteredTrips.length === 0 ? (
                <div className="w-panel text-center py-5">
                  <div
                    className="mx-auto mb-3 d-inline-flex align-items-center justify-content-center"
                    style={{
                      width: '60px',
                      height: '60px',
                      borderRadius: '16px',
                      backgroundColor: 'var(--w-ocean-50)',
                      color: 'var(--w-ocean-900)',
                    }}
                  >
                    <Compass size={28} />
                  </div>
                  <h2 className="h5 fw-bold mb-2">No trips match your current filters</h2>
                  <p className="mb-4 mx-auto" style={{ maxWidth: '420px', fontSize: '0.94rem' }}>
                    {savedOnly
                      ? 'You have not saved any destinations yet. Tap the heart icon on any trip to build your shortlist.'
                      : 'Try widening your price range, clearing the search term, or switching to another travel pace.'}
                  </p>
                  <button type="button" className="w-btn w-btn-ocean" onClick={handleReset}>
                    <RotateCcw size={15} />
                    Reset All Filters
                  </button>
                </div>
              ) : (
                <div className="w-trips-grid">
                  {filteredTrips.map((trip) => (
                    <TripCard
                      key={trip.id}
                      trip={trip}
                      saved={isSaved(trip.id)}
                      onToggleSave={toggleSave}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Filter Drawer */}
      <Offcanvas
        show={drawerOpen}
        onHide={() => setDrawerOpen(false)}
        placement="start"
        style={{ backgroundColor: 'var(--w-bg)', maxWidth: '330px' }}
      >
        <Offcanvas.Header className="border-bottom" style={{ borderColor: 'var(--w-border)' }}>
          <Offcanvas.Title className="fw-bold" style={{ color: 'var(--w-ocean-900)' }}>
            Filters
          </Offcanvas.Title>
          <button
            type="button"
            className="w-btn w-btn-icon w-btn-ghost"
            onClick={() => setDrawerOpen(false)}
            aria-label="Close filters"
          >
            <X size={20} />
          </button>
        </Offcanvas.Header>
        <Offcanvas.Body>
          <FilterPanel
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            country={country}
            setCountry={setCountry}
            difficulty={difficulty}
            setDifficulty={setDifficulty}
            maxPrice={maxPrice}
            setMaxPrice={setMaxPrice}
            savedOnly={savedOnly}
            setSavedOnly={setSavedOnly}
            savedCount={savedCount}
            onReset={handleReset}
            hasActiveFilters={hasActiveFilters}
          />
          <button
            type="button"
            className="w-btn w-btn-coral w-100 mt-3"
            onClick={() => setDrawerOpen(false)}
          >
            Show {filteredTrips.length} {filteredTrips.length === 1 ? 'Trip' : 'Trips'}
          </button>
        </Offcanvas.Body>
      </Offcanvas>
    </>
  );
};

export default Trips;
