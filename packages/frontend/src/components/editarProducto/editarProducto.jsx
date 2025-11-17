import { useEffect, useState } from "react";
import { fetchOneProducto } from "../../api/productoApi"
import { useNavigate, useParams } from "react-router-dom";
import { useSesion } from "../context/SesionContext";
import ProductoDetailSkeleton from "../../productoDetail/productoDetailSkeleton";
import { getCategorias, crearCategoria } from "../../api/productoApi";
import { Button, ButtonGroup, FormControl, IconButton, InputAdornment, InputLabel, MenuItem, OutlinedInput, Select, TextField, Typography } from "@mui/material";
import { Add, Category, Delete, Image } from "@mui/icons-material";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faX } from '@fortawesome/free-solid-svg-icons';
import { getImage } from '../../api/mediaApi'; // (Ajustá la ruta si es necesario)
import "./EditarProducto.css";

const EditarProducto = () => {
    // Variables relacionadas con las gestión del producto
    const [titulo, setTitulo] = useState("");
    const [descripcion, setDescripcion] = useState("");
    const [precio, setPrecio] = useState("");
    const [stock, setStock] = useState(0);
    const [form, setForm] = useState([])
    const [archivos, setArchivos] = useState([]);
    const [previewImagenes, setPreviewImagenes] = useState([])

    // Variables de uso general
    const { id } = useParams();
    const [loadingProducto, setLoadingProducto] = useState(false);
    const [producto, setProducto] = useState({});
    const [error, setError] = useState(false);
    const navigate = useNavigate();
    const [categoriasDisponibles, setCategoriasDisponibles] = useState([]);
    const [categoriaSeleccionada, setCategoriaSeleccionada] = useState("");
    const [nuevaCategoria, setNuevaCategoria] = useState("");
    const [cargandoCategorias, setCargandoCategorias] = useState(true);
    

    // verificamos que el usuario sea dueño del producto
    const { usuario, tieneRol, estaAutenticado } = useSesion();
    const userId = usuario?.id || usuario?.sub;

    useEffect(() => {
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
        cargarCategorias();
    }, []);
    
    useEffect(() => {
        setLoadingProducto(true);
        setError(null);
    
        const cargarProductoPrincipal = async () => {
                try {
                    const data = await fetchOneProducto(id);
                    if (!data) {
                        setError("Producto no encontrado");
                        return;
                    } 
                    if (data.fotos && data.fotos.length > 0) {
                        data.fotos = data.fotos.map(path => getImage(path));
                    }
                    console.log(data);
                    setProducto(data);
                    setTitulo(data.titulo);
                    setPrecio(data.precio)
                    setDescripcion(data.descripcion);
                    setStock(data.stock);
                    const productoPropioValue = data.vendedor === userId;
                    if( !productoPropioValue )
                    {
                        navigate(`/productos/${id}`); // De no ser dueño, lo echamos al producto normal -> POR EL MOMENTO LO DEJAMOS ASÍ, MÁS ADELANTE PODEMOS DEJAR UN AVISO ESPECÍFICO
                    }
                } catch (err) {
                    console.error("Error cargando producto:", err);
                    setError("No se pudo cargar el producto.");
                } finally {
                    setLoadingProducto(false); 
                }
            };
        console.log(producto);
        cargarProductoPrincipal();
    }, [id]); 
    
    if (error) {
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
        
        try {
          const categoria = await crearCategoria(nuevaCategoria.trim());
          setCategoriasDisponibles([...categoriasDisponibles, categoria]);
          setForm({ ...form, categorias: [...form.categorias, categoria.nombre] });
          setNuevaCategoria("");
        } catch (err) {
          setError("Error al crear la categoría. Puede que ya exista.");
        }
    };

    const handleAgregarCategoria = () => {
        if (categoriaSeleccionada && !form.categorias.includes(categoriaSeleccionada)) {
            setForm({ ...form, categorias: [...form.categorias, categoriaSeleccionada] });
            setCategoriaSeleccionada("");
            }
    };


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

    const eliminarCategoria = () => {

    }

    const eliminarImagen = () => {

    }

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

    }

    const eliminarProducto = () => {
    }

    return (
        <div className="editar_producto">
            <h2 className="editar_producto_text"> Editar Producto </h2>

            <div className="sector_informacion_general">
                <h3>Producto: {id}</h3>
                <div className="detalles">
                    <span>Información General</span>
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
                        <input className="input_nuevaDescripcion"
                            type="text"
                            id="descripcion"
                            value={descripcion}
                            onChange={(e) => setDescripcion(e.target.value)}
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

                        <button className="actualizar_info_general" onClick={() => actualizarInformacionGeneral()}>
                            Actualizar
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
                                    onClick={() => eliminarCategoria()}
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
                                onClick={handleAgregarCategoria}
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
                                        onClick={() => eliminarImagen(index)}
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
        </div>
    )
}

export default EditarProducto