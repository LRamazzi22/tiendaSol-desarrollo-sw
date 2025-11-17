import { useEffect, useState } from "react";
import { fetchOneProducto } from "../../api/productoApi"
import { useNavigate, useParams } from "react-router-dom";
import { useSesion } from "../context/SesionContext";
import ProductoDetailSkeleton from "../../productoDetail/productoDetailSkeleton";
import { getCategorias, crearCategoria } from "../../api/productoApi";
import { Alert, Button, ButtonGroup, CircularProgress, FormControl, IconButton, InputAdornment, InputLabel, MenuItem, OutlinedInput, Select, TextField, Typography } from "@mui/material";
import { Add, Category, Delete, Image } from "@mui/icons-material";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faX } from '@fortawesome/free-solid-svg-icons';
import { getImage } from '../../api/mediaApi'; // (Ajustá la ruta si es necesario)
import "./EditarProducto.css";
import ModalReutilizable from "../modalReutilizable/ModalReutilizable.jsx";
import { modificarStockProducto, modificarDatosProducto, eliminarCategoria, agregarCategoria, eliminarImagenProducto, agregarImagenProducto, eliminarProductoBack } from "../../api/productoApi.js"

const EditarProducto = () => {
    // Variables relacionadas con las gestión del producto
    const [titulo, setTitulo] = useState("");
    const [descripcion, setDescripcion] = useState("");
    const [precio, setPrecio] = useState("");
    const [stock, setStock] = useState(0);
    const [form, setForm] = useState({ categorias: [] })
    const [archivos, setArchivos] = useState([]);
    const [previewImagenes, setPreviewImagenes] = useState([])

    // Variables de uso general
    const { id } = useParams();
    const [loadingProducto, setLoadingProducto] = useState(false);
    const [producto, setProducto] = useState({});
    const [error, setError] = useState(false);
    const [errorCargaProducto, setErrorCargaProducto] = useState(false);
    const navigate = useNavigate();
    const [categoriasDisponibles, setCategoriasDisponibles] = useState([]);
    const [categoriaSeleccionada, setCategoriaSeleccionada] = useState("");
    const [nuevaCategoria, setNuevaCategoria] = useState("");
    const [cargandoCategorias, setCargandoCategorias] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [modalConfig, setModalConfig] = useState({type: "warning",
        title: "",
        message:"",
        actions: [],
        extraMessage: null}
    )
    const [loading, setLoading] = useState(false);
    

    // verificamos que el usuario sea dueño del producto
    const { usuario, tieneRol, estaAutenticado } = useSesion();
    const userId = usuario?.id || usuario?.sub;


    const cargarCategorias = async () => {
        try {
            const categorias = await getCategorias();
            setCategoriasDisponibles(categorias);
            } catch (err) {
            console.error("Error al cargar categorías:", err);
            setError("Error al cargar las categorías disponibles.");
        } finally {
            setCargandoCategorias(false);
        }
    };

    useEffect(() => {
        
        cargarCategorias();
    }, []);
    
    useEffect(() => {
        cargarProductoPrincipal();
    }, [id]); 

    const cargarProductoPrincipal = async () => {
            setLoadingProducto(true);
            setErrorCargaProducto(null);
            try {
                const data = await fetchOneProducto(id);
                if (!data) {
                    setErrorCargaProducto("Producto no encontrado");
                    return;
                } 
                if (data.fotos && data.fotos.length > 0) {
                    data.fotos = data.fotos.map(path => getImage(path));
                }
                setProducto(data);
                setTitulo(data.titulo);
                setPrecio(data.precio)
                setDescripcion(data.descripcion);
                setStock(data.stock);
                console.log(data);
                const productoPropioValue = data.vendedor === userId;
                if( !productoPropioValue )
                {
                    navigate(`/productos/${id}`); // De no ser dueño, lo echamos al producto normal -> POR EL MOMENTO LO DEJAMOS ASÍ, MÁS ADELANTE PODEMOS DEJAR UN AVISO ESPECÍFICO
                }
            } catch (err) {
                console.error("Error cargando producto:", err);
                setErrorCargaProducto("No se pudo cargar el producto.");
            } finally {
                setLoadingProducto(false); 
            }
    };
    
    if (errorCargaProducto) {
        return (
            <div className="producto-detail-container">
                <div className="producto-header">
                    <h1>{error}</h1>
                    <p>Lo sentimos, no pudimos cargar la información. Inténtalo de nuevo.</p>
                </div>
            </div>
        );
    }   

    if (loadingProducto) {
        return <ProductoDetailSkeleton />;
    }

    const handleCrearNuevaCategoria = async () => {
        if (!nuevaCategoria.trim()) return;

        // Validación sin normalizar
        const yaExiste = categoriasDisponibles.some(
            cat => cat.nombre === nuevaCategoria
        );
        if (yaExiste) {
            setError("La categoría ya existe.");
            return;
        }

        try {
            console.log(nuevaCategoria);
            const categoria = await crearCategoria(nuevaCategoria);
            setCategoriasDisponibles([...categoriasDisponibles, categoria]);
            setForm({
                ...form,
                categorias: [...(form.categorias || []), categoria.nombre]
            });
            setNuevaCategoria("");
            await cargarCategorias();
            setError("");
        } catch (err) {
            setError("Error al crear la categoría. Puede que ya exista.");
        }
    };  

   const handleDescripcionChange = (e) => {
        setDescripcion(e.target.value);
        const textarea = e.target;
        textarea.style.height = 'auto'; 
        textarea.style.height = `${textarea.scrollHeight}px`; 
    };

    const handleAgregarCategoria = (nombreCategoria) => {
        if( producto.categorias.some(c => c.nombre === nombreCategoria) )
        {
            setError("¡El producto ya tiene esta categoria!");
            return; 
        }
        
        setModalConfig({
            type: "info",
            title: "¿Está seguro de agregar la categoría?",
            message: `Se agregará la categoría: ${nombreCategoria} `,
            actions: [
                {
                    label: "Confirmar",
                    onClick: () => {
                        confirmarAgregarCategoria(nombreCategoria);
                        setShowModal(false);
                    },
                    variant:"success"
                },
                {
                    label: "Cancelar",
                    onClick: () => {
                        setShowModal(false);
                    },
                    variant:"danger"
                }
            ]
        })
        setShowModal(true);
    };


    const confirmarAgregarCategoria = async (nombreCategoria) => {
        setLoading(true);
        setError(null);

        try{
            const response = await agregarCategoria(id, nombreCategoria);
            setLoading(false);
            setModalConfig({
                type: "success",
                title: "La categoría ha sido añadida exitosamente.",
                message: `La categoría ha sido añadida exitosamente. ¡Ya puedes verlo reflejado en tu producto!`,
                actions: [
                    {
                        label: "Entendido",
                        onClick: () => {
                            setShowModal(false);
                        },
                        variant:"success"
                    },
                ]
            })
            setShowModal(true);
            await cargarProductoPrincipal();
            await cargarCategorias()
        } catch(err) {
            setLoading(false);
            console.error("Ha ocurrido un error al agregar la categoría", err);
            if (err.response && err.response.data && err.response.data.message) {
                setError(err.response.data.message); 
            } else {
                setError("Lo sentimos, ha ocurrido un a la hora de agregar la categoría. Intentelo más tarde.");
            }
        }
    }

    const handleArchivoChange = (e) => {
        const nuevosArchivos = Array.from(e.target.files);
        
        if (archivos.length + nuevosArchivos.length > 10) {
            setError("Máximo 10 imágenes permitidas.");
            return;
        }

        const archivosInvalidos = nuevosArchivos.filter((archivo) => archivo.size > 5 * 1024 * 1024);
        if (archivosInvalidos.length > 0) {
            setError("Cada imagen debe tener un tamaño máximo de 5MB.");
            return;
        }

        setArchivos([...archivos, ...nuevosArchivos]);

        nuevosArchivos.forEach((archivo) => {
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreviewImagenes((prev) => [...prev, reader.result]);
            };
            reader.readAsDataURL(archivo);
        });
    };

    const handleEliminarImagen = (index) => {
        setArchivos(archivos.filter((_, i) => i !== index));
        setPreviewImagenes(previewImagenes.filter((_, i) => i !== index));
    };

    if (cargandoCategorias) {
        return (
          <div className="crear-producto-container">
            <CircularProgress />
          </div>
        );
      }
    

    const confirmarEliminacion = (nombreCategoria) => {
        setModalConfig({
            type: "warning",
            title: "¿Estás seguro que quieres eliminar la categoría?",
            message: `La categoría es: ${nombreCategoria} `,
            actions: [
                {
                    label: "Confirmar",
                    onClick: () => {
                        eliminacionDeCategoria(nombreCategoria);
                        setShowModal(false);
                    },
                    variant:"success"
                },
                {
                    label: "Cancelar",
                    onClick: () => setShowModal(false),
                    variant:"danger"
                }    
            ]
        });
        setShowModal(true);
    }

    const eliminacionDeCategoria = async (nombreCategoria) => {
        setLoading(true);
        setError(null);

        try{
            console.log("Categorías ANTES:", producto.categorias);
            console.log("Eliminando categoría:", nombreCategoria);
            const response = await eliminarCategoria(id, nombreCategoria);
            await cargarProductoPrincipal();
            console.log("Categorías DESPUÉS:", producto.categorias);
            setLoading(false);
            setModalConfig({
                type: "success",
                title: "La categoría ha sido eliminada correctamente.",
                message: `La categoría fue eliminada correctamente. ¡Ya puedes verlo reflejado en tu producto!`,
                actions: [
                    {
                        label: "Entendido",
                        onClick: () => {
                            setShowModal(false);
                        },
                        variant:"success"
                    },
                ]
            })
            await cargarProductoPrincipal();
            await cargarCategorias();
            setShowModal(true);
        } catch(err) {
            setLoading(false);
            console.error("Ha ocurrido un error al eliminar la categoría", err);
            if (err.response && err.response.data && err.response.data.message) {
                setError(err.response.data.message); 
            } else {
                setError("Lo sentimos, ha ocurrido un error al eliminar la categoría de su producto. Intentelo más tarde.");
            }
        }
    }

    const eliminarImagenExistente = async (urlImagen) => {
        setModalConfig({
            type: "info",
            title: "¿Estás seguro que quieres modicar la imagen existente?",
            actions: [
                {
                    label: "Confirmar",
                    onClick: () => {
                        console.log(urlImagen);
                        eliminacionImagenExistente(urlImagen);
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
        })
        setShowModal(true);
    };

    const eliminacionImagenExistente = async (urlImagen) => {
        setLoading(true);
        setError(null);
        try {
            await eliminarImagenProducto(id, urlImagen);
            await cargarProductoPrincipal();
        } catch (err) {
            console.error("Ha ocurrido un error al eliminar la imagen del producto", err);
            if (err.response && err.response.data && err.response.data.message) {
                setError(err.response.data.message); 
            } else {
                setError("Lo sentimos, ha ocurrido un error al eliminar la imagen de su producto. Intentalo de nuevo más tarde.");
            }
        } finally {
            setLoading(false);
        }
    }

    // Función para confirmar la subida de imágenes nuevas
    const subirImagenesNuevas = () => {
        if (archivos.length === 0) {
            setError("No hay imágenes nuevas para subir.");
            return;
        }

        setModalConfig({
            type: "info",
            title: "¿Estás seguro que quieres subir las nuevas imágenes?",
            message: `Se subirán ${archivos.length} imagen(es) nueva(s) al producto.`,
            actions: [
                {
                    label: "Confirmar",
                    onClick: () => {
                        confirmarSubidaImagenes();
                        setShowModal(false);
                    },
                    variant: "success"
                },
                {
                    label: "Cancelar",
                    onClick: () => setShowModal(false),
                    variant: "danger"
                }
            ]
        });
        setShowModal(true);
    };

    // Función para ejecutar la subida de imágenes
    const confirmarSubidaImagenes = async () => {
        setLoading(true);
        setError(null);

        try {
            // Subir cada imagen individualmente
            for (const archivo of archivos) {
                await agregarImagenProducto(id, archivo);
            }

            setLoading(false);
            setModalConfig({
                type: "success",
                title: "Las imágenes han sido subidas correctamente.",
                message: `Las imágenes han sido agregadas exitosamente. ¡Ya puedes verlas en tu producto!`,
                actions: [
                    {
                        label: "Entendido",
                        onClick: () => {
                            setShowModal(false);
                        },
                        variant: "success"
                    }
                ]
            });
            
            // Limpiar los archivos y previews después de subir
            setArchivos([]);
            setPreviewImagenes([]);
            
            await cargarProductoPrincipal();
            setShowModal(true);
        } catch (err) {
            setLoading(false);
            console.error("Ha ocurrido un error al subir las imágenes", err);
            if (err.response && err.response.data && err.response.data.message) {
                setError(err.response.data.message);
            } else {
                setError("Lo sentimos, ha ocurrido un error al subir las imágenes de su producto. Inténtalo de nuevo más tarde.");
            }
        }
    };


    const sumarStock = () => {
        setStock(prevStock => prevStock + 1);
    };

    const restarStock = () => {
            setStock(prevStock => {
            if (prevStock > 0) {
                return prevStock - 1;
            }
            return 0;
        });
    };

    const actualizarInformacionGeneral = () => {
        setModalConfig({
            type: "info",
            title: "¿Estás seguro que quieres modicar los datos?",
            message: `Los datos modificados son:`,
            actions: [
                {
                    label: "Confirmar",
                    onClick: () => {
                        aplicarActualizacion();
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
                  {titulo !== producto.titulo && <li>Nuevo título: {titulo}</li>}
                  {descripcion !== producto.descripcion && <li>Nueva descripción: {descripcion}</li>}
                  {precio !== producto.precio && <li>Nuevo precio: {precio}</li>}
                  {stock !== producto.stock && <li>Nuevos stock: {stock}</li>}
                </ul>
              </div>
            )
        })
        setShowModal(true);
    }

    const actualizarEstaDeshabilitado = () => {
        return titulo === producto.titulo && descripcion === producto.descripcion && precio === producto.precio && stock === producto.stock
    }

    const datosModificados = () => {
        return titulo !== producto.titulo || descripcion !== producto.descripcion || precio !== producto.precio || stock !== producto.stock
    }

    const stockModificado = () => {
        return stock !== producto.stock;
    }

    const aplicarActualizacion = async () => {
        setLoading(true);
        setError(null);
        
        try {
            if( datosModificados() )
            {
                console.log("estamos a punto de mandar el id en editarproducto");
                console.log(id);
                const response = await modificarDatosProducto(id, titulo, descripcion, precio);
            }
            if( stockModificado() )
            {
                console.log(stock);
                const response = await modificarStockProducto(id, stock);
            }
            setLoading(false);
            setModalConfig({
                type: "success",
                title: "¨Los datos han sido modificados correctamente.",
                message: `Los datos han sido modificados correctamente. ¡Ya puedes verlo en la pantalla de tu producto!:`,
                actions: [
                    {
                        label: "Entendido",
                        onClick: () => {
                            setShowModal(false);
                        },
                        variant:"success"
                    },
                ]
            })
            await cargarProductoPrincipal();
            setShowModal(true);
        } catch(err) {
            setLoading(false);
            console.error("Ha ocurrido un error al modificar los datos del producto", err);
            if (err.response && err.response.data && err.response.data.message) {
                setError(err.response.data.message); 
            } else {
                setError("Lo sentimos, ha ocurrido un error al modificar los datos de su producto. Intentalo de nuevo más tarde.");
            }
        }
    }

    const eliminarProducto = () => {
        setModalConfig({
            type: "warning",
            title: "¿Estás seguro que quieres eliminar el producto?",
            message: `Esta acción eliminará permanentemente el producto: ${producto.titulo}. Esta acción no se puede deshacer.`,
            actions: [
                {
                    label: "Confirmar",
                    onClick: () => {
                        confirmarEliminacionProducto();
                        setShowModal(false);
                    },
                    variant: "success"
                },
                {
                    label: "Cancelar",
                    onClick: () => setShowModal(false),
                    variant: "danger"
                }
            ]
        });
        setShowModal(true);
    };

    const confirmarEliminacionProducto = async () => {
        setLoading(true);
        setError(null);

        try {
            await eliminarProductoBack(id);
            setLoading(false);
            setModalConfig({
                type: "success",
                title: "El producto ha sido eliminado correctamente.",
                message: `El producto "${producto.titulo}" fue eliminado exitosamente.`,
                actions: [
                    {
                        label: "Entendido",
                        onClick: () => {
                            setShowModal(false);
                            navigate('/'); // O la ruta donde quieras redirigir después de eliminar
                        },
                        variant: "success"
                    }
                ]
            });
            setShowModal(true);
            navigate("/");
        } catch (err) {
            setLoading(false);
            console.error("Ha ocurrido un error al eliminar el producto", err);
            if (err.response && err.response.data && err.response.data.message) {
                setError(err.response.data.message);
            } else {
                setError("Lo sentimos, ha ocurrido un error al eliminar el producto. Inténtalo de nuevo más tarde.");
            }
        }
    };

    return (
        <div className="editar_producto">
            <h2 className="editar_producto_text"> Editar Producto </h2>

            {error && (
                <Alert severity="error" sx={{ mb: 2 }}>
                    {error}
                </Alert>
            )}
            
            <div className="sector_informacion_general">
                <h3>Producto: {id}</h3>
                <div className="detalles">
                    <div className="informacion_general_texto">
                        <h4>Información General</h4>
                    </div>
                    
                    <div className="campo_titulo">
                        <label>
                            Titulo
                        </label>
                        <input className="input_nuevoTitulo"
                            type="text"
                            id="titulo"
                            value={titulo}
                            onChange={(e) => setTitulo(e.target.value)}
                        />

                        <label>
                            Descripción
                        </label>
                        <textarea className="input_nuevaDescripcion"
                            id="descripcion"
                            value={descripcion}
                            onChange={handleDescripcionChange}
                            rows={3}
                        />

                        <label>
                            Precio
                        </label>
                        <input className="input_nuevoPrecio"
                            type="number"
                            min="0"
                            id="precio"
                            value={precio}
                            onChange={(e) => setPrecio(e.target.value)}
                        />

                        <label>
                            Stock
                        </label>
                        <ButtonGroup className="botones_cantidad" variant="outlined" aria-label="outlined button group">
                            <Button
                                size="small"
                                variant="outlined"
                                onClick={() => restarStock()}
                                disabled={stock === 1}
                            >
                                -
                            </Button>
                            <Button disabled>{stock}</Button>
                            <Button onClick={() => sumarStock(producto)}>+</Button>
                        </ButtonGroup>

                        <button className="actualizar_info_general" onClick={() => actualizarInformacionGeneral()} disabled={actualizarEstaDeshabilitado()}>
                            {loading ? (
                            <CircularProgress size={20} color="inherit" />
                            ) : (
                                "Actualizar"
                            )}
                        </button>     
                    </div>
                </div>
            </div>

            <div className="sector_categoria">
                <label>
                    Categorías
                </label>
                <div className="lista_categorias">
                    {producto.categorias?.length > 0 ? (
                        producto.categorias.map((cat, index) => (
                            <span key={index} className="text_categoria">
                                {cat.nombre}          
                                <button
                                    className="btn_borrar_categoria"
                                    onClick={() => confirmarEliminacion(cat.nombre)}
                                >
                                        <FontAwesomeIcon icon={faX} />
                                </button>

                                {index < producto.categorias.length - 1}
                            </span>
                        ))
                    ) : (
                        <span className="text_categoria">Sin categoría</span>
                    )}
                </div>

                <div className="crear-producto-categorias-section">
                            <FormControl fullWidth>
                                <InputLabel id="categoria-label">Añadir nuevas categorías </InputLabel>
                                <Select
                                labelId="categoria-label"
                                value={categoriaSeleccionada}
                                onChange={(e) => setCategoriaSeleccionada(e.target.value)}
                                input={<OutlinedInput label="Categoría" />}
                                startAdornment={
                                    <InputAdornment position="start">
                                    <Category color="primary" sx={{ ml: 1 }} />
                                    </InputAdornment>
                                }
                                >
                                {categoriasDisponibles.map((categoria) => (
                                    <MenuItem key={categoria._id || categoria.id} value={categoria.nombre}>
                                    {categoria.nombre}
                                    </MenuItem>
                                ))}
                                </Select>
                            </FormControl>
                            <Button
                                variant="outlined"
                                startIcon={<Add />}
                                onClick={() => handleAgregarCategoria(categoriaSeleccionada)}
                                disabled={!categoriaSeleccionada}
                                sx={{ mt: 1 }}
                            >
                                Agregar Categoría
                            </Button>
                            
                            <div className="crear-producto-nueva-categoria">
                                <TextField
                                fullWidth
                                label="Crear nueva categoría"
                                value={nuevaCategoria}
                                onChange={(e) => setNuevaCategoria(e.target.value)}
                                size="small"
                                />
                                <Button
                                variant="outlined"
                                onClick={handleCrearNuevaCategoria}
                                disabled={!nuevaCategoria.trim()}
                                >
                                Crear
                                </Button>
                    </div>
                </div>
            </div>

            <div className="sector_imagenes">
            <label>
                Imágenes
            </label>
                <div className="multimedia">
                    {/* IMÁGENES ACTUALES DEL PRODUCTO */}
                    <div className="imagenes_actuales">
                        {producto.fotos?.length > 0 ? (
                            producto.fotos.map((foto, index) => (
                                <div key={`actual-${index}`} className="imagen">
                                    <img
                                        src={foto}
                                        alt={`${producto.titulo} ${index + 1}`}
                                        className="imagen_producto_carrito"
                                    />
                                    <button
                                        className="btn_borrar_categoria"
                                        onClick={() => eliminarImagenExistente(foto)}
                                    >
                                        <FontAwesomeIcon icon={faX} />
                                    </button>
                                </div>
                            ))
                        ) : (
                            <span className="text_sin_imagenes">No hay imágenes actuales</span>
                        )}
                    </div>

                    {/* SECCIÓN PARA AGREGAR NUEVAS IMÁGENES */}
                    <div className="crear-producto-imagenes-section">
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                            Imágenes del producto (máximo 10, 5MB cada una)
                        </Typography>
                        <Button variant="outlined" component="label" startIcon={<Image />}>
                            Agregar nueva imagen
                            <input type="file" hidden multiple accept="image/*" onChange={handleArchivoChange} />
                        </Button>
                        
                        {/* PREVIEWS DE NUEVAS IMÁGENES */}
                        {previewImagenes.length > 0 && (
                            <div className="crear-producto-imagenes-grid">
                                {previewImagenes.map((preview, index) => (
                                    <div key={`preview-${index}`} className="imagen">
                                        <img 
                                            src={preview} 
                                            alt={`Preview ${index + 1}`}
                                            className="imagen_producto_carrito"
                                        />
                                        <button
                                            className="btn_borrar_categoria"
                                            onClick={() => handleEliminarImagen(index)}
                                        >
                                            <FontAwesomeIcon icon={faX} />
                                        </button>
                                    </div>
                                ))}
                                <button 
                                    className="actualizar_info_general" 
                                    onClick={subirImagenesNuevas}
                                    disabled={loading}
                                >
                                    {loading ? (
                                        <CircularProgress size={20} color="inherit" />
                                    ) : (
                                        "Subir Imágenes"
                                    )}
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <div className="sector_eliminar_producto">
                <button className="boton_eliminar_producto" onClick={() => eliminarProducto() }>
                    Eliminar Producto
                </button>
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
        </div>
    )
}

export default EditarProducto