function InfoTooltip({ isOpen, isSuccess, message, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="tooltip" role="dialog" aria-live="polite">
      <div className="tooltip__box">
        <button
          type="button"
          className="tooltip__close-button"
          onClick={onClose}
          aria-label="Close modal"
        >
          X
        </button>

        <p className={`tooltip__icon ${isSuccess ? "is-ok" : "is-fail"}`}>
          {isSuccess ? "✓" : "X"}
        </p>

        <p className="tooltip__message">{message}</p>
      </div>
    </div>
  );
}

export default InfoTooltip;
