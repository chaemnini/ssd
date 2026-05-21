import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import SignatureSelection from './components/SignatureSelection';
import Story from './components/Story';
import Testimonials from './components/Testimonials';
import LocationSection from './components/LocationSection';
import Footer from './components/Footer';
import CartSidebar from './components/CartSidebar';
import BreadSelectorModal from './components/BreadSelectorModal';

import { PRODUCTS, REVIEWS } from './data';
import { Product, CartItem } from './types';

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [currency, setCurrency] = useState<'KRW' | 'USD'>('KRW');

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('sungsimdang_cart');
    if (savedCart) {
      try {
        const parsed = JSON.parse(savedCart);
        if (Array.isArray(parsed)) {
          setCartItems(parsed);
        }
      } catch (e) {
        console.error('Error parsing cart from storage:', e);
      }
    }
  }, []);

  // Save cart changes to localStorage
  const saveCartToStorage = (updatedCart: CartItem[]) => {
    setCartItems(updatedCart);
    localStorage.setItem('sungsimdang_cart', JSON.stringify(updatedCart));
  };

  const handleAddToOrder = (product: Product) => {
    const existingIndex = cartItems.findIndex(item => item.product.id === product.id);
    if (existingIndex > -1) {
      // Already in cart, increase quantity
      const updated = [...cartItems];
      updated[existingIndex].quantity += 1;
      saveCartToStorage(updated);
    } else {
      // Add new
      const updated = [...cartItems, { product, quantity: 1 }];
      saveCartToStorage(updated);
    }
    // Auto trigger slide open cart sidebar for feedback
    setCartOpen(true);
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    const updated = cartItems.map(item => {
      if (item.product.id === productId) {
        return { ...item, quantity: Math.max(1, quantity) };
      }
      return item;
    });
    saveCartToStorage(updated);
  };

  const handleRemoveItem = (productId: string) => {
    const updated = cartItems.filter(item => item.product.id !== productId);
    saveCartToStorage(updated);
  };

  const handleClearCart = () => {
    saveCartToStorage([]);
  };

  const handleToggleCurrency = () => {
    setCurrency(prev => (prev === 'KRW' ? 'USD' : 'KRW'));
  };

  // Smooth scroll helper
  const scrollToId = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const addedProductIds = cartItems.map(item => item.product.id);

  return (
    <div className="font-sans antialiased text-charcoal bg-off-white min-h-screen flex flex-col relative selection:bg-ochre selection:text-white">
      {/* Editorial Navigation Header */}
      <Header
        cartCount={totalCartCount}
        onOpenCart={() => setCartOpen(true)}
        currency={currency}
        onToggleCurrency={handleToggleCurrency}
      />

      {/* Main Sections */}
      <main className="flex-grow">
        {/* Hero Banner Section */}
        <Hero
          onLearnMoreClick={() => scrollToId('story')}
          onExploreProducts={() => scrollToId('products')}
        />

        {/* Signature Selection Showcase Grid with filters and details triggers */}
        <SignatureSelection
          products={PRODUCTS}
          onProductClick={(product) => setSelectedProduct(product)}
          onAddToOrder={handleAddToOrder}
          currency={currency}
          addedProductIds={addedProductIds}
        />

        {/* Storytelling Heritage Component */}
        <Story />

        {/* Testimonials Quote Blocks & Interactive Guest Notes Log */}
        <Testimonials initialReviews={REVIEWS} />

        {/* Location Section with dark coordinate vector schematic */}
        <LocationSection />
      </main>

      {/* Footer matching original design */}
      <Footer
        onStoryClick={() => scrollToId('story')}
        onProductsClick={() => scrollToId('products')}
      />

      {/* Sidebar Checkout Drawer */}
      <CartSidebar
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        currency={currency}
      />

      {/* Product Details Overview Overlay Modal */}
      <BreadSelectorModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToOrder={handleAddToOrder}
        currency={currency}
        isAdded={selectedProduct ? addedProductIds.includes(selectedProduct.id) : false}
      />
    </div>
  );
}
