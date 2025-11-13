import React from 'react';
import './productoCard.css';
import { Card, CardMedia, CardContent, CardActions, Typography, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { getImage } from '../../api/mediaApi';

export default function ProductoCard({ producto }) {
  const navigate = useNavigate();
  
  // getImage devuelve un STRING con la URL completa
  const imagen = producto.fotos?.[0] 
    ? getImage(producto.fotos[0])  // Convierte "/media/camisetaBulls.jpg" → "http://localhost:3001/media/camisetaBulls.jpg"
    : getImage('camisetaLakers.jpg'); // Imagen por defecto

  console.log('URL de imagen:', imagen);

  const simbolosMoneda = { PESO_ARG: '$', DOLAR_USA: 'US$', REAL: 'R$' };
  const simbolo = simbolosMoneda[producto.moneda] || '$';

  const handleClick = () => {
    navigate(`/productos/${producto._id}`);
  };

  return (
    <Card
      className="card"
      onClick={handleClick}
      sx={{ cursor: 'pointer' }}
    >
      <CardMedia
        component="img"
        image={imagen}
        alt={producto.titulo}
        className="picture"
        sx={{ objectFit: 'contain' }}
        onError={(e) => {
          console.error('❌ Error cargando imagen:', imagen);
          // Si falla, intenta cargar imagen por defecto
          e.target.src = getImage('camisetaLakers.jpg');
        }}
      />
      <CardContent>
        <Typography variant="h6" sx={{ minHeight: '1em' }}>
          {producto.titulo}
        </Typography>
        <Typography 
          variant="body2" 
          sx={{ mt: 0.25, color: 'text.secondary' }}
        >
          Vendido por {producto.nombreVendedor}
        </Typography>
        <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mt: 1 }}>
          {simbolo}{producto.precio.toLocaleString('es-AR')}
        </Typography>
      </CardContent>
      <CardActions>
        <Button
          variant="contained"
          sx={{ 
            backgroundColor: '#6798c0', 
            color: '#fff', 
            '&:hover': { backgroundColor: '#5a87ad' }, 
            textTransform: 'none' 
          }}
        >
          Ver producto
        </Button>
      </CardActions>
    </Card>
  );
}


