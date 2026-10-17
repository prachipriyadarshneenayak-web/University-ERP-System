function ConfirmDialog({
  isOpen = false,
  title = "Confirm Action",
  message = "Are you sure you want to continue?",
  confirmText = "Confirm",
  cancelText = "Cancel",
  onConfirm,
  onCancel,
  danger = true,
}) {
  // Dialog closed hai to kuch render nahi hoga
  if (!isOpen) {
    return null;
  }

  return (
    <div className="modal-overlay">
      <div className="confirm-dialog">

        <div className="confirm-dialog-icon">
          {danger ? "!" : "?"}
        </div>

        <div className="confirm-dialog-content">
          <h3>{title}</h3>
          <p>{message}</p>
        </div>

        <div className="confirm-dialog-actions">

          <button
            type="button"
            className="cancel-button"
            onClick={onCancel}
          >
            {cancelText}
          </button>

          <button
            type="button"
            className={
              danger
                ? "danger-button"
                : "primary-button"
            }
            onClick={onConfirm}
          >
            {confirmText}
          </button>

        </div>

      </div>
    </div>
  );
}

export default ConfirmDialog;