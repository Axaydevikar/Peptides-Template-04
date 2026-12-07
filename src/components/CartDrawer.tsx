import type { Product } from '../data/catalog';

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, delta: number) => void;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
}: CartDrawerProps) {
  if (!isOpen) return null;

  const totalVials = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  let discountRate = 0;
  if (totalVials >= 10) discountRate = 0.2;
  else if (totalVials >= 5) discountRate = 0.1;
  else if (totalVials >= 3) discountRate = 0.05;

  const discountAmount = subtotal * discountRate;
  const total = subtotal - discountAmount;

  return (
    <div
      className="cart-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping cart"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="cart-drawer archivo">
        <div className="cart-drawer-header">
          <h2 className="cart-drawer-title">Cart ({totalVials})</h2>
          <button
            type="button"
            className="cart-close-btn"
            onClick={onClose}
          >
            Close
          </button>
        </div>

        <div className="cart-items-list">
          {items.length === 0 ? (
            <p className="cart-item-detail">
              Your cart is empty. Add vials from Best sellers to apply bundle
              pricing.
            </p>
          ) : (
            items.map(({ product, quantity }) => (
              <div key={product.id} className="cart-item-row">
                <img
                  alt={product.name}
                  className="cart-item-thumb"
                  src={product.image}
                />
                <div className="cart-item-info">
                  <p className="cart-item-name">{product.name}</p>
                  <p className="cart-item-detail">
                    {product.detail} · {product.priceLabel}
                  </p>
                </div>
                <div className="cart-qty-controls">
                  <button
                    type="button"
                    className="cart-qty-btn"
                    aria-label={`Decrease quantity of ${product.name}`}
                    onClick={() => onUpdateQty(product.id, -1)}
                  >
                    &minus;
                  </button>
                  <span>{quantity}</span>
                  <button
                    type="button"
                    className="cart-qty-btn"
                    aria-label={`Increase quantity of ${product.name}`}
                    onClick={() => onUpdateQty(product.id, 1)}
                  >
                    +
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="cart-drawer-footer">
          <div className="cart-summary-line">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="cart-summary-line">
            <span>
              Bundle discount{' '}
              {discountRate > 0 ? `(${Math.round(discountRate * 100)}%)` : '(add 3+ vials)'}
            </span>
            <span>&minus;${discountAmount.toFixed(2)}</span>
          </div>
          <div className="cart-summary-total">
            <span>Estimated total</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
