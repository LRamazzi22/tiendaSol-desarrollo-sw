import React, { useState, useEffect } from "react";
import "./HistorialDePedidosVendedor.css";
import { EstadoPedido, Moneda } from "./mockData/pedidosMocked.js";
import { fetchPedidos, confirmarPedido, marcarPedidoEnviado } from "../api/pedidoApi.js";
import { useSesion } from "./context/SesionContext.jsx";

const HistorialDePedidosVendedor = () => {
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showShipModal, setShowShipModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [successMessage, setSuccessMessage] = useState("");
  const [pedidos, setPedidos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  
  const [motivo, setMotivo] = useState("");
  const [errorMotivo, setErrorMotivo] = useState("");
  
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
    return statusMap[status] || { label: status, progress: 0, color: "#95a5a6" };
  };

  const formatCurrency = (amount, moneda) => {
    const numericAmount = Number(amount);
    const finalAmount = isNaN(numericAmount) || numericAmount === null ? 0 : numericAmount;

    const symbol = {
      [Moneda.PESO_ARG]: "$",
      [Moneda.DOLAR_USA]: "USD $",
      [Moneda.REAL]: "R$"
    };
    
    return `${symbol[moneda] || "$"} ${finalAmount.toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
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
    
    const estadosConMotivo = pedido.historialEstados.filter(h => h.motivo);
    if (estadosConMotivo.length === 0) return null;
    
    return estadosConMotivo[estadosConMotivo.length - 1];
  };

  const openConfirmModal = (orderId) => {
    setSelectedOrderId(orderId);
    setMotivo("");
    setErrorMotivo("");
    setShowConfirmModal(true);
  };

  const openShipModal = (orderId) => {
    setSelectedOrderId(orderId);
    setMotivo("");
    setErrorMotivo("");
    setShowShipModal(true);
  };

  const validateMotivo = () => {
    if (!motivo.trim()) {
      setErrorMotivo("El motivo es obligatorio");
      return false;
    }
    if (motivo.trim().length < 10) {
      setErrorMotivo("El motivo debe tener al menos 10 caracteres");
      return false;
    }
    if (motivo.trim().length > 500) {
      setErrorMotivo("El motivo no puede exceder 500 caracteres");
      return false;
    }
    setErrorMotivo("");
    return true;
  };

  const confirmOrder = async () => {
    if (!validateMotivo()) return;

    try {
      await confirmarPedido(selectedOrderId, motivo.trim(), userId);
      
      const updatedPedidos = pedidos.map(pedido => 
        pedido.id === selectedOrderId 
          ? { 
              ...pedido, 
              estado: EstadoPedido.CONFIRMADO,
              historialEstados: [
                ...(pedido.historialEstados || []),
                { 
                  estado: EstadoPedido.CONFIRMADO, 
                  fecha: new Date().toISOString(),
                  motivo: motivo.trim()
                }
              ]
            } 
          : pedido
      );
      
      setPedidos(sortPedidos(updatedPedidos));
      setShowConfirmModal(false);
      setMotivo("");
      setSuccessMessage("El pedido ha sido confirmado exitosamente.");
      setShowSuccessModal(true);
    } catch (error) {
      console.error("Error confirmando pedido:", error);
      setShowConfirmModal(false);
      setMotivo("");
      alert("Error al confirmar el pedido. Intenta nuevamente.");
    }
  };

  const shipOrder = async () => {
    if (!validateMotivo()) return;

    try {
      await marcarPedidoEnviado(selectedOrderId, motivo.trim(), userId);
      
      const updatedPedidos = pedidos.map(pedido => 
        pedido.id === selectedOrderId 
          ? { 
              ...pedido, 
              estado: EstadoPedido.ENVIADO,
              historialEstados: [
                ...(pedido.historialEstados || []),
                { 
                  estado: EstadoPedido.ENVIADO, 
                  fecha: new Date().toISOString(),
                  motivo: motivo.trim()
                }
              ]
            } 
          : pedido
      );
      
      setPedidos(sortPedidos(updatedPedidos));
      setShowShipModal(false);
      setMotivo("");
      setSuccessMessage("El pedido ha sido marcado como enviado exitosamente.");
      setShowSuccessModal(true);
    } catch (error) {
      console.error("Error marcando pedido como enviado:", error);
      setShowShipModal(false);
      setMotivo("");
      alert("Error al marcar el pedido como enviado. Intenta nuevamente.");
    }
  };

  const isInactive = (status) => 
    status === EstadoPedido.ENTREGADO || status === EstadoPedido.CANCELADO;
  
  const canConfirm = (status) => status === EstadoPedido.PENDIENTE;
  const canShip = (status) => status === EstadoPedido.CONFIRMADO;

  if (cargando) {
    return (
      <div className="vendor-orders-container">
        <h1 className="vendor-orders-title">Gestión de Pedidos</h1>
        <div className="loading-state">
          <i className="fa-solid fa-spinner fa-spin"></i>
          <p>Cargando pedidos...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="vendor-orders-container">
        <h1 className="vendor-orders-title">Gestión de Pedidos</h1>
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
    <div className="vendor-orders-container">
      <h1 className="vendor-orders-title">Gestión de Pedidos</h1>
      
      {pedidos.length === 0 ? (
        <div className="no-orders">
          <i className="fa-solid fa-box-open"></i>
          <p>No tienes pedidos por el momento</p>
        </div>
      ) : (
        <div className="orders-grid">
          {pedidos.map((order) => {
            const statusInfo = getStatusInfo(order.estado);
            const inactive = isInactive(order.estado);
            const ultimoCambio = getUltimoCambioEstado(order);
            
            return (
              <div key={order.id} className={`order-card ${inactive ? 'inactive' : ''}`}>
                <div className="order-header">
                  <div className="order-info">
                    <h3 className="order-number">Pedido #{order.id}</h3>
                    <p className="order-date">{formatDate(order.fechaCreacion)}</p>
                    <p className="order-buyer">
                      <i className="fa-solid fa-user"></i> {order.comprador?.nombre || "Comprador no disponible"}
                    </p>
                  </div>
                  <span className={`order-status-badge ${order.estado.toLowerCase()}`}>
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
                  {order.items?.map((item, index) => (
                    <div key={index} className="order-item">
                      <span className="item-name">{item.producto.titulo} x{item.cantidad}</span>
                      <span className="item-price">
                        {formatCurrency(item.precioUnitario * item.cantidad, order.moneda)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="order-address">
                  <p className="address-title">Dirección de entrega:</p>
                  <p className="address-text">
                    {order.direccionEntrega?.calle} {order.direccionEntrega?.altura}, {order.direccionEntrega?.departamento && `depto: ${order.direccionEntrega.departamento}, `} {order.direccionEntrega?.ciudad}, {order.direccionEntrega?.provincia} ({order.direccionEntrega?.codigoPostal})
                  </p>
                </div>

                <div className="order-footer">
                  <div className="order-total">
                    <strong>Total:</strong> {formatCurrency(order.total, order.moneda)}
                  </div>
                  <div className="order-actions">
                    {canConfirm(order.estado) && (
                      <button 
                        className="action-button confirm-button"
                        onClick={() => openConfirmModal(order.id)}
                      >
                        <i className="fa-solid fa-check"></i> Confirmar
                      </button>
                    )}
                    {canShip(order.estado) && (
                      <button 
                        className="action-button ship-button"
                        onClick={() => openShipModal(order.id)}
                      >
                        <i className="fa-solid fa-truck"></i> Enviar
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modal de confirmación de pedido */}
      {showConfirmModal && (
        <div className="modal-overlay" onClick={() => setShowConfirmModal(false)}>
          <div className="modal-content modal-with-form" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <i className="fa-solid fa-circle-check modal-icon-confirm"></i>
              <h2>Confirmar Pedido</h2>
            </div>
            <p className="modal-text">
              ¿Deseas confirmar este pedido? El cliente será notificado y el stock se reducirá.
            </p>
            
            <div className="modal-form">
              <label htmlFor="motivo-confirmar" className="form-label">
                Motivo de confirmación <span className="required">*</span>
              </label>
              <textarea
                id="motivo-confirmar"
                className={`form-textarea ${errorMotivo ? 'error' : ''}`}
                placeholder="Ej: Stock disponible, pedido verificado y listo para preparar..."
                value={motivo}
                onChange={(e) => {
                  setMotivo(e.target.value);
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
                {motivo.length}/500 caracteres
              </div>
            </div>

            <div className="modal-actions">
              <button 
                className="modal-button modal-button-secondary"
                onClick={() => {
                  setShowConfirmModal(false);
                  setMotivo("");
                  setErrorMotivo("");
                }}
              >
                Cancelar
              </button>
              <button 
                className="modal-button modal-button-confirm"
                onClick={confirmOrder}
              >
                Sí, confirmar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal para marcar como enviado */}
      {showShipModal && (
        <div className="modal-overlay" onClick={() => setShowShipModal(false)}>
          <div className="modal-content modal-with-form" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <i className="fa-solid fa-truck modal-icon-ship"></i>
              <h2>Marcar como Enviado</h2>
            </div>
            <p className="modal-text">
              ¿Confirmas que este pedido ha sido enviado? El cliente recibirá una notificación.
            </p>
            
            <div className="modal-form">
              <label htmlFor="motivo-enviar" className="form-label">
                Detalles del envío <span className="required">*</span>
              </label>
              <textarea
                id="motivo-enviar"
                className={`form-textarea ${errorMotivo ? 'error' : ''}`}
                placeholder="Ej: Enviado por Correo Argentino, número de seguimiento: AR123456789..."
                value={motivo}
                onChange={(e) => {
                  setMotivo(e.target.value);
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
                {motivo.length}/500 caracteres
              </div>
            </div>

            <div className="modal-actions">
              <button 
                className="modal-button modal-button-secondary"
                onClick={() => {
                  setShowShipModal(false);
                  setMotivo("");
                  setErrorMotivo("");
                }}
              >
                Cancelar
              </button>
              <button 
                className="modal-button modal-button-ship"
                onClick={shipOrder}
              >
                Sí, marcar enviado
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
            <p className="modal-text">
              {successMessage}
            </p>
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

export default HistorialDePedidosVendedor;