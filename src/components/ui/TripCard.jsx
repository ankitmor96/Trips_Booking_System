import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Heart, MapPin, Star } from 'lucide-react';
import { formatPriceINR, getDifficultyMeta } from '../../utils/format';

const TripCard = ({ trip, saved = false, onToggleSave }) => {
  const difficulty = getDifficultyMeta(trip.difficulty);

  return (
    <article className="w-trip-card w-trip-card-lg">
      <Link
        to={`/trips/${trip.id}`}
        className="w-trip-card-photo-link"
        aria-label={`View details for ${trip.name}`}
      >
        <img
          src={trip.image}
          alt={`${trip.name} in ${trip.destination}`}
          className="w-trip-card-bg"
          loading="lazy"
        />
      </Link>

      <div className="w-trip-card-top">
        <span className={`w-badge w-badge-glass ${difficulty.badgeClass}`}>{difficulty.label}</span>
        {onToggleSave && (
          <button
            type="button"
            className={`w-heart-btn ${saved ? 'is-saved' : ''}`}
            onClick={() => onToggleSave(trip.id)}
            aria-label={saved ? `Remove ${trip.name} from saved` : `Save ${trip.name}`}
            aria-pressed={saved}
          >
            <Heart size={16} fill={saved ? 'currentColor' : 'none'} />
          </button>
        )}
      </div>

      {/* Floating Frosted Liquid Glass Info Slab over Photography */}
      <div className="w-trip-card-glass-body">
        <div className="w-trip-card-meta">
          <span className="w-trip-card-loc">
            <MapPin size={13} style={{ flexShrink: 0, color: '#FF9B7E' }} />
            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{trip.destination}</span>
          </span>
          {typeof trip.rating === 'number' && (
            <span className="w-rating-pill w-tabular">
              <Star size={12} fill="#FBBF24" color="#FBBF24" />
              {trip.rating.toFixed(1)}
            </span>
          )}
        </div>

        <h3 className="w-trip-card-title">
          <Link to={`/trips/${trip.id}`}>{trip.name}</Link>
        </h3>

        <div className="w-trip-card-duration">
          <Clock size={13} />
          <span>{trip.duration}</span>
        </div>

        <div className="w-trip-card-footer">
          <div>
            <span className="w-trip-price-label">From</span>
            <span className="w-trip-price-val w-tabular">{formatPriceINR(trip.price)}</span>
          </div>
          <Link to={`/trips/${trip.id}`} className="w-btn w-btn-coral w-btn-sm">
            Details
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </article>
  );
};

export default TripCard;
