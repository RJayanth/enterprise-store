// Bring in the clean types we exported from our shared state package
import { CartItem } from '@store/state';

// We type it as an array of Omit<CartItem, 'quantity'> because raw store products do not have a quantity yet!
export const MOCK_PRODUCTS: Omit<CartItem, 'quantity'>[] = [
  { id: '1', title: 'Premium Wireless Headphones', price: 299.99, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80' },
  { id: '2', title: 'Minimalist Leather Watch', price: 149.50, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80' },
  { id: '3', title: 'Ergonomic Mechanical Keyboard', price: 89.99, image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&q=80' },
];