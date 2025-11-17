import "./ModalReutilizable.css"

const ModalReutilizable = ({ show, onClose, type = "success", title, message, actions = [], extraMessage }) => {
  if (!show) return null;

  const iconMap = {
    success: "fa-circle-check modal-icon-success",
    error: "fa-circle-xmark modal-icon-error",
    warning: "fa-triangle-exclamation modal-icon-warning",
    info: "fa-circle-info fa-circle-info fa-2x",
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <i className={`fa-solid ${iconMap[type]}`}></i>
          <h2>{title}</h2>
        </div>
        <p className="modal-text">{message}</p>

        {extraMessage && (
          <div className="modal-extra">
            {extraMessage}
          </div>
        )}

        <div className="modal-actions">
          {actions.length > 0 ? (
            actions.map((action, index) => (
                <button
                    type="button"
                    key={index}
                    className={`modal-button modal-button-${action.variant || "primary"}`}
                    onClick={action.onClick}
                    >
                    {action.label}
                </button>
            ))
          ) : (
            <button className="modal-button modal-button-primary" onClick={onClose}>
              Aceptar
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ModalReutilizable
