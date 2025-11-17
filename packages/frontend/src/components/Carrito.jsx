import React, { useState } from 'react'
import { useCart } from './context/CarritoContext.jsx';
import Button from '@mui/material/Button';
import { ButtonGroup } from '@mui/material';
import './Carrito.css'
import { useNavigate } from 'react-router-dom';
import ModalReutilizable from './modalReutilizable/ModalReutilizable.jsx';

const Carrito = () => {
    const { 
        sumarAlCarrito, 
        restarDelCarrito, 
        eliminarDelCarrito, 
        limpiarCarrito,
        limpiarCarritoPorVendedor,
        agruparPorVendedor,
        obtenerTotal,
        setVendedor,
        convertirValor
    } = useCart();

    const [showWarning, setShowWarning] = useState(false);
    const [modalConfig, setModalConfig] = useState({
        type: "warning",
        title: "",
        message:"",
        actions: [],
        extraMessage: null
    }) 

    const navigate = useNavigate();
    
    const { carrito: productos_carrito } = useCart();
    const gruposVendedor = agruparPorVendedor();

    const confirmarLimpiarCarrito = () => {
        setModalConfig({
            type: "warning",
            title: "¿Estás seguro?",
            message: `¿Querés eliminar todos los productos del carrito`,
            actions: [
                {
                    label: "Confirmar",
                    onClick: () => {
                        limpiarCarrito();
                        setShowWarning(false);
                    },
                    variant:"success"
                },
                {
                    label: "Cancelar",
                    onClick: () => setShowWarning(false),
                    variant:"danger"
                }    
            ],
            extraMessage: null
        });
        setShowWarning(true);
    }

    const confirmarLimpiarVendedor = (vendedorId, vendedorNombre) => {
        setModalConfig({
            type: "warning",
            title: "¿Estás seguro?",
            message: `¿Estás seguro que quieres eliminar los productos de ${vendedorNombre}?`,
            actions: [
                {
                    label: "Confirmar",
                    onClick: () => {
                        limpiarCarritoPorVendedor(vendedorId);
                        setShowWarning(false);
                    },
                    variant:"success"
                },
                {
                    label: "Cancelar",
                    onClick: () => setShowWarning(false),
                    variant:"danger"
                }    
            ],
            extraMessage: null
        });
        setShowWarning(true);  
    };

    const finalizarCompra = () => {
        setVendedor(null);
        irACheckout();
    };

    const finalizarCompraPorVendedor = (vendedorId) => {
        setVendedor(vendedorId);
        irACheckout();
    };

    const irACheckout = () => {
        navigate('/checkout', {  
        state: { 
            desdeCarrito: true 
            } 
        });
    };

    return (
        <div className="carrito_container">
            <h2 className="carrito_titulo">Carrito de Compras</h2>
            <p className="carrito_subtitulo">Aquí puedes ver los productos que has agregado a tu carrito.</p>
            
            {productos_carrito.length === 0 ? (
                <p className="text_sin_productos">No hay productos en el carrito.</p>
            ) : (
                <div className="carrito_contenido">
                    {gruposVendedor.map((grupo, grupoIndex) => (
                        <div key={grupo.vendedorId} className="grupo_vendedor">
                            <div className="vendedor_header">
                                <h3 className="vendedor_nombre">
                                    Productos de: {grupo.vendedorNombre}
                                </h3>
                                <Button
                                    onClick={() => confirmarLimpiarVendedor(grupo.vendedorId, grupo.vendedorNombre)}
                                    variant='outlined'
                                    size="small"
                                    sx={{
                                        color: '#e67e22',
                                        borderColor: '#e67e22',
                                        textTransform: 'none',
                                        '&:hover': {
                                            borderColor: '#d35400',
                                            backgroundColor: 'rgba(230, 126, 34, 0.04)',
                                        }
                                    }}
                                >
                                    Eliminar vendedor
                                </Button>
                            </div>

                            <div className="productos_en_carrito">
                                {grupo.productos.map((producto, index) => (
                                    <div key={producto._id} className="producto_carrito">
                                        <img
                                            src={producto.fotos?.[0]}
                                            alt={producto.titulo}
                                            className="imagen_producto_carrito"
                                        />
                                        <div className="info_y_eliminar">
                                            <div className="detalles_producto_carrito">
                                                <h3 className="titulo_producto_carrito">{producto.titulo}</h3>
                                                <span className="precio_producto_carrito">
                                                    ${producto.precio.toLocaleString('es-AR')} {producto.moneda}
                                                </span>
                                                <ButtonGroup className="botones_cantidad" variant="outlined" aria-label="outlined button group">
                                                    <Button
                                                        size="small"
                                                        variant="outlined"
                                                        onClick={() => restarDelCarrito(producto._id)}
                                                        disabled={producto.cantidad === 1}
                                                    >
                                                        -
                                                    </Button>
                                                    <Button disabled>{producto.cantidad}</Button>
                                                    <Button onClick={() => sumarAlCarrito(producto)}>+</Button>
                                                </ButtonGroup>
                                            </div>
                                            <div className="boton_eliminar">
                                                <Button
                                                    onClick={() => eliminarDelCarrito(producto)}
                                                    variant="contained"
                                                    sx={{
                                                        backgroundColor: '#fb3232b0',
                                                        color: 'white',
                                                        textTransform: 'none',
                                                        '&:hover': {
                                                            backgroundColor: '#c92a2a',
                                                        }
                                                    }}
                                                >
                                                    Eliminar
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Subtotal y botón de compra por vendedor */}
                            <div className="vendedor_footer">
                                <div className="subtotal_vendedor">
                                    <span className="subtotal_texto">Subtotal {grupo.vendedorNombre}:</span>
                                    <span className="subtotal_valor">
                                        ${grupo.subtotal.toLocaleString('es-AR')}
                                    </span>
                                </div>
                                <Button
                                    onClick={() => finalizarCompraPorVendedor(
                                        grupo.vendedorId, 
                                    )}
                                    variant='contained'
                                    sx={{
                                        backgroundColor: '#28af60',
                                        color: 'white',
                                        textTransform: 'none',
                                        marginTop: '1rem',
                                        '&:hover': {
                                            backgroundColor: 'rgba(29, 117, 66, 1)',
                                        }
                                    }}
                                >
                                    Comprar a {grupo.vendedorNombre}
                                </Button>
                            </div>
                        </div>
                    ))}

                    {/* Sección de total general */}
                    <div className="seccion_total_general">
                        <Button 
                            onClick={() => confirmarLimpiarCarrito()}
                            variant='contained'
                            sx={{
                                backgroundColor: '#e67e22',
                                color: 'white',
                                textTransform: 'none',
                                '&:hover': {
                                    backgroundColor: '#d35400',
                                }
                            }}
                        >
                            Vaciar todo el carrito
                        </Button>

                        <div className="total_carrito">
                            <h3 className="total_texto">Total General:</h3>
                            <span className="total_valor">
                                ${obtenerTotal().toLocaleString('es-AR')}
                            </span>
                        </div>

                        <Button 
                            onClick={() => finalizarCompra()}
                            variant='contained'
                            sx={{
                                backgroundColor: '#28af60',
                                color: 'white',
                                textTransform: 'none',
                                fontSize: '1.1rem',
                                padding: '0.8rem',
                                '&:hover': {
                                    backgroundColor: 'rgba(29, 117, 66, 1)',
                                }
                            }}
                        >
                            Comprar Todo
                        </Button>
                    </div>
                </div>
            )}
            <ModalReutilizable
                show={showWarning}
                onClose={() => setShowWarning(false)}
                type={modalConfig.type}
                title={modalConfig.title}
                message = {modalConfig.message}
                actions={modalConfig.actions}
            />
        </div>
    );
};

export default Carrito;