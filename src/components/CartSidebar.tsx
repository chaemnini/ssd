import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Trash2, Plus, Minus, ShoppingBag, CheckCircle, Receipt, Ticket } from 'lucide-react';
import { CartItem } from '../types';

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  currency: 'KRW' | 'USD';
}

export default function CartSidebar({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  currency
}: CartSidebarProps) {
  const [orderType, setOrderType] = useState<'takeout' | 'dinein'>('takeout');
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);
  const [ticketNumber, setTicketNumber] = useState('');

  const formatPrice = (priceInKRW: number) => {
    if (currency === 'USD') {
      const usdValue = (priceInKRW / 1200).toFixed(2);
      return `$${usdValue}`;
    }
    return `₩${priceInKRW.toLocaleString()}`;
  };

  const calculateSubtotal = () => {
    return cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  };

  const handleCheckout = () => {
    setIsCheckingOut(true);
    // Simulate API delay
    setTimeout(() => {
      const luckyNumber = Math.floor(100 + Math.random() * 900);
      setTicketNumber(`S-${luckyNumber}`);
      setIsCheckingOut(false);
      setCheckoutSuccess(true);
    }, 1500);
  };

  const handleFinishSuccess = () => {
    setCheckoutSuccess(false);
    onClearCart();
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Dark Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black z-50 pointer-events-auto"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.35 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-white border-l border-charcoal/10 shadow-2xl z-50 flex flex-col justify-between"
          >
            {/* Header */}
            <div className="p-6 border-b border-charcoal/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-ochre" />
                <h3 className="font-serif text-xl font-bold text-charcoal">Your Order Basket</h3>
              </div>
              <button
                onClick={onClose}
                className="p-2 text-charcoal hover:bg-charcoal/5 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 overflow-y-auto p-6 scrollbar-thin">
              {checkoutSuccess ? (
                /* Success screen with printable take-away ticket */
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center text-center py-8"
                >
                  <CheckCircle className="w-16 h-16 text-emerald-500 mb-6 animate-pulse" />
                  <h4 className="font-serif text-2xl font-bold text-charcoal mb-2">Order Confirmed!</h4>
                  <p className="font-sans text-xs text-slate-grey font-light max-w-xs mb-8">
                    Your fresh loaves are being prepared at the counter. Present your digital ticket to the barista for speed pickup.
                  </p>

                  {/* High contrast paper receipt card */}
                  <div className="w-full bg-[#FAF9F5] border border-charcoal/20 p-6 relative rounded-sm shadow-md flex flex-col items-center">
                    {/* Jagged border decoration */}
                    <div className="absolute top-0 left-0 right-0 h-1.5 flex overflow-hidden opacity-30">
                      {Array.from({ length: 20 }).map((_, i) => (
                        <span key={i} className="w-4 h-4 bg-white rotate-45 transform -translate-y-2 border border-charcoal/10 shrink-0" />
                      ))}
                    </div>

                    <Ticket className="w-8 h-8 text-ochre mb-3 mt-2" />
                    
                    <span className="font-sans text-[9px] uppercase tracking-widest text-[#C86A3D] font-bold">
                      Reservation Ticket No.
                    </span>
                    <span className="font-mono text-3xl font-black text-charcoal my-2 tracking-widest">
                      {ticketNumber}
                    </span>

                    <div className="w-full border-t border-dashed border-charcoal/15 my-4"></div>

                    {/* Receipt Details */}
                    <div className="w-full space-y-2.5 font-mono text-[10px] text-left text-slate-grey">
                      <div className="flex justify-between">
                        <span>EST. WAITING:</span>
                        <span className="text-charcoal font-bold">~ 12 Minutes</span>
                      </div>
                      <div className="flex justify-between">
                        <span>SERVICE TYPE:</span>
                        <span className="text-charcoal font-bold">{orderType.toUpperCase()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>TOTAL AMOUNT:</span>
                        <span className="text-[#C86A3D] font-bold">{formatPrice(calculateSubtotal())}</span>
                      </div>
                    </div>

                    <div className="w-full border-t border-dashed border-charcoal/15 my-4"></div>

                    {/* barcode mockup */}
                    <div className="w-full h-12 bg-white border border-charcoal/10 flex items-center justify-center overflow-hidden mb-2">
                      <div className="flex gap-0.5 justify-center w-5/6">
                        {Array.from({ length: 42 }).map((_, i) => (
                          <span
                            key={i}
                            className="bg-charcoal shrink-0"
                            style={{
                              width: i % 3 === 0 ? '1px' : i % 5 === 0 ? '3px' : '2px',
                              height: '28px'
                            }}
                          />
                        ))}
                      </div>
                    </div>
                    <span className="font-mono text-[8px] text-slate-grey/50">880 1956 7018 3</span>
                  </div>

                  <button
                    onClick={handleFinishSuccess}
                    className="w-full bg-charcoal text-white hover:bg-ochre py-3.5 mt-8 text-xs font-bold tracking-widest uppercase transition-all cursor-pointer"
                  >
                    Back To Storefront
                  </button>
                </motion.div>
              ) : cartItems.length === 0 ? (
                /* Empty Basket screen */
                <div className="h-full flex flex-col items-center justify-center text-center py-20 gap-4">
                  <div className="p-4 bg-off-white border border-charcoal/10">
                    <ShoppingBag className="w-8 h-8 text-slate-grey/40" />
                  </div>
                  <div>
                    <h4 className="font-serif text-lg font-bold text-charcoal mb-1">Your Basket is Empty</h4>
                    <p className="font-sans text-xs text-slate-grey font-light max-w-[240px]">
                      Add signature Sungsimdang buns to design your perfect morning spread.
                    </p>
                  </div>
                </div>
              ) : (
                /* Basket items list */
                <div className="space-y-6">
                  {cartItems.map((item) => (
                    <div key={item.product.id} className="flex gap-4 pb-5 border-b border-charcoal/5 items-start">
                      <div className="w-16 h-16 bg-warm-gray overflow-hidden border border-charcoal/10 shrink-0">
                        <img
                          alt={item.product.nameEn}
                          className="w-full h-full object-cover"
                          src={item.product.image}
                        />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <span className="font-sans text-[8px] uppercase tracking-wider text-ochre block">
                          {item.product.category}
                        </span>
                        <h4 className="font-serif text-sm font-semibold text-charcoal truncate">
                          {item.product.nameCn}
                        </h4>
                        <span className="text-xs text-slate-grey block mt-0.5">
                          {formatPrice(item.product.price)} each
                        </span>

                        <div className="flex items-center justify-between mt-3">
                          {/* Increment decrease buttons */}
                          <div className="flex border border-charcoal/10 items-center bg-[#FAF9F5]">
                            <button
                              disabled={item.quantity <= 1}
                              onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                              className="p-1 px-2 disabled:opacity-35 cursor-pointer text-slate-grey hover:text-charcoal"
                            >
                              <Minus className="w-2.5 h-2.5" />
                            </button>
                            <span className="px-2 font-mono text-xs font-semibold text-charcoal select-none">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                              className="p-1 px-2 cursor-pointer text-slate-grey hover:text-charcoal"
                            >
                              <Plus className="w-2.5 h-2.5" />
                            </button>
                          </div>

                          {/* Delete Item */}
                          <button
                            onClick={() => onRemoveItem(item.product.id)}
                            className="p-1.5 text-slate-grey hover:text-red-500 cursor-pointer transition-colors"
                            title="Remove item"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Order Options */}
                  <div className="pt-4 space-y-4">
                    <span className="font-sans text-[9px] uppercase tracking-widest text-[#4A5568] font-bold block mb-1">
                      Service preference
                    </span>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        onClick={() => setOrderType('takeout')}
                        className={`py-2.5 text-xs tracking-wider uppercase font-bold transition-all border cursor-pointer ${
                          orderType === 'takeout'
                            ? 'border-charcoal bg-charcoal text-white'
                            : 'border-charcoal/10 text-slate-grey bg-white hover:border-charcoal/35'
                        }`}
                      >
                        Takeout / Box
                      </button>
                      
                      <button
                        onClick={() => setOrderType('dinein')}
                        className={`py-2.5 text-xs tracking-wider uppercase font-bold transition-all border cursor-pointer ${
                          orderType === 'dinein'
                            ? 'border-charcoal bg-charcoal text-white'
                            : 'border-charcoal/10 text-slate-grey bg-white hover:border-charcoal/35'
                        }`}
                      >
                        Dine-In
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Sticky bottom totalizer section */}
            {!checkoutSuccess && cartItems.length > 0 && (
              <div className="p-6 border-t border-charcoal/10 bg-[#FAF9F5] space-y-4 shadow-[0_-4px_12px_rgba(0,0,0,0.02)]">
                <div className="space-y-2">
                  <div className="flex justify-between font-sans text-xs text-slate-grey">
                    <span>Item Count ({cartItems.reduce((acc, it) => acc + it.quantity, 0)})</span>
                    <span>{formatPrice(calculateSubtotal())}</span>
                  </div>
                  <div className="flex justify-between font-sans text-xs text-slate-grey">
                    <span>Tax & Preparation</span>
                    <span>Included</span>
                  </div>
                  <div className="flex justify-between border-t border-charcoal/10 pt-3 font-serif text-lg font-bold text-charcoal">
                    <span>Total Amount</span>
                    <span className="text-ochre">{formatPrice(calculateSubtotal())}</span>
                  </div>
                </div>

                <button
                  onClick={handleCheckout}
                  disabled={isCheckingOut}
                  className="w-full bg-charcoal text-white hover:bg-ochre py-3.5 text-xs font-bold tracking-widest uppercase transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {isCheckingOut ? (
                    <>
                      <Receipt className="w-4 h-4 animate-spin" />
                      <span>Printing Ticket...</span>
                    </>
                  ) : (
                    <>
                      <Receipt className="w-4 h-4" />
                      <span>Confirm Reservation</span>
                    </>
                  )}
                </button>
                <p className="font-sans text-[9px] text-slate-grey/65 text-center px-4 leading-relaxed">
                  Confirmation doesn’t charge actual billing; it secures your take-home carton for physical counter handoffs.
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
