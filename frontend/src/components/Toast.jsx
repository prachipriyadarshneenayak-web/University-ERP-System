function Toast({
  message,
  type = "success",
  onClose,
}) {
  if (!message) return null;

  return (
    <div className={`toast toast-${type}`}>
      <div className="toast-icon">
        {type === "success" && "✓"}
        {type === "error" && "!"}
        {type === "warning" && "⚠"}
        {type === "info" && "i"}
      </div>

      <div className="toast-message">
        {message}
      </div>

      <button
        type="button"
        className="toast-close"
        onClick={onClose}
      >
        ×
      </button>
    </div>
  );
}

export default Toast;