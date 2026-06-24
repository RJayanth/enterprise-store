"use client"; // We convert the main controller page to client for active state binding

import React, { useEffect, useState } from 'react';
import { ProductTile } from '@store/ui'; 
import { useCartStore } from '@store/state';

const MOCK_PRODUCTS = [
  { id: '1', title: 'Premium Wireless Headphones', price: 299.99, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80' },
  { id: '2', title: 'Minimalist Leather Watch', price: 149.50, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80' },
  { id: '3', title: 'Ergonomic Mechanical Keyboard', price: 89.99, image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&q=80' },
];

export default function CatalogPage() {
  const addToCart = useCartStore((state) => state.addToCart);
  const cartCount = useCartStore((state) => state.getCartCount());
  
  // Safe hydration check to prevent SSR mismatches
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h2 style={{ color: '#374151', margin: 0 }}>Trending Products</h2>
        <div style={{ backgroundColor: '#10b981', color: 'white', padding: '8px 16px', borderRadius: '20px', fontWeight: 'bold' }}>
          🛒 Cart Items: {mounted ? cartCount : 0}
        </div>
      </div>
      
      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
        {MOCK_PRODUCTS.map((product) => (
          <ProductTile
            key={product.id}
            id={product.id}
            title={product.title}
            price={product.price}
            image={product.image}
            onAddToCart={() => addToCart({ id: product.id, title: product.title, price: product.price, image: product.image })}
          />
        ))}
      </div>
    </div>
  );
}