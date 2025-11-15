export function requireTipoUsuario(tipoEsperado) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ message: 'Token no válido o no proporcionado' });
    }

    if (req.user.tipo !== tipoEsperado) {
      return res.status(403).json({ message: 'Acceso denegado: rol insuficiente' });
    }

    next();
  };
}
