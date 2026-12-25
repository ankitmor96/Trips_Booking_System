export const BookingCardSkeleton = () => (
  <div className="w-booking-card" aria-hidden="true">
    <div className="w-skeleton" style={{ minHeight: '210px', borderRadius: 0 }} />
    <div className="w-booking-body">
      <div className="w-skeleton" style={{ height: '18px', width: '110px' }} />
      <div className="w-skeleton" style={{ height: '26px', width: '58%' }} />
      <div className="w-skeleton" style={{ height: '68px', width: '100%' }} />
      <div className="w-skeleton" style={{ height: '38px', width: '150px' }} />
    </div>
  </div>
);

export const TripCardSkeleton = () => (
  <div className="w-trip-card" aria-hidden="true">
    <div className="w-skeleton" style={{ aspectRatio: '4 / 3', borderRadius: 0 }} />
    <div className="w-trip-card-body">
      <div className="w-skeleton mb-2" style={{ height: '14px', width: '48%' }} />
      <div className="w-skeleton mb-2" style={{ height: '22px', width: '78%' }} />
      <div className="w-skeleton mb-3" style={{ height: '36px', width: '100%' }} />
      <div className="w-skeleton mt-auto" style={{ height: '42px', width: '100%' }} />
    </div>
  </div>
);
