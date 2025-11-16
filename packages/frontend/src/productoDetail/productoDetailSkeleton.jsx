import React from 'react';
import { Skeleton, Box } from '@mui/material';
import ProductoCardSkeleton  from "../components/productoCard/productoCardSkeleton.jsx";
import "./ProductoDetail.css"; 

const ProductoDetailSkeleton = () => {
  return (
    <>     
      <div className="producto-detail-container">
        <div className="producto-header">
          <Skeleton variant="text" sx={{ fontSize: '24px', width: '60%' }} />
          <Skeleton variant="text" sx={{ fontSize: '1rem', width: '30%' }} />
          <div className="producto-categoria" style={{ paddingTop: '1rem' }}>
            <Skeleton variant="rounded" width={100} height={24} />
          </div>
        </div>
        <div className="producto-content">
          <div className="producto-image-section">
            <Skeleton variant="rectangular" className="producto-imagen" sx={{ height: 300, borderRadius: 2 }} />
          </div>
          <div className="producto-info-section">
            <div className="producto-description">
              <Skeleton variant="text" />
              <Skeleton variant="text" />
              <Skeleton variant="text" width="80%" />
            </div>
            <div className="producto-price-section">
              <Skeleton variant="text" sx={{ fontSize: '20px', width: '40%' }} />
            </div>
          </div>
        </div>
        <div className="comprar-container">
          <Skeleton variant="rounded" width={130} height={40} />
          <Skeleton variant="rounded" width={150} height={40} sx={{ ml: 1 }} />
        </div>
      </div>

      <div className="carousel-container sugeridos-section">
        <h2 className="carousel-title"><Skeleton variant="text" width={250} height={32} /></h2>
        <div className="carousel-wrapper">
          <div className="carousel-track">
            {[...Array(4)].map((_, i) => (
              <div className="carousel-card" key={i}>
                <ProductoCardSkeleton />
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductoDetailSkeleton;