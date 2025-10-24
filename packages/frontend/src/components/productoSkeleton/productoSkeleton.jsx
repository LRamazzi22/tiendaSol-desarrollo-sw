import React from 'react';
import './productoSkeleton.css';

export default function ProductoSkeleton() {
  return (
    <div className="skeleton-grid">
      {[...Array(6)].map((_, i) => (
        <div className="skeleton-card" key={i}>
          <div className="skeleton-media skeleton-animate" />
          <div className="skeleton-content">
            <div className="skeleton-title skeleton-animate" />
            <div className="skeleton-text skeleton-animate" />
            <div className="skeleton-small skeleton-animate" />
          </div>
        </div>
      ))}
    </div>
  );
}
