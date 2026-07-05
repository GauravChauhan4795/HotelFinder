export default function SearchBar({ variant = "compact", value, onChange, onSubmit }) {
    function handleKeyDown(e) {
        if (e.key === "Enter") {
            onSubmit(value);
        }
    }

    if (variant === "hero") {
        return (
            <div className="search-hero">
                <input
                    type="text"
                    autoFocus
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Search by hotel name or city…"
                    className="search-input-hero"
                />
                <button onClick={() => onSubmit(value)} className="search-btn">
                    SEARCH
                </button>
            </div>
        );
    }

    return (
        <div className="search-compact">
            <input
                type="text"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Search hotels or city…"
                className="search-input-compact"
            />
        </div>
    );
}
