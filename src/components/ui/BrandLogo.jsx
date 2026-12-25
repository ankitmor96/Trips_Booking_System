import { Link } from 'react-router-dom';

const BrandLogo = ({ light = false, to = '/' }) => {
  return (
    <Link to={to} className={`w-brand ${light ? 'w-brand-light' : ''}`} aria-label="Wanderly home">
      <svg
        width="34"
        height="34"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect
          width="64"
          height="64"
          rx="16"
          fill={light ? 'rgba(255,255,255,0.14)' : '#0A2540'}
          stroke={light ? 'rgba(255,255,255,0.28)' : 'none'}
          strokeWidth="2"
        />
        <circle cx="32" cy="32" r="18" stroke="#E8DCC8" strokeOpacity="0.45" strokeWidth="2.2" />
        <path
          d="M41.5 22.5L35.4 35.4L22.5 41.5L28.6 28.6L41.5 22.5Z"
          fill="#E86A4A"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <circle cx="32" cy="32" r="2.6" fill="#0A2540" />
      </svg>
      <span>
        Wanderly<span className="w-brand-dot">.</span>
      </span>
    </Link>
  );
};

export default BrandLogo;
