export default function FilterPanel({
                                        location,
                                        setLocation,
                                        minPrice,
                                        setMinPrice,
                                        maxPrice,
                                        setMaxPrice,
                                        minRating,
                                        setMinRating,
                                        maxRating,
                                        setMaxRating,
                                        sortBy,
                                        setSortBy,
                                        onClear,
                                    }) {
    return (
        <div className="filter-panel">
            <div className="filter-header">
                <h2 className="filter-title">Filters</h2>
                <button onClick={onClear} className="filter-clear">
                    CLEAR ALL
                </button>
            </div>

            <div>
                <label className="filter-label">LOCATION</label>
                <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Goa, Gurgaon…"
                    className="filter-input"
                />
            </div>

            <div>
                <label className="filter-label">PRICE PER NIGHT (₹)</label>
                <div className="filter-range">
                    <input
                        type="number"
                        value={minPrice}
                        onChange={(e) => setMinPrice(e.target.value)}
                        placeholder="Min"
                        className="filter-input"
                    />
                    <span className="filter-dash">-</span>
                    <input
                        type="number"
                        value={maxPrice}
                        onChange={(e) => setMaxPrice(e.target.value)}
                        placeholder="Max"
                        className="filter-input"
                    />
                </div>
            </div>

            <div>
                <label className="filter-label">RATING</label>
                <div className="filter-range">
                    <select
                        value={minRating}
                        onChange={(e) => setMinRating(e.target.value)}
                        className="filter-select"
                    >
                        <option value="">Min</option>
                        {[1, 2, 2.5, 3, 3.5, 4, 4.5].map((r) => (
                            <option key={r} value={r}>{r} ★</option>
                        ))}
                    </select>
                    <span className="filter-dash">-</span>
                    <select
                        value={maxRating}
                        onChange={(e) => setMaxRating(e.target.value)}
                        className="filter-select"
                    >
                        <option value="">Max</option>
                        {[2, 2.5, 3, 3.5, 4, 4.5, 5].map((r) => (
                            <option key={r} value={r}>{r} ★</option>
                        ))}
                    </select>
                </div>
            </div>

            <div>
                <label className="filter-label">SORT BY</label>
                <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="filter-select"
                >
                    <option value="">Default</option>
                    <option value="price">Price: Low to High</option>
                    <option value="-price">Price: High to Low</option>
                    <option value="rating">Rating: Low to High</option>
                    <option value="-rating">Rating: High to Low</option>
                </select>
            </div>
        </div>
    );
}
