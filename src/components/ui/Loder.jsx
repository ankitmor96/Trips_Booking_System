const Loader = ({ inline = false, label = 'Loading Wanderly...' }) => {
  if (inline) {
    return (
      <span className="w-loader-inline" role="status" aria-live="polite">
        <span className="w-loader-ring w-loader-ring-sm" aria-hidden="true" />
        <span>{label}</span>
      </span>
    );
  }

  return (
    <div className="w-loader-full" role="status" aria-live="polite">
      <div className="w-loader-ring" aria-hidden="true" />
      <p className="mb-0 fw-semibold" style={{ color: 'var(--w-ocean-900)', fontSize: '0.95rem' }}>
        {label}
      </p>
    </div>
  );
};

export default Loader;
