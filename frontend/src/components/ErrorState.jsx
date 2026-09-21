function ErrorState({
  title = "Something went wrong",
  message = "We couldn't load the requested data. Please try again.",
  onRetry,
}) {
  return (
    <div className="error-state">
      <div className="error-state-icon">!</div>

      <h3>{title}</h3>

      <p>{message}</p>

      {onRetry && (
        <button className="primary-button" onClick={onRetry}>
          Try Again
        </button>
      )}
    </div>
  );
}

export default ErrorState;