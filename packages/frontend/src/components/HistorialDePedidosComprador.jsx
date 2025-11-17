import React, { useEffect, useState } from "react";
import "./HistorialDePedidosComprador.css";
import { fetchPedidos, marcarPedidoCancelado } from "../api/pedidoApi.js";
import { useSesion } from "./context/SesionContext.jsx";

const EstadoPedido = {
  PENDIENTE: "PENDIENTE",
  CONFIRMADO: "CONFIRMADO",
  EN_PREPARACION: "EN_PREPARACION",
  ENVIADO: "ENVIADO",
  ENTREGADO: "ENTREGADO",
  CANCELADO: "CANCELADO"
};

const Moneda = {
  PESO_ARG: "PESO_ARG",
  DOLAR_USA: "DOLAR_USA",
  REAL: "REAL"
};

const HistorialDePedidosComprador = () => {
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [showMotiveModal, setShowMotiveModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [selectedPedidoId, setSelectedPedidoId] = useState(null);
  const [motivoCancelacion, setMotivoCancelacion] = useState("");
  const [errorMotivo, setErrorMotivo] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [pedidos, setPedidos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  
  const { usuario } = useSesion();
  const userId = usuario?.id || usuario?.sub;

  useEffect(() => {
    const cargarPedidos = async () => {
      if (!userId) return;

      try {
        setCargando(true);
        setError(null);
        const historial = await fetchPedidos(userId);
        console.log("Historial de pedidos cargado:", historial);
        setPedidos(sortPedidos(historial || []));
      } catch (error) {
        console.error("Error cargando pedidos:", error);
        setError("No se pudieron cargar los pedidos. Intenta nuevamente.");
        setPedidos([]);
      } finally {
        setCargando(false);
      }
    };

    cargarPedidos();
  }, [userId]);

  const sortPedidos = (pedidos) => {
    return [...pedidos].sort((a, b) => {
      const aInactive = a.estado === EstadoPedido.ENTREGADO || a.estado === EstadoPedido.CANCELADO;
      const bInactive = b.estado === EstadoPedido.ENTREGADO || b.estado === EstadoPedido.CANCELADO;

      if (aInactive && !bInactive) return 1;
      if (!aInactive && bInactive) return -1;

      return new Date(b.fechaCreacion) - new Date(a.fechaCreacion);
    });
  };

  const getStatusInfo = (status) => {
    const statusMap = {
      [EstadoPedido.PENDIENTE]: { label: "Pendiente", progress: 0, color: "#f39c12" },
      [EstadoPedido.CONFIRMADO]: { label: "Confirmado", progress: 25, color: "#3498db" },
      [EstadoPedido.EN_PREPARACION]: { label: "En Preparación", progress: 50, color: "#9b59b6" },
      [EstadoPedido.ENVIADO]: { label: "Enviado", progress: 75, color: "#e67e22" },
      [EstadoPedido.ENTREGADO]: { label: "Entregado", progress: 100, color: "#27ae60" },
      [EstadoPedido.CANCELADO]: { label: "Cancelado", progress: 0, color: "#95a5a6" }
    };
    return statusMap[status] || statusMap[EstadoPedido.PENDIENTE];
  };

  const formatCurrency = (amount, moneda) => {
    const symbol = {
      [Moneda.PESO_ARG]: "$",
      [Moneda.DOLAR_USA]: "USD $",
      [Moneda.REAL]: "R$"
    };
    return `${symbol[moneda] || "$"} ${amount.toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  const formatDate = (isoDate) => {
    const date = new Date(isoDate);
    return date.toLocaleDateString('es-AR', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  // Obtener el último cambio de estado con motivo
  const getUltimoCambioEstado = (pedido) => {
    if (!pedido.historialEstados || pedido.historialEstados.length === 0) {
      return null;
    }
    
    // Buscar el último estado que tenga motivo
    const estadosConMotivo = pedido.historialEstados.filter(h => h.motivo);
    if (estadosConMotivo.length === 0) return null;
    
    return estadosConMotivo[estadosConMotivo.length - 1];
  };

  const openCancelModal = (pedidoId) => {
    setSelectedPedidoId(pedidoId);
    setShowCancelModal(true);
  };

  const proceedToMotive = () => {
    setShowCancelModal(false);
    setShowMotiveModal(true);
  };

  const validateMotivo = () => {
    if (!motivoCancelacion.trim()) {
      setErrorMotivo("El motivo es obligatorio");
      return false;
    }
    if (motivoCancelacion.trim().length < 10) {
      setErrorMotivo("El motivo debe tener al menos 10 caracteres");
      return false;
    }
    if (motivoCancelacion.trim().length > 500) {
      setErrorMotivo("El motivo no puede exceder 500 caracteres");
      return false;
    }
    setErrorMotivo("");
    return true;
  };

  const confirmCancelPedido = async () => {
    if (!validateMotivo()) return;

    try {
      await marcarPedidoCancelado(selectedPedidoId, motivoCancelacion.trim(), userId);
      
      const pedidosActualizados = pedidos.map(pedido =>
        pedido.id === selectedPedidoId
          ? {
              ...pedido,
              estado: EstadoPedido.CANCELADO,
              historialEstados: [
                ...(pedido.historialEstados || []),
                { 
                  estado: EstadoPedido.CANCELADO, 
                  fecha: new Date().toISOString(), 
                  motivo: motivoCancelacion.trim() 
                }
              ]
            }
          : pedido
      );
      
      setPedidos(sortPedidos(pedidosActualizados));
      setShowMotiveModal(false);
      setMotivoCancelacion("");
      setErrorMotivo("");
      setSuccessMessage("El pedido ha sido cancelado exitosamente.");
      setShowSuccessModal(true);
    } catch (error) {
      console.error("Error al cancelar pedido:", error);
      alert("No se pudo cancelar el pedido. Intenta nuevamente.");
    }
  };

  const isInactive = (status) =>
    status === EstadoPedido.ENTREGADO || status === EstadoPedido.CANCELADO;

  const canCancel = (status) =>
    status === EstadoPedido.PENDIENTE || status === EstadoPedido.CONFIRMADO;

  if (cargando) {
    return (
      <div className="order-history-container">
        <h1 className="order-history-title">Historial de Pedidos</h1>
        <div className="loading-state">
          <i className="fa-solid fa-spinner fa-spin"></i>
          <p>Cargando pedidos...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="order-history-container">
        <h1 className="order-history-title">Historial de Pedidos</h1>
        <div className="error-state">
          <i className="fa-solid fa-circle-exclamation"></i>
          <p>{error}</p>
          <button 
            className="action-button"
            onClick={() => window.location.reload()}
          >
            Reintentar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="order-history-container">
      <h1 className="order-history-title">Historial de Pedidos</h1>

      {pedidos.length === 0 ? (
        <div className="no-orders">
          <i className="fa-solid fa-box-open"></i>
          <p>No tienes pedidos en tu historial</p>
        </div>
      ) : (
        <div className="orders-grid">
          {pedidos.map((pedido) => {
            const statusInfo = getStatusInfo(pedido.estado);
            const inactive = isInactive(pedido.estado);
            const ultimoCambio = getUltimoCambioEstado(pedido);

            return (
              <div key={pedido.id} className={`order-card ${inactive ? 'inactive' : ''}`}>
                <div className="order-header">
                  <div className="order-info">
                    <h3 className="order-number">Pedido #{pedido.id}</h3>
                    <p className="order-date">{formatDate(pedido.fechaCreacion)}</p>
                    <p className="order-seller">
                      <i className="fa-solid fa-store"></i> {pedido.vendedor?.nombre || pedido.nombreVendedor || "Vendedor no disponible"}
                    </p>
                  </div>
                  <span className={`order-status-badge ${pedido.estado.toLowerCase()}`}>
                    {statusInfo.label}
                  </span>
                </div>

                <div className="progress-bar-container">
                  <div
                    className="progress-bar-fill"
                    style={{
                      width: `${statusInfo.progress}%`,
                      backgroundColor: statusInfo.color
                    }}
                  ></div>
                </div>

                {/* Mostrar motivo del último cambio de estado */}
                {ultimoCambio && (
                  <div className="estado-motivo">
                    <div className="motivo-header">
                      <i className="fa-solid fa-info-circle"></i>
                      <span className="motivo-label">Último mensaje:</span>
                    </div>
                    <p className="motivo-text">{ultimoCambio.motivo}</p>
                    <span className="motivo-fecha">
                      {formatDate(ultimoCambio.fecha)}
                    </span>
                  </div>
                )}

                <div className="order-items">
                  <h4 className="items-title">Resumen de productos:</h4>
                  {pedido.items?.map((item, index) => (
                    <div key={index} className="order-item">
                      <span className="item-name">
                        {item.producto?.titulo || item.nombre || "Producto"} x{item.cantidad}
                      </span>
                      <span className="item-price">
                        {formatCurrency(item.precioUnitario * item.cantidad, pedido.moneda)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="order-address">
                  <p className="address-title">Dirección de entrega:</p>
                  <p className="address-text">
                    {pedido.direccionEntrega?.calle}, {pedido.direccionEntrega?.ciudad},
                    {pedido.direccionEntrega?.provincia} ({pedido.direccionEntrega?.codigoPostal})
                  </p>
                </div>

                <div className="order-footer">
                  <div className="order-total">
                    <strong>Total:</strong> {formatCurrency(pedido.total, pedido.moneda)}
                  </div>
                  {canCancel(pedido.estado) && (
                    <button
                      className="cancel-button"
                      onClick={() => openCancelModal(pedido.id)}
                    >
                      Cancelar Pedido
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modal de confirmación */}
      {showCancelModal && (
        <div className="modal-overlay" onClick={() => setShowCancelModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <i className="fa-solid fa-triangle-exclamation modal-icon-warning"></i>
              <h2>Confirmar Cancelación</h2>
            </div>
            <p className="modal-text">
              ¿Estás seguro de que deseas cancelar este pedido? Esta acción no se puede deshacer.
            </p>
            <div className="modal-actions">
              <button
                className="modal-button modal-button-secondary"
                onClick={() => setShowCancelModal(false)}
              >
                No, volver
              </button>
              <button
                className="modal-button modal-button-danger"
                onClick={proceedToMotive}
              >
                Sí, continuar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal de motivo */}
      {showMotiveModal && (
        <div className="modal-overlay" onClick={() => setShowMotiveModal(false)}>
          <div className="modal-content modal-with-form" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <i className="fa-solid fa-comment-dots modal-icon-warning"></i>
              <h2>Motivo de Cancelación</h2>
            </div>
            <p className="modal-text">
              Por favor, indica el motivo de la cancelación:
            </p>
            
            <div className="modal-form">
              <label htmlFor="motivo-cancelar" className="form-label">
                Motivo <span className="required">*</span>
              </label>
              <textarea
                id="motivo-cancelar"
                className={`form-textarea ${errorMotivo ? 'error' : ''}`}
                placeholder="Ej: Encontré mejor precio, cambié de opinión, demora en el envío..."
                value={motivoCancelacion}
                onChange={(e) => {
                  setMotivoCancelacion(e.target.value);
                  setErrorMotivo("");
                }}
                rows={4}
                maxLength={500}
              />
              {errorMotivo && (
                <span className="error-message">
                  <i className="fa-solid fa-circle-exclamation"></i> {errorMotivo}
                </span>
              )}
              <div className="char-counter">
                {motivoCancelacion.length}/500 caracteres
              </div>
            </div>

            <div className="modal-actions">
              <button
                className="modal-button modal-button-secondary"
                onClick={() => {
                  setShowMotiveModal(false);
                  setMotivoCancelacion("");
                  setErrorMotivo("");
                }}
              >
                Cancelar
              </button>
              <button
                className="modal-button modal-button-danger"
                onClick={confirmCancelPedido}
              >
                Confirmar Cancelación
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal de éxito */}
      {showSuccessModal && (
        <div className="modal-overlay" onClick={() => setShowSuccessModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <i className="fa-solid fa-circle-check modal-icon-success"></i>
              <h2>Operación Exitosa</h2>
            </div>
            <p className="modal-text">{successMessage}</p>
            <div className="modal-actions">
              <button
                className="modal-button modal-button-primary"
                onClick={() => setShowSuccessModal(false)}
              >
                Aceptar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HistorialDePedidosComprador;