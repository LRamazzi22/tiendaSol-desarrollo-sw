import React, { useState } from "react";
import "./HistorialDePedidosVendedor.css";
import { pedidosMock, EstadoPedido, Moneda } from "./mockData/pedidosMocked.js";

const HistorialDePedidosVendedor  = ({ vendedorId = "u-1003" }) => { // ID del vendedor actual (simulado)
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showShipModal, setShowShipModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [successMessage, setSuccessMessage] = useState("");

  // Filtrar solo los pedidos del vendedor actual
  const vendorOrders = pedidosMock.filter(order => order.vendedor?.id === vendedorId);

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

  const [orders, setOrders] = useState(sortOrders(vendorOrders));

  const getStatusInfo = (status) => {
    const statusMap = {
      [EstadoPedido.PENDIENTE]: { label: "Pendiente", progress: 0, color: "#f39c12" },
      [EstadoPedido.CONFIRMADO]: { label: "Confirmado", progress: 25, color: "#3498db" },
      [EstadoPedido.EN_PREPARACION]: { label: "En Preparación", progress: 50, color: "#9b59b6" },
      [EstadoPedido.ENVIADO]: { label: "Enviado", progress: 75, color: "#e77e23ff" },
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

  const openConfirmModal = (orderId) => {
    setSelectedOrderId(orderId);
    setShowConfirmModal(true);
  };

  const openShipModal = (orderId) => {
    setSelectedOrderId(orderId);
    setShowShipModal(true);
  };

  const confirmOrder = () => {
    const updatedOrders = orders.map(order => 
      order.id === selectedOrderId 
        ? { 
            ...order, 
            estado: EstadoPedido.CONFIRMADO,
            historialEstados: [
              ...order.historialEstados,
              { estado: EstadoPedido.CONFIRMADO, fecha: new Date().toISOString() }
            ]
          } 
        : order
    );
    setOrders(sortOrders(updatedOrders));
    setShowConfirmModal(false);
    setSuccessMessage("El pedido ha sido confirmado exitosamente.");
    setShowSuccessModal(true);
  };

  const shipOrder = () => {
    const updatedOrders = orders.map(order => 
      order.id === selectedOrderId 
        ? { 
            ...order, 
            estado: EstadoPedido.ENVIADO,
            historialEstados: [
              ...order.historialEstados,
              { estado: EstadoPedido.ENVIADO, fecha: new Date().toISOString() }
            ]
          } 
        : order
    );
    setOrders(sortOrders(updatedOrders));
    setShowShipModal(false);
    setSuccessMessage("El pedido ha sido marcado como enviado exitosamente.");
    setShowSuccessModal(true);
  };

  const isInactive = (status) => 
    status === EstadoPedido.ENTREGADO || status === EstadoPedido.CANCELADO;
  
  const canConfirm = (status) => status === EstadoPedido.PENDIENTE;
  const canShip = (status) => status === EstadoPedido.CONFIRMADO;

  return (
    <div className="vendor-orders-container">
      <h1 className="vendor-orders-title">Gestión de Pedidos</h1>
      
      {orders.length === 0 ? (
        <div className="no-orders">
          <i className="fa-solid fa-box-open"></i>
          <p>No tienes pedidos por el momento</p>
        </div>
      ) : (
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
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <i className="fa-solid fa-circle-check modal-icon-confirm"></i>
              <h2>Confirmar Pedido</h2>
            </div>
            <p className="modal-text">
              ¿Deseas confirmar este pedido? El cliente será notificado.
            </p>
            <div className="modal-actions">
              <button 
                className="modal-button modal-button-secondary"
                onClick={() => setShowConfirmModal(false)}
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

      {/* Modal de marcar como enviado */}
      {showShipModal && (
        <div className="modal-overlay" onClick={() => setShowShipModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <i className="fa-solid fa-truck modal-icon-ship"></i>
              <h2>Marcar como Enviado</h2>
            </div>
            <p className="modal-text">
              ¿Confirmas que este pedido ha sido enviado? El cliente recibirá una notificación.
            </p>
            <div className="modal-actions">
              <button 
                className="modal-button modal-button-secondary"
                onClick={() => setShowShipModal(false)}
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