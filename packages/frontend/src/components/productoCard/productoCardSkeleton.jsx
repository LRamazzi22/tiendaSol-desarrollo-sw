import React from 'react';
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';
import Box from '@mui/material/Box';

// ¡Este es el código que estás reutilizando!
const ProductoCardSkeleton = () => {
  return (
    <Box
      sx={{
        borderRadius: 2,
        boxShadow: '0 6px 18px rgba(0,0,0,0.08)',
        overflow: 'hidden',
        bgcolor: 'background.paper',
        width: '100%' // Asegura que llene el contenedor del carrusel
      }}
    >
      <Skeleton variant="rectangular" height={200} />
      <Stack spacing={1} sx={{ p: 2 }}>
        <Skeleton variant="text" width="70%" height={28} />
        <Skeleton variant="text" width="90%" height={20} />
        <Skeleton variant="rounded" width="40%" height={24} />
      </Stack>
    </Box>
  );
};

export default ProductoCardSkeleton;