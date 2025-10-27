import React from 'react';
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';

export default function Paginacion({ currentPage, totalPaginas, onPageChange }) {
  return (
    <Stack spacing={2} alignItems="center" mt={4} mb={4}>
      <Pagination
        count={totalPaginas}
        page={currentPage}
        onChange={(event, page) => onPageChange(page)}
        color="primary" // Cambia color del botón activo
        variant="outlined" // outlined, text, o contained
        shape="rounded" // rounded o circular
      />
    </Stack>
  );
}
