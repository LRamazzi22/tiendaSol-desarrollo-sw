import React, { createContext, useState, useContext } from 'react';

const CarritoContext = createContext();

export const useCart = () => {
    const context = useContext(CarritoContext);
    if (!context) {
        throw new Error('useCart debe ser usado dentro de un CarritoProvider');
    }
    return context;
};

export const CarritoProvider = ({ children }) => {
    const [carrito, setCarrito] = useState([]);

    const [ vendedorCheckout, setVendedorCheckout] = useState(null);

    const setVendedor = (idVendedor) => {
        setVendedorCheckout(idVendedor);
    };

    const carritoFiltrado = () => {
        if( vendedorCheckout ) 
        {
            const productosPorVendedor = agruparPorVendedor();
            const toRet = productosPorVendedor.filter(p => p.vendedorId === vendedorCheckout )
            setVendedorCheckout(null);
            return toRet;
        }
        else
        {
            return agruparPorVendedor();
        }
    };

    const agregarAlCarrito = (producto, cantidad) => {
        setCarrito(prevCarrito => {
            const itemExistente = prevCarrito.find(item => item._id === producto._id);
            
            if (itemExistente) {
                return prevCarrito.map(item =>
                    item._id === producto._id
                        ? { ...item, cantidad: item.cantidad + cantidad }
                        : item
                );
            } else {
                return [...prevCarrito, { ...producto, cantidad }];
            }
        });
    };

    const sumarAlCarrito = (producto) => {
        setCarrito(prevCarrito => {
            const itemExistente = prevCarrito.find(item => item._id === producto._id);
            if (itemExistente) {
                return prevCarrito.map(item =>
                    item._id === producto._id
                        ? { ...item, cantidad: item.cantidad + 1 }
                        : item
                );
            } else {
                return [...prevCarrito, { ...producto, cantidad: 1 }];
            }
        });
    };

    const restarDelCarrito = (productoId) => {
        setCarrito(prevCarrito => {
            const itemExistente = prevCarrito.find(item => item._id === productoId);

            if (itemExistente.cantidad === 1) {
                return prevCarrito.filter(item => item._id !== productoId);
            } else {
                return prevCarrito.map(item =>
                    item._id === productoId
                        ? { ...item, cantidad: item.cantidad - 1 }
                        : item
                );
            }
        });
    };

    const eliminarDelCarrito = (producto) => {
        setCarrito(prevCarrito => {
            return prevCarrito.filter(item => item._id !== producto._id);
        });
    };

    const agruparPorVendedor = () => {
        const grupos = {};
        
        carrito.forEach(producto => {
            const vendedorId = producto.vendedor?.toString() || 'sin-vendedor';
            const vendedorNombre = producto.nombreVendedor || 'Vendedor desconocido';
            
            if (!grupos[vendedorId]) {
                grupos[vendedorId] = {
                    vendedorId,
                    vendedorNombre,
                    productos: [],
                    subtotal: 0
                };
            }
            
            grupos[vendedorId].productos.push(producto);
            grupos[vendedorId].subtotal += producto.precio * producto.cantidad;
        });
        
        return Object.values(grupos);
    };

    const limpiarCarritoPorVendedor = (vendedorId) => {
        setCarrito(prevCarrito => 
            prevCarrito.filter(item => item.vendedor?.toString() !== vendedorId)
        );
    };

    const obtenerVendedor = () => {
        return carrito[0]?.nombreVendedor;
    };

    const limpiarCarrito = () => {
        setCarrito([]);
    };

    const obtenerTotal = () => {
        return carrito.reduce((total, producto) => total + producto.precio * producto.cantidad, 0);
    };

    const value = {
        carrito,
        sumarAlCarrito,
        agregarAlCarrito,
        restarDelCarrito,
        limpiarCarrito,
        eliminarDelCarrito,
        obtenerVendedor,
        agruparPorVendedor,
        limpiarCarritoPorVendedor,
        obtenerTotal,
        carritoFiltrado,
        setVendedor
    };

    return (
        <CarritoContext.Provider value={value}>
            {children}
        </CarritoContext.Provider>
    );


   
}

