import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { TrustMarquee } from './components/TrustMarquee';
import { ResearchAreas } from './components/ResearchAreas';
import { BestSellers } from './components/BestSellers';
import { QualitySteps } from './components/QualitySteps';
import { CoaSection } from './components/CoaSection';
import { StatsStrip } from './components/StatsStrip';
import { BundleSection } from './components/BundleSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { CartDrawer, type CartItem } from './components/CartDrawer';
import { BEST_SELLERS, type Product } from './data/catalog';

const INITIAL_CART: CartItem[] = [
  { product: BEST_SELLERS[0], quantity: 1 },
  { product: BEST_SELLERS[1], quantity: 1 },
];

export function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>(INITIAL_CART);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToCart = (product: Product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const handleUpdateQty = (productId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    if (value.trim()) {
      document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="page-shell">
      <Header
        cartCount={cartCount}
        searchOpen={searchOpen}
        searchQuery={searchQuery}
        onToggleSearch={() => setSearchOpen((open) => !open)}
        onSearchChange={handleSearchChange}
        onOpenCart={() => setCartOpen(true)}
      />

      <main style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Hero />
        <TrustMarquee />
        <ResearchAreas />
        <BestSellers
          searchQuery={searchQuery}
          onAddToCart={handleAddToCart}
          onResetSearch={() => setSearchQuery('')}
        />
        <QualitySteps />
        <CoaSection />
        <StatsStrip />
        <BundleSection />
        <FaqSection />
      </main>

      <Footer />

      <CartDrawer
        isOpen={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
      />
    </div>
  );
}

export default App;
