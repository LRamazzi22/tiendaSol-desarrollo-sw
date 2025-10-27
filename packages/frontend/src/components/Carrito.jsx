import React from 'react'
import { useCart } from './context/CarritoContext.jsx';
import { useState } from 'react';
import Button from '@mui/material/Button';
import { ButtonGroup } from '@mui/material';
import './Carrito.css'

const Carrito = () => {
    const { sumarAlCarrito, restarDelCarrito, eliminarDelCarrito, limpiarCarrito, obtenerVendedor } = useCart();
    const { carrito: productos_carrito } = useCart();

    const inicializarCampo = () => {
        return {
            valor: '',
            requerido: true,
        }
    }

    const inicializarCampos = () => ({
        calle: inicializarCampo(),
        altura: inicializarCampo(),
        piso: inicializarCampo(),
        departamento: inicializarCampo(),
        codigoPostal: inicializarCampo(),
        ciudad: inicializarCampo(),
        provincia: inicializarCampo(),
        pais: inicializarCampo(),
        lat: inicializarCampo(),
        lon: inicializarCampo(),
    })

    const [campos, setCampos] = useState(inicializarCampos());

    const valorDe = (nombreCampo) => {
        return campos[nombreCampo].valor;
    }
  
    const setValorDe = (nombreCampo, valor) => {
        setCampos({
            ...campos,
            [nombreCampo]: {
                ...campos[nombreCampo],
                valor: valor
            }
        });
    }

    const camposCompletos = Object.values(campos).every(campo => !campo.requerido || campo.valor.trim() !== '');

    const vaciarCampos = () => {
        setCampos(inicializarCampos());
    }
    
    const confirmarLimpiarCarrito = () => {
        const confirmar = window.confirm('¿Estás seguro de que querés vaciar el carrito?');
        if (confirmar) {
            limpiarCarrito();
        }
    };

    const finalizarCompra = () => {
        const confirmar = window.confirm('¿Confirmar compra?');
        if( confirmar ){
            alert('Compra realizada con éxito!'); 
            limpiarCarrito();
        }
    }

    return (
    <div className="carrito_container">
      <h2 className="carrito_titulo">Carrito de Compras</h2>
      <p className="carrito_subtitulo">Aquí puedes ver los productos que has agregado a tu carrito.</p>
        {productos_carrito.length === 0 ? (
            <p className="text_sin_productos">No hay productos en el carrito.</p>
        ) : (
            <div className="carrito_contenido">
                <div className="productos_en_carrito">
                    <span className="vendedor_nombre"> Productos de: {obtenerVendedor()}</span>
                    {productos_carrito.map((producto, index) => (
                    <div key={index} className="producto_carrito">
                        <img
                            src={producto.fotos?.[0]}
                            alt={producto.titulo}
                            className="imagen_producto_carrito"
                        />
                        <div className="info_y_eliminar">
                            <div className="detalles_producto_carrito">
                                <h3 className="titulo_producto_carrito">{producto.titulo}</h3>
                                <span className="precio_producto_carrito">${producto.precio.toLocaleString('es-AR')} {producto.moneda}</span>
                                <ButtonGroup className="botones_cantidad" variant="outlined" aria-label="outlined button group">
                                <Button
                                    size="small"
                                    variant="outlined"
                                    onClick={() => restarDelCarrito(producto.id)}
                                    disabled={producto.cantidad === 1} // <-- ¡AÑADE ESTO!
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
                                        backgroundColor: '#c92a2a', // más intenso al pasar el mouse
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
                <Button onClick={() => confirmarLimpiarCarrito()}
                        variant='contained'
                        sx={{
                                backgroundColor: '#e67e22',
                                color: 'white',
                                textTransform: 'none',
                                '&:hover': {
                                backgroundColor: '#d35400', // más intenso al pasar el mouse
                                }
                        }}>
                    Limpiar carrito
                </Button>
                <div className="total_carrito">
                    <h3 className="total_texto">Total: </h3>
                    <span className="total_valor">
                        ${productos_carrito.reduce((total, producto) => total + producto.precio * producto.cantidad, 0).toLocaleString('es-AR')} 
                    </span>
                </div>
                <Button onClick={() => finalizarCompra()}
                        variant='contained'
                        sx={{
                                backgroundColor: '#28af60',
                                color: 'white',
                                textTransform: 'none',
                                '&:hover': {
                                backgroundColor: 'rgba(29, 117, 66, 1)', // más intenso al pasar el mouse
                                }
                        }}>
                    Comprar
                </Button>
            </div>
        )}
    </div>
  )
}

export default Carrito
