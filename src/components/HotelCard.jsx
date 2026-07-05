import { Link } from "react-router-dom";

export default function HotelCard({ hotel }) {
    return (
        <Link to={`/hotel/${hotel.id}`} className="hotel-card">
            <div className="hotel-card-image-wrap">
                <img
                    src={hotel.thumbnail}
                    alt={hotel.name}
                    loading="lazy"
                    className="hotel-card-image"
                />
                <span className="hotel-card-rating">★ {hotel.rating}</span>
            </div>

            <div className="hotel-card-divider" />

            <div className="hotel-card-body">
                <h3 className="hotel-card-name">{hotel.name}</h3>
                <p className="hotel-card-location">{hotel.location}</p>
                <p className="hotel-card-price">
                    ₹{Number(hotel.price).toLocaleString("en-IN")}
                    <span className="hotel-card-price-unit"> / night</span>
                </p>
            </div>
        </Link>
    );
}
