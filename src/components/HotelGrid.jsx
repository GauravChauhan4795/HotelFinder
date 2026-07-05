import HotelCard from "./HotelCard.jsx";

export default function HotelGrid({ hotels }) {
    if (hotels.length === 0) {
        return (
            <div className="hotel-grid-empty">
                <p className="hotel-grid-empty-title">No stays match that search</p>
                <p className="hotel-grid-empty-text">Try widening your price range or clearing a filter.</p>
            </div>
        );
    }

    return (
        <div className="hotel-grid">
            {hotels.map((hotel) => (
                <HotelCard key={hotel.id} hotel={hotel} />
            ))}
        </div>
    );
}
