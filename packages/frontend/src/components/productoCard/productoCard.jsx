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
          className="picture"
          // 👇 Agregá la prop 'sx' con estas dos líneas
          sx={{
                  objectFit: 'contain'   // Asegura que la imagen se vea completa y centrada
          }}
        />
      <CardContent>
        <Typography variant="h6" sx={{minHeight: 'em'}}>{producto.titulo}</Typography>
  
        <Typography 
            variant="body2" 
            sx={{ 
              mt: 0.25, 
              color: 'text.secondary' // Color gris estándar para texto secundario
            }}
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
          sx={{ backgroundColor: '#6798c0', color: '#fff', '&:hover': { backgroundColor: '#5a87ad' }, textTransform: 'none' }}
          onClick={() => navigate(`/productos/${producto._id}`)}
        >
          Ver producto
        </Button>
      </CardActions>
    </Card>
  );
}