import React, { useEffect, useState } from "react"
import { Navigate, useLocation, useNavigate } from "react-router-dom"
import { useCart } from "../context/CarritoContext";
import { Alert, Button, CircularProgress } from "@mui/material";
import "./Checkout.css";
import { useSesion } from "../context/SesionContext";
import { crearPedido } from "../../api/pedidoApi";
import ModalReutilizable from "../modalReutilizable/ModalReutilizable";

const Checkout = () => {
  const navigate = useNavigate();

  // Estado para el formulario
  const [calle, setcalle] = useState("");
  const [codigoPostal, setCodigoPostal] = useState("");
  const [provincia, setProvincia] = useState("");
  const [altura, setAltura] = useState("");
  const [departamento, setDepartamento] = useState("");
  const [ciudad, setCiudad] = useState("");

  // Constantes de las provincias
  const provincias = [
    "Buenos Aires", "Catamarca", "Chaco", "Chubut", "Córdoba", "Corrientes",
    "Entre Ríos", "Formosa", "Jujuy", "La Pampa", "La Rioja", "Mendoza",
    "Misiones", "Neuquén", "Río Negro", "Salta", "San Juan", "San Luis",
    "Santa Cruz", "Santa Fe", "Santiago del Estero", "Tierra del Fuego",
    "Tucumán", "Ciudad Autónoma de Buenos Aires"
  ];

  // Datos de feedback
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null)

  // datos del usuario
  const { usuario } = useSesion();

  // datos asociados al modal
  const [showModal, setShowModal] = useState(false);
  const [modalConfig, setModalConfig] = useState({
    type: "warning",
        title: "",
        message:"",
        actions: [],
        extraMessage: null
  });

  // datos del carrito
  const { 
          carritoFiltrado,
          limpiarCarritoPorVendedor,
          convertirValor
  } = useCart();

  const [productosFinal, setProductosFinal] = useState([]);

  // Verificamos que haya entrado desde el carrito
  const calcularTotalCheckout = () => {
    console.log("CÓMO SE VE VALOR PRODUCTOS FINAL")
    console.log(productosFinal);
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
    }, []);


  const enviarMensajeConfirmacion = () => {
    if( !calle || !codigoPostal || !provincia || !altura || !ciudad)
    {
      setError("¡Por favor, completa todos los datos de envío!");
      return;
    }
    
    setModalConfig({
            type: "info",
            title: "Por favor, confirma tus datos",
            message: `Tu dirección es esta:`,
            actions: [
                {
                    label: "Confirmar",
                    onClick: () => {
                        enviarPedido()
                        setShowModal(false);
                    },
                    variant:"success"
                },
                {
                    label: "Cancelar",
                    onClick: () => setShowModal(false),
                    variant:"danger"
                }    
            ],
            extraMessage: (
              <div>
                  <ul>
                  <li><strong>Calle:</strong> {calle}</li>
                  <li><strong>Altura:</strong> {altura}</li>
                  <li><strong>Departamento:</strong> {departamento || "—"}</li>
                  <li><strong>Código Postal:</strong> {codigoPostal}</li>
                  <li><strong>Ciudad:</strong> {ciudad}</li>
                  <li><strong>Provincia:</strong> {provincia}</li>
                </ul>
              </div>
              )
        });
        setShowModal(true);
  }

  const enviarPedido = async () => {

    setLoading(true);
    setError(null);

    try{
        // Tenemos dos casos posibles
        // Crear un único pedido
        // Empecemos probando un único pedido, luego lo extendemos a n
        for( const productosPorVendedor of productosFinal)
        {
          const items = productosPorVendedor.productos.map(p => ({
            idProducto: p._id,
            precioActual: convertirValor(p), 
            cantidad: p.cantidad
          }) );

          const pedido = {
            compradorId: usuario.id,
            calle: calle,
            altura: altura,
            departamento: departamento || 0,
            codigoPostal: codigoPostal,
            ciudad: ciudad,
            provincia: provincia,
            pais: "argentina", //De momento es un valor fijo y hardcodeado, ya que solo consideremos Argentina
            monedaCodigo: "PESO_ARG", //Harcodeado de momento también
            items: items 
          }
          console.log(pedido);

          const response = await crearPedido(pedido);
          limpiarCarritoPorVendedor(productosPorVendedor.vendedorId)
        }
        setLoading(false);
        navigate("/", {
          replace: true,
          state: {
            pedidoExitoso: true,
            mensaje: "¡Tu pedido fue generado con éxito!"
          }
        })
    } catch(err){
      setLoading(false);
      console.error("Ha ocurrido un error al crear el pedido", err);

      if (err.response && err.response.data && err.response.data.message) {
          setError(err.response.data.message); 
      } else {
          setError("Lo sentimos, ha ocurrido un error al crear tu pedido. Intentalo de nuevo más tarde.");
      }
    }
  }

  const calcularSubtotal = (producto) => {
    return producto.cantidad * convertirValor(producto);
  }

  

  const handleSubmit = (e) => {
      e.preventDefault(); 
      enviarMensajeConfirmacion(); 
  };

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
                                          ${(calcularSubtotal(producto)).toLocaleString('es-AR')}
                                        </p>
                                        <p className="precio_unitario">
                                          (${producto.moneda} ${producto.precio.toFixed(2).toLocaleString('es-AR')} c/u (precios convertidos a pesos argentinos))
                                        </p>
                                      </div>
                                    </div>
                                ))}
                              <div className="subtotal_vendedor">
                               <div className="precio_vendedor">
                                   Subtotal de {grupo.vendedorNombre}: ${grupo.subtotal.toLocaleString('es-AR')}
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

          <form className="formulario_posta" onSubmit={handleSubmit}>
            <div className="campo_calle">
              <label>
                Calle
              </label>
              <input className="input_calle"
                type="text"
                id="calle"
                value={calle}
                onChange={(e) => setcalle(e.target.value)}
                required
                placeholder="Avenida Siempreviva"
              />
            </div>

            <div className="campos_pequenios">

              <div className="campo_altura">
                <label>
                  Altura
                </label>
                <input className="input_altura"
                  type="number"
                  min="0"
                  id="altura"
                  value={altura}
                  onChange={(e) => setAltura(e.target.value)}
                  required
                  placeholder="742"
                />
              </div>

              <div className="campo_departamento">
                <label>
                  Departamento
                </label>
                <input 
                  className="input_departamento"
                  type="text"
                  id="departamento"
                  value={departamento}
                  onChange={(e) => {
                    const valor = e.target.value.toUpperCase();
                    if (/^\d*[A-Z]?$/.test(valor)) {
                      setDepartamento(valor);
                    }
                  }}
                  placeholder="1A"
                  maxLength="4" 
                />
              </div>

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

            <div className="campo_ciudad">
              <label>
                Ciudad
              </label>
              <input className="input_ciudad"
                type="text"
                id="ciudad"
                value={ciudad}
                onChange={(e) => setCiudad(e.target.value)}
                required
                placeholder="Springfield"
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

            {error && (
                <Alert severity="error" sx={{ mb: 2 }}>
                    {error}
                </Alert>
            )}

            <Button
              type="submit"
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
                {loading ? <CircularProgress size={24} color="inherit" /> : 'Confirmar pedido'}
            </Button>        
          </form>
        </div> 
      </div>

      <ModalReutilizable
        show={showModal}
        onClose={() => setShowModal(false)}
        type={modalConfig.type}
        title={modalConfig.title}
        message = {modalConfig.message}
        actions={modalConfig.actions}
        extraMessage={modalConfig.extraMessage}
      />

    </>
  )
}

export default Checkout
