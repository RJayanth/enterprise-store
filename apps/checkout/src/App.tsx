import { useCartStore } from '@store/state';
import { Button } from '@store/ui';
import { ROUTES } from './constants/routes';

function App() {
  const { cart, clearCart } = useCartStore();

  const orderTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = () => {
    alert(`🎉 Order successful! Processing $${orderTotal.toFixed(2)}`);
    clearCart();
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '20px', background: '#ffffff', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
      <header style={{ borderBottom: '2px solid #f3f4f6', paddingBottom: '16px', marginBottom: '24px' }}>
        <h1 style={{ margin: 0, color: '#111827', fontSize: '1.75rem' }}>🔒 Secure Order Checkout</h1>
      </header>

      {cart.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '40px 0' }}>
          <p style={{ color: '#6b7280', fontSize: '1.1rem' }}>Your shopping cart is currently empty.</p>
          <a href={ROUTES.HOME} style={{ color: '#2563eb', textDecoration: 'none', fontWeight: 'bold' }}>← Back to Product Catalog</a>
        </div>
      ) : (
        <div>
          <h3 style={{ color: '#374151', marginBottom: '16px' }}>Review Your Items</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px' }}>
            {cart.map((item) => (
              <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', background: '#f9fafb', borderRadius: '8px', border: '1px solid #e5e7eb' }}>
                <div>
                  <h4 style={{ margin: '0 0 4px 0', color: '#111827' }}>{item.title}</h4>
                  <p style={{ margin: 0, color: '#6b7280', fontSize: '0.9rem' }}>Qty: {item.quantity} × ${item.price.toFixed(2)}</p>
                </div>
                <span style={{ fontWeight: 'bold', color: '#111827' }}>${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>

          <div style={{ borderTop: '2px dashed #e5e7eb', paddingTop: '16px', marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#374151' }}>Order Total:</span>
            <span style={{ fontSize: '1.5rem', fontWeight: '800', color: '#111827' }}>${orderTotal.toFixed(2)}</span>
          </div>

          <div style={{ display: 'flex', gap: '12px' }}>
            <Button variant="danger" onClick={clearCart} style={{ flex: 1 }}>Clear Cart</Button>
            <Button variant="primary" onClick={handleCheckout} style={{ flex: 2, backgroundColor: '#10b981' }}>Complete Payment</Button>
          </div>
          
          <p style={{ textAlign: 'center', marginTop: '20px' }}>
            <a href={ROUTES.HOME} style={{ color: '#2563eb', textDecoration: 'none', fontSize: '0.9rem' }}>Continue Shopping</a>
          </p>
        </div>
      )}
    </div>
  );
}

export default App;