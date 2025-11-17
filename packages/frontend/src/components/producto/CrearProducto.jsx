import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  TextField,
  Button,
  Typography,
  Paper,
  InputAdornment,
  MenuItem,
  Alert,
  CircularProgress,
  Chip,
  FormControl,
  InputLabel,
  Select,
  OutlinedInput,
} from "@mui/material";
import {
  Title,
  Description,
  AttachMoney,
  Inventory,
  Category,
  Image,
  Add,
} from "@mui/icons-material";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faX } from '@fortawesome/free-solid-svg-icons';
import { crearProducto, getCategorias, crearCategoria } from "../../api/productoApi";
import { useSesion } from "../context/SesionContext";
import "./CrearProducto.css";

const MONEDAS = [
  { value: "PESO_ARG", label: "Peso Argentino (ARS)" },
  { value: "DOLAR_USA", label: "Dólar Estadounidense (USD)" },
  { value: "REAL", label: "Real Brasileño (BRL)" },
];

export default function CrearProducto() {
  const navigate = useNavigate();
  const { usuario, tieneRol, estaAutenticado } = useSesion();

  const [form, setForm] = useState({
    titulo: "",
    descripcion: "",
    precio: "",
    monedaCodigo: "PESO_ARG",
    stock: "",
    categorias: [],
  });

  const [categoriasDisponibles, setCategoriasDisponibles] = useState([]);
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState("");
  const [nuevaCategoria, setNuevaCategoria] = useState("");
  const [archivos, setArchivos] = useState([]);
  const [previewImagenes, setPreviewImagenes] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [cargandoCategorias, setCargandoCategorias] = useState(true);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  useEffect(() => {
    if (!cargandoCategorias && (!estaAutenticado() || !tieneRol("VENDEDOR"))) {
      setError("Solo los vendedores pueden crear productos.");
      setTimeout(() => navigate("/productos"), 2000);
    }
  }, [estaAutenticado, tieneRol, navigate, cargandoCategorias]);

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

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAgregarCategoria = () => {
    if (categoriaSeleccionada && !form.categorias.includes(categoriaSeleccionada)) {
      setForm({ ...form, categorias: [...form.categorias, categoriaSeleccionada] });
      setCategoriaSeleccionada("");
    }
  };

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

  const handleEliminarCategoria = (categoriaAEliminar) => {
    setForm({ ...form, categorias: form.categorias.filter((cat) => cat !== categoriaAEliminar) });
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

  const validarFormulario = () => {
    if (!form.titulo || !form.descripcion || !form.precio || !form.stock) {
      setError("Por favor completa todos los campos obligatorios.");
      return false;
    }
    if (parseFloat(form.precio) <= 0) {
      setError("El precio debe ser mayor a 0.");
      return false;
    }
    if (parseInt(form.stock) < 0) {
      setError("El stock no puede ser negativo.");
      return false;
    }
    if (form.categorias.length === 0) {
      setError("Debes seleccionar al menos una categoría.");
      return false;
    }
    if (archivos.length === 0) {
      setError("Debes subir al menos una imagen del producto.");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (!validarFormulario()) {
      setLoading(false);
      return;
    }

    try {
      console.log("Usuario del contexto:", usuario);
      console.log("userId de localStorage:", localStorage.getItem("userId"));
      
      const userId = usuario?.id || 
                     usuario?.sub || 
                     usuario?._id || 
                     localStorage.getItem("userId");
      
      console.log("ID de usuario obtenido:", userId);
      
      if (!userId) {
        setError("No se pudo obtener el ID del usuario. Por favor, inicia sesión nuevamente.");
        setLoading(false);
        return;
      }

      const productoData = {
        idUsuario: userId,
        titulo: form.titulo,
        descripcion: form.descripcion,
        precio: parseFloat(form.precio),
        monedaCodigo: form.monedaCodigo,
        stock: parseInt(form.stock),
        categorias: form.categorias,
      };

      await crearProducto(productoData, archivos);
      setShowSuccessModal(true);
      setLoading(false);

    } catch (err) {
      setError(err.response?.data?.error || "Error al crear el producto. Intente nuevamente.");
      console.error("Error al crear producto:", err);
    } finally {
      setLoading(false);
    }
  };

  if (cargandoCategorias) {
    return (
      <div className="crear-producto-container">
        <CircularProgress />
      </div>
    );
  }

  if (!estaAutenticado() || !tieneRol("VENDEDOR")) {
    return (
      <div className="crear-producto-container">
        <Alert severity="error">Solo los vendedores pueden crear productos.</Alert>
      </div>
    );
  }

  return (
    <div className="crear-producto-container">
      <Paper className="crear-producto-paper">
        <div className="crear-producto-header">
          <img src="../../images/tiendaSolLogo.png" alt="Logo" className="crear-producto-logo" />
          <Typography variant="h4" className="crear-producto-title">
            Crear Producto
          </Typography>
          <Typography variant="body2" className="crear-producto-subtitle">
            Completa la información de tu producto
          </Typography>
        </div>

        <form onSubmit={handleSubmit} className="crear-producto-form">
          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

          <TextField
            fullWidth
            label="Título del producto"
            name="titulo"
            value={form.titulo}
            onChange={handleChange}
            required
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Title color="primary" />
                </InputAdornment>
              ),
            }}
          />

          <TextField
            fullWidth
            label="Descripción"
            name="descripcion"
            value={form.descripcion}
            onChange={handleChange}
            required
            multiline
            rows={4}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Description color="primary" />
                </InputAdornment>
              ),
            }}
          />

          <div className="crear-producto-field-group">
            <TextField
              fullWidth
              label="Precio"
              name="precio"
              type="number"
              value={form.precio}
              onChange={handleChange}
              required
              inputProps={{ min: 0, step: 0.01 }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <AttachMoney color="primary" />
                  </InputAdornment>
                ),
              }}
            />
            <TextField
              select
              fullWidth
              label="Moneda"
              name="monedaCodigo"
              value={form.monedaCodigo}
              onChange={handleChange}
              required
            >
              {MONEDAS.map((moneda) => (
                <MenuItem key={moneda.value} value={moneda.value}>
                  {moneda.label}
                </MenuItem>
              ))}
            </TextField>
          </div>

          <TextField
            fullWidth
            label="Stock disponible"
            name="stock"
            type="number"
            value={form.stock}
            onChange={handleChange}
            required
            inputProps={{ min: 0 }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Inventory color="primary" />
                </InputAdornment>
              ),
            }}
          />

          <div className="crear-producto-categorias-section">
            <FormControl fullWidth>
              <InputLabel id="categoria-label">Categoría *</InputLabel>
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

            {form.categorias.length > 0 && (
              <div className="crear-producto-categorias-chips">
                {form.categorias.map((categoria) => (
                  <Chip
                    key={categoria}
                    label={categoria}
                    onDelete={() => handleEliminarCategoria(categoria)}
                    color="primary"
                  />
                ))}
              </div>
            )}
          </div>

          <div className="crear-producto-imagenes-section">
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
              Imágenes del producto (máximo 10, 5MB cada una)
            </Typography>
            <Button variant="outlined" component="label" startIcon={<Image />}>
              Seleccionar Imágenes
              <input type="file" hidden multiple accept="image/*" onChange={handleArchivoChange} />
            </Button>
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

          <Button
            fullWidth
            type="submit"
            variant="contained"
            size="large"
            disabled={loading}
            className="crear-producto-submit-btn"
          >
            {loading ? (
              <>
                <CircularProgress size={20} sx={{ mr: 1, color: "white" }} />
                Creando producto...
              </>
            ) : (
              "Crear Producto"
            )}
          </Button>
        </form>
      </Paper>

      {showSuccessModal && (
      <div className="modal-overlay" onClick={() => {
        setShowSuccessModal(false);
        navigate("/productos");
      }}>
        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
          <div className="modal-header">
            <i className="fa-solid fa-circle-check modal-icon-success"></i>
            <h2>¡Producto Creado!</h2>
          </div>
          <p className="modal-text">
            El producto "{form.titulo}" se ha creado exitosamente.
          </p>
          <div className="modal-actions">
            <button 
              className="modal-button modal-button-primary"
              onClick={() => {
                setShowSuccessModal(false);
                navigate("/productos");
              }}
            >
              Ver Productos
            </button>
            <button 
              className="modal-button modal-button-secondary"
              onClick={() => {
                setShowSuccessModal(false);
                window.location.reload();
              }}
            >
              Crear Otro Producto
            </button>
          </div>
        </div>
      </div>
    )}
    </div>
  );
}