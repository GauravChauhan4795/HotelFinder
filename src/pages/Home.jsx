import { useEffect, useState } from "react";
import { getHotels } from "../api/hotelsApi.js";
import HotelGrid from "../components/HotelGrid.jsx";
import SearchBar from "../components/SearchBar.jsx";
import FilterPanel from "../components/FilterPanel.jsx";
import Loader from "../components/Loader.jsx";
import ErrorState from "../components/ErrorState.jsx";
import backgroundImage from "../assets/image.jpg";
import searchBackgroundImage from "../assets/search_bg.jpg";

const PAGE_SIZE = 12;

export default function Home() {
    const [hasSearched, setHasSearched] = useState(false);
    const [filtersOpen, setFiltersOpen] = useState(false);
    const [totalAvailable, setTotalAvailable] = useState(null);

    const [hotels, setHotels] = useState([]);
    const [totalCount, setTotalCount] = useState(0);
    const [status, setStatus] = useState("idle");
    const [error, setError] = useState(null);

    const [searchInput, setSearchInput] = useState("");
    const [search, setSearch] = useState("");
    const [location, setLocation] = useState("");
    const [minPrice, setMinPrice] = useState("");
    const [maxPrice, setMaxPrice] = useState("");
    const [minRating, setMinRating] = useState("");
    const [maxRating, setMaxRating] = useState("");
    const [sortBy, setSortBy] = useState("");
    const [skip, setSkip] = useState(0);

    const [debouncedLocation, setDebouncedLocation] = useState("");
    useEffect(() => {
        const timer = setTimeout(() => setDebouncedLocation(location), 400);
        return () => clearTimeout(timer);
    }, [location]);

    useEffect(() => {
        getHotels({ limit: 1 })
            .then(({ count }) => setTotalAvailable(count))
            .catch(() => {});
    }, []);

    useEffect(() => {
        setSkip(0);
    }, [search, debouncedLocation, minPrice, maxPrice, minRating, maxRating, sortBy]);

    useEffect(() => {
        if (!hasSearched) return;
        setStatus("loading");
        getHotels({
            search: search || undefined,
            location: debouncedLocation || undefined,
            min_price: minPrice || undefined,
            max_price: maxPrice || undefined,
            min_rating: minRating || undefined,
            max_rating: maxRating || undefined,
            order_by: sortBy || undefined,
            limit: PAGE_SIZE,
            skip,
        })
            .then(({ hotels, count }) => {
                setHotels(hotels);
                setTotalCount(count);
                setStatus("success");
            })
            .catch((err) => {
                setError(err.message);
                setStatus("error");
            });
    }, [hasSearched, search, debouncedLocation, minPrice, maxPrice, minRating, maxRating, sortBy, skip]);

    function handleGetStarted() {
        setHasSearched(true);
    }

    function handleTopSearch(value) {
        setSearch(value);
    }

    function clearFilters() {
        setLocation("");
        setMinPrice("");
        setMaxPrice("");
        setMinRating("");
        setMaxRating("");
        setSortBy("");
    }

    const hasMore = skip + PAGE_SIZE < totalCount;

    if (!hasSearched) {
        return (
            <main className="main">
                <div className="main-bg" style={{ backgroundImage: `url(${backgroundImage})` }} />
                <p className="main-tag">
                    {totalAvailable !== null ? `${totalAvailable} STAYS ACROSS INDIA` : "\u00A0"}
                </p>
                <h1 className="main-title">HotelFinder</h1>
                <button onClick={handleGetStarted} className="btn cta">
                    GET STARTED
                </button>
            </main>
        );
    }

    return (
        <main className="page" style={{ backgroundImage: `url(${searchBackgroundImage})` }}>
            <div className="page-header">
                <div className="page-title-wrap">
                    <h1 className="page-title">HotelFinder</h1>
                </div>
                <button onClick={() => setFiltersOpen(true)} className="filters-toggle">
                    FILTERS
                </button>
                <SearchBar
                    variant="compact"
                    value={searchInput}
                    onChange={setSearchInput}
                    onSubmit={handleTopSearch}
                />
            </div>

            <div className="layout">
                <aside className="sidebar">
                    <FilterPanel
                        location={location} setLocation={setLocation}
                        minPrice={minPrice} setMinPrice={setMinPrice}
                        maxPrice={maxPrice} setMaxPrice={setMaxPrice}
                        minRating={minRating} setMinRating={setMinRating}
                        maxRating={maxRating} setMaxRating={setMaxRating}
                        sortBy={sortBy} setSortBy={setSortBy}
                        onClear={clearFilters}
                    />
                </aside>

                {filtersOpen && (
                    <div className="filters-overlay open">
                        <div
                            className="filters-overlay-backdrop"
                            onClick={() => setFiltersOpen(false)}
                        />
                        <div className="filters-drawer">
                            <button
                                onClick={() => setFiltersOpen(false)}
                                className="filters-close"
                            >
                                ✕ CLOSE
                            </button>
                            <FilterPanel
                                location={location} setLocation={setLocation}
                                minPrice={minPrice} setMinPrice={setMinPrice}
                                maxPrice={maxPrice} setMaxPrice={setMaxPrice}
                                minRating={minRating} setMinRating={setMinRating}
                                maxRating={maxRating} setMaxRating={setMaxRating}
                                sortBy={sortBy} setSortBy={setSortBy}
                                onClear={clearFilters}
                            />
                        </div>
                    </div>
                )}

                <div className="content">
                    {status === "loading" && <Loader />}
                    {status === "error" && (
                        <ErrorState message={error} onRetry={() => setSkip((s) => s)} />
                    )}
                    {status === "success" && (
                        <>
                            <HotelGrid hotels={hotels} />
                            {hasMore && (
                                <div className="load-more-wrap">
                                    <button
                                        onClick={() => setSkip((s) => s + PAGE_SIZE)}
                                        className="btn-dark"
                                    >
                                        LOAD MORE
                                    </button>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>
        </main>
    );
}
