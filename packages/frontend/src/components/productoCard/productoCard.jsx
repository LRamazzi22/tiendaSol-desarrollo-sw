import React from 'react';
import './productoCard.css';
import { Card, CardMedia, CardContent, CardActions, Typography, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { getImage } from '../../api/mediaApi';
import { useSesion } from '../context/SesionContext';

export default function ProductoCard({ producto }) {
  const navigate = useNavigate();
  
  // getImage devuelve un STRING con la URL completa
  const imagen = producto.fotos?.[0] 
    ? getImage(producto.fotos[0])  // Convierte "/media/camisetaBulls.jpg" → "http://localhost:3001/media/camisetaBulls.jpg"
    : getImage('camisetaLakers.jpg'); // Imagen por defecto

  
  const { usuario } = useSesion();
  const userId = usuario?.id || usuario?.sub;
  const productoPropio = producto.vendedor === userId;
  
 
  const handleEdit = () => {
    navigate(`/productos/${producto._id}/editar`);
  }

  const simbolosMoneda = { PESO_ARG: '$', DOLAR_USA: 'US$', REAL: 'R$' };
  const simbolo = simbolosMoneda[producto.moneda] || '$';

  const handleView = () => {
    navigate(`/productos/${producto._id}`);
  };

  return (
    <Card
      className="card"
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
          e.target.src = getImage('camisetaLakers.jpg');
        }}
        onClick={handleView}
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
          onClick = {handleView}
        >
          Ver producto
        </Button>
        {productoPropio && (
         <Button
          variant="contained"
          sx={{ 
            backgroundColor: '#f39c12', 
            color: '#fff', 
            '&:hover': { backgroundColor: '#a86d0cff' }, 
            textTransform: 'none' 
          }}
          onClick = {handleEdit}
        >
          Editar producto
        </Button>
        )}
      </CardActions>
    </Card>
  );
}


