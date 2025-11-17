import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  TextField,
  Button,
  Typography,
  Paper,
  InputAdornment,
  IconButton,
  MenuItem,
  Alert,
  CircularProgress,
  Link
} from "@mui/material";
import {
  Visibility,
  VisibilityOff,
  Email,
  Lock,
  Person,
  Phone,
  AccountCircle,
} from "@mui/icons-material";
import { register } from "../../api/usuarioApi";
import { useSesion } from "../context/SesionContext"

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    nombre: "",
    email: "",
    telefono: "",
    tipo: "COMPRADOR",
    password: "",
    confirmPassword: "",
  });

     const validateEmail = (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { iniciarSesion } = useSesion();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (!form.nombre || !form.email || !form.telefono || !form.password) {
      setError("Por favor completa todos los campos.");
      setLoading(false);
      return;
    }

    if (!validateEmail(email)) {
            setEmailError("Ingresa un email válido");
            return;
        }



    if (form.password !== form.confirmPassword) {
      setError("Las contraseñas no coinciden.");
      setLoading(false);
      return;
    }

    try {
      const res = await register(form);
      console.log("Respuesta del registro:", res);
      localStorage.removeItem("userToken");
      localStorage.removeItem("userId");
      
      // El backend ahora devuelve { token, usuario }
      const token = res.token || res;
      const exito = iniciarSesion(token);
      console.log("Inicio de sesión exitoso:", exito);
      if (exito) {
        navigate("/productos");
      } else {
        setError("Error al iniciar sesión");
      }
    } catch (err) {
      setError("Error al registrarse. Intente nuevamente.");
      console.error("Error en registro:", err);
    } finally {
      setLoading(false);
    }
  };

  const irALogin = () => {
    navigate("/login");
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: { xs: 2, sm: 3 },
        background: "linear-gradient(135deg, #667eea 0%, #f5f5f5ff 100%)",
      }}
    >
      <Paper
        elevation={10}
        sx={{
          maxWidth: 500,
          width: "100%",
          p: { xs: 3, sm: 4 },
          borderRadius: 3,
          animation: "slideUp 0.5s ease",
          "@keyframes slideUp": {
            from: { opacity: 0, transform: "translateY(30px)" },
            to: { opacity: 1, transform: "translateY(0)" },
          },
        }}
      >
        {/* Header */}
        <Box sx={{ textAlign: "center", mb: 3 }}>
          <Box
            component="img"
            src="../../images/tiendaSolLogo.png"
            alt="Logo"
            sx={{
              maxHeight: 150,
              mb: 1,
            }}
          />
          <Typography variant="h4" fontWeight={700} color="text.primary" gutterBottom>
            Crear cuenta
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Completa tus datos para comenzar
          </Typography>
        </Box>

        <Box component="form" onSubmit={handleRegister} noValidate>
          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          <TextField
            fullWidth
            label="Nombre completo"
            name="nombre"
            value={form.nombre}
            onChange={handleChange}
            required
            sx={{ mb: 2 }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Person color="primary" />
                </InputAdornment>
              ),
            }}
          />

          <TextField
            fullWidth
            label="Email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
            sx={{ mb: 2 }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Email color="primary" />
                </InputAdornment>
              ),
            }}
          />

          <TextField
            fullWidth
            label="Teléfono"
            name="telefono"
            type="tel"
            value={form.telefono}
            onChange={handleChange}
            required
            sx={{ mb: 2 }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Phone color="primary" />
                </InputAdornment>
              ),
            }}
          />

          <TextField
            select
            fullWidth
            label="Tipo de usuario"
            name="tipo"
            value={form.tipo}
            onChange={handleChange}
            sx={{ mb: 2 }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <AccountCircle color="primary" />
                </InputAdornment>
              ),
            }}
          >
            <MenuItem value="COMPRADOR">Comprador</MenuItem>
            <MenuItem value="VENDEDOR">Vendedor</MenuItem>
          </TextField>

          <TextField
            fullWidth
            label="Contraseña"
            name="password"
            type={showPassword ? "text" : "password"}
            value={form.password}
            onChange={handleChange}
            required
            sx={{ mb: 2 }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Lock color="primary" />
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          <TextField
            fullWidth
            label="Confirmar contraseña"
            name="confirmPassword"
            type={showConfirm ? "text" : "password"}
            value={form.confirmPassword}
            onChange={handleChange}
            required
            sx={{ mb: 2 }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Lock color="primary" />
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={() => setShowConfirm(!showConfirm)} edge="end">
                    {showConfirm ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          <Button
            fullWidth
            type="submit"
            variant="contained"
            size="large"
            disabled={loading}
            sx={{
              py: 1.2,
              textTransform: "none",
              fontSize: "1rem",
              fontWeight: 600,
              mb: 2,
              background: "linear-gradient(45deg, #6798c0 30%, #118ab2 90%)",
              boxShadow: "0 3px 5px 2px rgba(103, 152, 192, .3)",
              "&:hover": {
                background: "linear-gradient(45deg, #118ab2 30%, #6798c0 90%)",
                transform: "translateY(-2px)",
                boxShadow: "0 6px 20px rgba(103, 152, 192, .4)",
              },
              "&:active": {
                transform: "translateY(0)",
              },
            }}
          >
            {loading ? (
              <>
                <CircularProgress size={20} sx={{ mr: 1, color: "white" }} />
                Creando cuenta...
              </>
            ) : (
              "Registrarse"
            )}
          </Button>
        </Box>

        <Box sx={{ textAlign: "center", mt: 3 }}>
          <Typography variant="body2" color="text.secondary">
            ¿Ya tienes una cuenta?{" "}
            <Link
              component="button"
              variant="body2"
              onClick={irALogin}
              sx={{
                fontWeight: 600,
                textDecoration: "none",
                cursor: "pointer",
                "&:hover": { textDecoration: "underline" },
              }}
            >
              Inicia sesión
            </Link>
          </Typography>
        </Box>
      </Paper>
    </Box>
  );
}
