"use client";

import React from 'react';
import { Button } from './Button';

interface ProductTileProps {
  id: string;
  title: string;
  price: number;
  image: string;
  onAddToCart?: (id: string) => void;
}

// Ensure your destruction lists the ProductTileProps type explicitly
export const ProductTile: React.FC<ProductTileProps> = ({
  id,
  title,
  price,
  image,
  onAddToCart,
}) => {
  const cardStyle: React.CSSProperties = {
    border: '1px solid #e5e7eb',
    borderRadius: '8px',
    padding: '16px',
    maxWidth: '300px',
    textAlign: 'center',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
  };

  return (
    <div style={cardStyle}>
      <img src={image} alt={title} style={{ width: '100%', height: '200px', objectFit: 'contain' }} />
      <h3 style={{ margin: '12px 0 8px 0', fontSize: '1.1rem' }}>{title}</h3>
      <p style={{ fontWeight: 'bold', color: '#111827', marginBottom: '12px' }}>${price.toFixed(2)}</p>
      <Button variant="primary" onClick={() => onAddToCart?.(id)} style={{ width: '100%' }}>
        Add to Cart
      </Button>
    </div>
  );
};