import React, { useState } from "react";
import "./HistorialDePedidosComprador.css";
import { pedidosMock, EstadoPedido, Moneda } from "./mockData/pedidosMocked.js";
const HistorialDePedidos = () => {
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [selectedOrderId, setSelectedOrderId] = useState(null);

  // Función para ordenar pedidos: activos arriba, inactivos abajo
  const sortOrders = (ordersList) => {
    return [...ordersList].sort((a, b) => {
      const aInactive = a.estado === EstadoPedido.ENTREGADO || a.estado === EstadoPedido.CANCELADO;
      const bInactive = b.estado === EstadoPedido.ENTREGADO || b.estado === EstadoPedido.CANCELADO;
      
      if (aInactive && !bInactive) return 1;
      if (!aInactive && bInactive) return -1;
      
      return new Date(b.fechaCreacion) - new Date(a.fechaCreacion);
    });
  };

  const [orders, setOrders] = useState(sortOrders(pedidosMock));

  const getStatusInfo = (status) => {
    const statusMap = {
      [EstadoPedido.PENDIENTE]: { label: "Pendiente", progress: 0, color: "#f39c12" },
      [EstadoPedido.CONFIRMADO]: { label: "Confirmado", progress: 25, color: "#3498db" },
      [EstadoPedido.EN_PREPARACION]: { label: "En Preparación", progress: 50, color: "#9b59b6" },
      [EstadoPedido.ENVIADO]: { label: "Enviado", progress: 75, color: "#e67e22" },
      [EstadoPedido.ENTREGADO]: { label: "Entregado", progress: 100, color: "#27ae60" },
      [EstadoPedido.CANCELADO]: { label: "Cancelado", progress: 0, color: "#95a5a6" }
    };
    return statusMap[status];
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

  const openCancelModal = (orderId) => {
    setSelectedOrderId(orderId);
    setShowCancelModal(true);
  };

  const confirmCancelOrder = () => {
    const updatedOrders = orders.map(order => 
      order.id === selectedOrderId 
        ? { 
            ...order, 
            estado: EstadoPedido.CANCELADO,
            historialEstados: [
              ...order.historialEstados,
              { estado: EstadoPedido.CANCELADO, fecha: new Date().toISOString() }
            ]
          } 
        : order
    );
    setOrders(sortOrders(updatedOrders));
    setShowCancelModal(false);
    setShowSuccessModal(true);
  };

  const isInactive = (status) => 
    status === EstadoPedido.ENTREGADO || status === EstadoPedido.CANCELADO;
  
  const canCancel = (status) => 
    status === EstadoPedido.PENDIENTE || status === EstadoPedido.CONFIRMADO;

  return (
    <div className="order-history-container">
      <h1 className="order-history-title">Historial de Pedidos</h1>
      
      <div className="orders-grid">
        {orders.map((order) => {
          const statusInfo = getStatusInfo(order.estado);
          const inactive = isInactive(order.estado);
          
          return (
            <div key={order.id} className={`order-card ${inactive ? 'inactive' : ''}`}>
              <div className="order-header">
                <div className="order-info">
                  <h3 className="order-number">Pedido #{order.id}</h3>
                  <p className="order-date">{formatDate(order.fechaCreacion)}</p>
                  <p className="order-seller">
                    <i className="fa-solid fa-store"></i> {order.vendedor?.nombre || "Vendedor no disponible"}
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

              <div className="order-items">
                <h4 className="items-title">Resumen de productos:</h4>
                {order.items.map((item, index) => (
                  <div key={index} className="order-item">
                    <span className="item-name">{item.nombre} x{item.cantidad}</span>
                    <span className="item-price">
                      {formatCurrency(item.precioUnitario * item.cantidad, order.moneda)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="order-address">
                <p className="address-title">Dirección de entrega:</p>
                <p className="address-text">
                  {order.direccionEntrega.calle}, {order.direccionEntrega.ciudad}, 
                  {order.direccionEntrega.provincia} ({order.direccionEntrega.cp})
                </p>
              </div>

              <div className="order-footer">
                <div className="order-total">
                  <strong>Total:</strong> {formatCurrency(order.total, order.moneda)}
                </div>
                {canCancel(order.estado) && (
                  <button 
                    className="cancel-button"
                    onClick={() => openCancelModal(order.id)}
                  >
                    Cancelar Pedido
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal de confirmación de cancelación */}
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
                onClick={confirmCancelOrder}
              >
                Sí, cancelar pedido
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
              <h2>Pedido Cancelado</h2>
            </div>
            <p className="modal-text">
              El pedido ha sido cancelado exitosamente.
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


export default HistorialDePedidos;