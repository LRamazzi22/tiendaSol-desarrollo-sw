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

    const agregarAlCarrito = (producto, cantidad) => {
        setCarrito(prevCarrito => {
        // Buscamos si el producto (por su id) ya está en el carrito
        const itemExistente = prevCarrito.find(item => item.id === producto._id);
        console.log(carrito);
        if (itemExistente) {
            // Si existe: Devolvemos un NUEVO array usando .map()
            return prevCarrito.map(item =>
                item._id === producto._id
                    // Creamos un objeto nuevo para el item que coincide, sumando 1 a su cantidad
                    ? { ...item, cantidad: item.cantidad + 1 }
                    // Los demás items los devolvemos tal cual
                    : item
            );
        } else {
            // Si no existe, lo agregamos al array con cantidad 1
            return [...prevCarrito, { ...producto, cantidad }];
        }
        });
    };

    const sumarAlCarrito = (producto) => {
        setCarrito(prevCarrito => {
            // Buscamos si el producto (por su _id) ya está en el carrito
            const itemExistente = prevCarrito.find(item => item._id === producto._id);
            if (itemExistente) {
                return prevCarrito.map(item =>
                    item._id === producto._id
                        // Creamos un objeto nuevo para el item, sumando 1 a su cantidad
                        ? { ...item, cantidad: item.cantidad + 1 }
                        // Los demás items los devolvemos tal cual
                        : item
                );
            } else {
                return [...prevCarrito, { ...producto, cantidad: 1 }];
            }
        });
    };

    const restarDelCarrito = (productoId) => {
        setCarrito(prevCarrito => {
        const itemExistente = prevCarrito.find(item => item.id === productoId);

        if (itemExistente.cantidad === 1) {
            return prevCarrito.filter(item => item.id !== productoId);
        } else {
            return prevCarrito.map(item =>
            item.id === productoId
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

    const obtenerVendedor = () => {
        return carrito[0]?.nombreVendedor;
    }

    const verificarVendedor = (vendedor) => {
        if( carrito.length === 0 ) return true;
        return carrito[0]?.vendedor.toString() == vendedor;
    }

    const limpiarCarrito = () => {
        setCarrito([]);
    }

    const value = {
        carrito,
        sumarAlCarrito,
        agregarAlCarrito,
        restarDelCarrito,
        limpiarCarrito,
        eliminarDelCarrito,
        verificarVendedor,
        obtenerVendedor
    };

    return (
        <CarritoContext.Provider value={value}>
            {children}
        </CarritoContext.Provider>
    );
}