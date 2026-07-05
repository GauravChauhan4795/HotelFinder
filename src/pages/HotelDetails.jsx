import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getHotelById } from "../api/hotelsApi.js";
import Loader from "../components/Loader.jsx";
import Lightbox from "../components/Lightbox.jsx";

export default function HotelDetails() {
    const { id } = useParams();
    const [hotel, setHotel] = useState(null);
    const [status, setStatus] = useState("loading");
    const [activeIndex, setActiveIndex] = useState(null);

    useEffect(() => {
        setStatus("loading");
        getHotelById(id)
            .then((data) => {
                setHotel(data.data ?? data);
                setStatus("success");
            })
            .catch(() => setStatus("not-found"));
    }, [id]);

    if (status === "loading") return <Loader />;
    if (status === "not-found")
        return (
            <div className="details-not-found">
                <p className="error-title">Hotel not found</p>
                <Link to="/" className="back-link">Back to results</Link>
            </div>
        );

    const allPhotos = [hotel.thumbnail, ...(hotel.photos ?? [])].filter(Boolean);

    return (
        <main className="details-page">
            <Link to="/" className="back-link">
                ← Back to results
            </Link>

            <h1 className="details-title">{hotel.name}</h1>
            <p className="details-meta">
                {hotel.location} · ★ {hotel.rating}
            </p>

            <img
                src={hotel.thumbnail}
                alt={hotel.name}
                className="details-image"
                onClick={() => setActiveIndex(0)}
            />

            <p className="details-price">
                ₹{Number(hotel.price).toLocaleString("en-IN")}
                <span className="details-price-unit"> / night</span>
            </p>

            <p className="details-description">{hotel.description}</p>

            {hotel.photos?.length > 0 && (
                <div className="details-photos">
                    {hotel.photos.map((url, i) => (
                        <img
                            key={i}
                            src={url}
                            alt={`${hotel.name} photo ${i + 1}`}
                            className="details-photo"
                            onClick={() => setActiveIndex(i + 1)}
                        />
                    ))}
                </div>
            )}

            <Lightbox
                photos={allPhotos}
                activeIndex={activeIndex}
                onClose={() => setActiveIndex(null)}
                onNavigate={setActiveIndex}
            />
        </main>
    );
}