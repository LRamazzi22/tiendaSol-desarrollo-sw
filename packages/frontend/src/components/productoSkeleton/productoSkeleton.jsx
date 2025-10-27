import React from 'react';
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';
import Box from '@mui/material/Box';

export default function ProductoSkeleton() {
  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: 3,
        mt: 1,
      }}
    >
      {[...Array(8)].map((_, i) => (
        <Box
          key={i}
          sx={{
            borderRadius: 2,
            boxShadow: '0 6px 18px rgba(0,0,0,0.08)',
            overflow: 'hidden',
            bgcolor: 'background.paper',
          }}
        >
          {/* Imagen */}
          <Skeleton variant="rectangular" height={200} />
          {/* Contenido */}
          <Stack spacing={1} sx={{ p: 2 }}>
            <Skeleton variant="text" width="70%" height={28} />
            <Skeleton variant="text" width="90%" height={20} />
            <Skeleton variant="rounded" width="40%" height={24} />
          </Stack>
        </Box>
      ))}
    </Box>
  );
}