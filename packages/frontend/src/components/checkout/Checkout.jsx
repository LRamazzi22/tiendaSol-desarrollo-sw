import React, { useEffect, useState } from "react"
import { Navigate, useLocation, useNavigate } from "react-router-dom"
import { useCart } from "../context/CarritoContext";
import { Button } from "@mui/material";
import "./Checkout.css";

const Checkout = () => {
  const navigate = useNavigate();

  // Estado para el formulario
  const [direccion, setDireccion] = useState("");
  const [codigoPostal, setCodigoPostal] = useState("");
  const [provincia, setProvincia] = useState("");

  const provincias = [
    "Buenos Aires", "Catamarca", "Chaco", "Chubut", "Córdoba", "Corrientes",
    "Entre Ríos", "Formosa", "Jujuy", "La Pampa", "La Rioja", "Mendoza",
    "Misiones", "Neuquén", "Río Negro", "Salta", "San Juan", "San Luis",
    "Santa Cruz", "Santa Fe", "Santiago del Estero", "Tierra del Fuego",
    "Tucumán", "Ciudad Autónoma de Buenos Aires"
  ];

  // datos del carrito
  const { 
          carritoFiltrado
  } = useCart();

  const [productosFinal, setProductosFinal] = useState([]);

  // Verificamos que haya entrado desde el carrito
  const calcularTotalCheckout = () => {
    const precios = productosFinal.map(p => p.subtotal);
    return precios.reduce((acumulador, valorActual) => { return acumulador + valorActual}, 0);
  }

  const location = useLocation();
  const valorIngreso = location.state?.desdeCarrito;

  useEffect(() => { 
      const productosCalculados = carritoFiltrado(); // Seteamo
      setProductosFinal(productosCalculados);

      const puedeAcceder = valorIngreso && (productosCalculados.length > 0);
      if( !puedeAcceder )
      {
        navigate("/carrito");
      }
    },  
  []);

  const realizarPedido = () => {
    return null; // a definir
  }

  console.log("A continuación mostramos los productos finales");
  console.log(productosFinal);

  return (
    <>
      <h1 className="finalizar_compra">
          Ya casi estamos...
      </h1>
      <div className="pantalla_general">
        <div className="producto_contenido">
                      {productosFinal.map((grupo, grupoIndex) =>  (
                          <div key={grupo.vendedorId} className="grupo_vendedor">
                            <div className="nombre_vendedor">
                              <h3 className="texto_nombreVendedor">
                                Productos de: {grupo.vendedorNombre}
                              </h3>
                            </div>

                            <div className="productos_en_carrito">
                                {grupo.productos.map((producto, index) => (
                                    <div key={producto._id} className="producto_carrito">
                                      <img 
                                        src={producto.fotos?.[0]}
                                        alt={producto.titulo}
                                        className="imagen_producto"
                                      />

                                      <div className="detalles_producto">
                                        <span className="nombre_producto"> {producto.titulo} </span>
                                        <span className="cantidad_producto"> {producto.cantidad} </span>
                                      </div>
                                      <div className="precio">
                                        <p className="precio_final">
                                          ${(producto.precio * producto.cantidad).toLocaleString('es-AR')}
                                        </p>
                                        <p className="precio_unitario">
                                          (${producto.precio.toFixed(2).toLocaleString('es-AR')} c/u)
                                        </p>
                                      </div>
                                    </div>
                                ))}
                              <div className="subtotal_vendedor">
                               <div className="precio_vendedor">
                                   Subtotal de {grupo.vendedorNombre}:${grupo.subtotal.toLocaleString('es-AR')}
                               </div> 
                              </div> 
                            </div>
                          </div>
                        ))
                      }
        </div>
        <div className = "formulario_final">
          <h2 className="texto_envio">
            Datos de Envío
          </h2>

          <form className="formulario_posta">
            <div className="campo_direccion">
              <label>
                Dirección
              </label>
              <input className="input_direccion"
                type="text"
                id="direccion"
                value={direccion}
                onChange={(e) => setDireccion(e.target.value)}
                required
                placeholder="Calle XXXXXX, altura YYYY"
              />
            </div>

            <div className="campo_codigo_postal">
              <label>
                Codigo Postal
              </label>
              <input className="input_codigo_postal"
                type="number"
                min={1000}
                max={9999}
                step="1"
                id="codigoPostal"
                value={codigoPostal}
                onChange={(e) => setCodigoPostal(e.target.value)}
                required
                placeholder="1234"
              />
            </div>

            <div className="campo_provincia">
              <label>
                Provincia
              </label>
              <select className="input_provincia"
                id="provincia"
                value={provincia}
                onChange={(e) => setProvincia(e.target.value)}
                required
              >
                <option value="">
                  Selecciona una provincia
                </option>
                {provincias.map((prov,i) => 
                    (
                      <option key={i} value={prov}>
                        {prov}
                      </option>
                    )
                  )
                }
              </select>
            </div>

            <div className="total">
              <div className="total_text">
                <span>Total del pedido </span>
                <span>${calcularTotalCheckout().toLocaleString('es-AR')}</span> 
              </div>
            </div>

            <Button
              type="submit"
              onClick={() => realizarPedido()}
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
                Confirmar pedido
            </Button>        
          </form>
        </div> 
      </div>
    </>
  )
}

export default Checkout
