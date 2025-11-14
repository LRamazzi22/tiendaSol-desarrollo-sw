import jwt from 'jsonwebtoken';


export const  verifyToken = (req, res, next) => {
    const token = req.headers['authorization']?.split(' ')[1];
    
    if (!token) {
        console.error('Token no proporcionado');
        return res.status(401).json({ message: 'Token no proporcionado' });
        console.error('Token no proporcionado');
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (err) {
        console.error('Error verificando el token:', err);
        return res.status(401).json({ message: 'Token inválido' });
    }
};