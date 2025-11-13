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
    Checkbox,
    FormControlLabel,
    Link,
    Divider,
    Alert,
    CircularProgress
} from "@mui/material";
import {
    Visibility,
    VisibilityOff,
    Email,
    Lock,
    Google,
    Facebook
} from "@mui/icons-material";

import { login } from "../../api/usuarioApi";
import { useSesion } from "../context/SesionContext";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const { iniciarSesion } = useSesion();

       const handleLogin = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const resp = await login( email, password );
            console.log("Token recibido:", resp.token);
            if (email && password) {

                // Usar el contexto para iniciar sesión (solo pasamos el token)
                const exito = iniciarSesion(resp.token);
                console.log("Inicio de sesión exitoso:", exito);
                if (exito) {
                    navigate("/productos")
                } else {
                    setError("Error al iniciar sesión");
                }
            } else {
                setError("Por favor completa todos los campos");
            }
        } catch (err) {
            setError("Email o contraseña incorrectos");
            console.error("Error en login:", err);
        } finally {
            setLoading(false);
        }
    };

    const irARegistro = () => {
        navigate("/register");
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
                    maxWidth: 450,
                    width: "100%",
                    p: { xs: 3, sm: 4 },
                    borderRadius: 3,
                    animation: "slideUp 0.5s ease",
                    "@keyframes slideUp": {
                        from: {
                            opacity: 0,
                            transform: "translateY(30px)",
                        },
                        to: {
                            opacity: 1,
                            transform: "translateY(0)",
                        },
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
                        Iniciar Sesión
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        Bienvenido de vuelta
                    </Typography>
                </Box>

                {/* Form */}
                <Box component="form" onSubmit={handleLogin} noValidate>
                    {error && (
                        <Alert severity="error" sx={{ mb: 2 }}>
                            {error}
                        </Alert>
                    )}

                    <TextField
                        fullWidth
                        id="email"
                        label="Email"
                        type="email"
                        variant="outlined"
                        placeholder="tu@email.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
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
                        id="password"
                        label="Contraseña"
                        type={showPassword ? "text" : "password"}
                        variant="outlined"
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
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
                                    <IconButton
                                        onClick={() => setShowPassword(!showPassword)}
                                        edge="end"
                                    >
                                        {showPassword ? <VisibilityOff /> : <Visibility />}
                                    </IconButton>
                                </InputAdornment>
                            ),
                        }}
                    />

                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            mb: 2,
                            flexWrap: "wrap",
                            gap: 1,
                        }}
                    >
                        <FormControlLabel
                            control={<Checkbox size="small" />}
                            label={
                                <Typography variant="body2" color="text.secondary">
                                    Recordarme
                                </Typography>
                            }
                        />
                        <Link
                            href="#"
                            variant="body2"
                            color="primary"
                            sx={{ textDecoration: "none", fontWeight: 600 }}
                        >
                            ¿Olvidaste tu contraseña?
                        </Link>
                    </Box>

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
                                Iniciando...
                            </>
                        ) : (
                            "Iniciar Sesión"
                        )}
                    </Button>
                </Box>

          
                <Box sx={{ textAlign: "center", mt: 3 }}>
                    <Typography variant="body2" color="text.secondary">
                        ¿No tienes una cuenta?{" "}
                        <Link
                            component="button"
                            variant="body2"
                            onClick={irARegistro}
                            sx={{
                                fontWeight: 600,
                                textDecoration: "none",
                                cursor: "pointer",
                                "&:hover": {
                                    textDecoration: "underline",
                                },
                            }}
                        >
                            Regístrate
                        </Link>
                    </Typography>
                </Box>
            </Paper>
        </Box>
    );
}