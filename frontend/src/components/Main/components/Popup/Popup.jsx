const Popup = ({ onClose, title, children }) => {
  return (
    <div className="popup">
      <div className={`popup__element ${!title ? "element__image" : ""}`}>
        <button
          type="button"
          className="popup__close-button"
          onClick={onClose}
          aria-label="Close modal"
        >
          {" "}
          X{" "}
        </button>
        {title && <h3 className="popup__title">{title}</h3>}
        {children}
      </div>
    </div>
  );
};

export default Popup;
