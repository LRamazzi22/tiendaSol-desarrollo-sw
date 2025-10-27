import React from 'react';
import './productoCard.css';
import { Card, CardMedia, CardContent, CardActions, Typography, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';

export default function ProductoCard({ producto }) {
  const imagen = producto.fotos?.[0] || '/images/camisetaLakers.jpg';
  const navigate = useNavigate();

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
      />
      <CardContent>
        <Typography variant="h6">{producto.titulo}</Typography>
        <Typography variant="body2" color="text.secondary">
          {producto.descripcion || 'Sin descripción disponible'}
        </Typography>
        <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mt: 1 }}>
          {simbolo}{producto.precio}
        </Typography>
      </CardContent>
      <CardActions>
        <Button
          variant="contained"
          sx={{ backgroundColor: '#6798c0', color: '#fff', '&:hover': { backgroundColor: '#5a87ad' } }}
          onClick={() => navigate(`/productos/${producto._id}`)}
        >
          Ver producto
        </Button>
      </CardActions>
    </Card>
  );
}