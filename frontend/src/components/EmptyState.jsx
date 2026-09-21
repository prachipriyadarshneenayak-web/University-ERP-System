function EmptyState({
  title = "No records found",
  message = "There are no records to display.",
  actionLabel,
  onAction,
}) {
  return (
    <div className="empty-state">
      <div className="empty-state-icon">📭</div>

      <h3>{title}</h3>

      <p>{message}</p>

      {actionLabel && onAction && (
        <button className="primary-button" onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </div>
  );
}

export default EmptyState;