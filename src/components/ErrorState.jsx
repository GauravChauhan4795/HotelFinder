export default function ErrorState({ message, onRetry }) {
    return (
        <div className="error-state">
            <p className="error-title">Something went wrong</p>
            <p className="error-message">{message}</p>
            <button onClick={onRetry} className="btn-dark">
                TRY AGAIN
            </button>
        </div>
    );
}
