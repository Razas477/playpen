import { useEffect } from 'react';
import { Lock, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { User } from 'firebase/auth';
import { AnimatePresence, motion } from 'motion/react';
import { formatAed, getProductUnitPrice, roundCurrency } from '../data/catalog';
import { computeDeliveryFee } from '../lib/storeDb';
import { CartItem, StoreSettings } from '../types/store';
import { ResilientImage } from './ResilientImage';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  user: User | null;
  storeSettings?: StoreSettings;
  onProceedToCheckout: () => void;
}

export function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  user,
  storeSettings,
  onProceedToCheckout,
}: CartDrawerProps) {
  const subtotal = roundCurrency(
    items.reduce(
      (sum, item) =>
        sum + roundCurrency(getProductUnitPrice(item.product, item.size) * item.quantity),
      0
    )
  );
  const freeShippingThreshold = storeSettings?.freeShippingThresholdAed ?? 750;
  const shippingFee = roundCurrency(computeDeliveryFee(subtotal, storeSettings));
  const total = roundCurrency(subtotal + shippingFee);
  const remainingForFree = roundCurrency(Math.max(0, freeShippingThreshold - subtotal));

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-[#0B2142]/45 backdrop-blur-[2px]"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Shopping Bag"
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-white border-l border-[#0B2142]/10 shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="px-4 sm:px-6 py-4 sm:py-5 border-b border-[#0B2142]/10 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-[#1672C2]">
                  PLAYPEN · Fast UAE Delivery
                </p>
                <h2 className="font-serif text-2xl font-extrabold text-[#0B2142]">
                  Your Shopping Cart
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close shopping cart"
                className="w-11 h-11 rounded-full border border-[#0B2142]/15 flex items-center justify-center text-[#0B2142] hover:bg-[#EDF4FC] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-5">
              {items.length === 0 ? (
                <div className="py-16 text-center">
                  <div className="w-14 h-14 mx-auto rounded-full bg-[#EDF4FC] flex items-center justify-center text-[#1672C2]">
                    <ShoppingBag className="w-6 h-6" />
                  </div>
                  <h3 className="mt-4 font-serif text-2xl font-extrabold text-[#0B2142]">
                    Your Cart is Empty
                  </h3>
                  <p className="mt-2 text-sm text-[#5B7394] max-w-xs mx-auto leading-relaxed">
                    Browse our mesh playpens, gate activity yards, foldable play mats, and ocean
                    balls to find the right fit for your home.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-6 min-h-[48px] px-7 py-3 rounded-full bg-[#0B2142] text-white text-sm font-semibold hover:bg-[#2B9DF4] transition-colors cursor-pointer"
                  >
                    Shop Now
                  </button>
                </div>
              ) : (
                <div className="space-y-5">
                  {/* Free UAE Delivery Bar */}
                  <div className={`rounded-2xl p-3.5 text-xs sm:text-[13px] ${remainingForFree === 0 ? 'bg-[#E8F4FE] text-[#1672C2]' : 'bg-[#F4F8FD] text-[#314866]'}`}>
                    {remainingForFree === 0 ? (
                      <span className="font-semibold text-[#1672C2]">
                        Free UAE delivery unlocked!
                      </span>
                    ) : (
                      <span>
                        Add <strong className="text-[#0B2142] tabular-nums">{formatAed(remainingForFree)}</strong> more for free UAE delivery.
                      </span>
                    )}
                    <div className="mt-2 h-1.5 w-full rounded-full bg-[#DCEBFA] overflow-hidden">
                      <div
                        className="h-full bg-[#2B9DF4] transition-all duration-300"
                        style={{
                          width: `${Math.min(100, (subtotal / freeShippingThreshold) * 100)}%`,
                        }}
                      />
                    </div>
                  </div>

                  {/* Items */}
                  <div className="divide-y divide-[#0B2142]/10">
                    <AnimatePresence initial={false}>
                      {items.map((item) => (
                        <motion.div
                          key={item.id}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, x: 24 }}
                          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                          className="py-4 flex gap-3.5"
                        >
                          <ResilientImage
                            src={item.product.image}
                            alt={item.product.name}
                            className="w-20 h-[60px] rounded-xl object-cover bg-[#EDF4FC] shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <h3 className="text-sm font-semibold text-[#0B2142] leading-snug">
                                {item.product.name}
                              </h3>
                              <button
                                type="button"
                                onClick={() => onRemoveItem(item.id)}
                                aria-label={`Remove ${item.product.name}`}
                                className="text-[#5B7394] hover:text-[#0B2142] w-9 h-9 -mr-1.5 -mt-1.5 flex items-center justify-center cursor-pointer shrink-0"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                            <p className="mt-0.5 text-xs text-[#5B7394]">
                              {item.size} · {item.color}
                            </p>
                            <div className="mt-3 flex items-center justify-between">
                              <div className="inline-flex items-center rounded-full border border-[#0B2142]/15 bg-[#F4F8FD] p-0.5">
                                <button
                                  type="button"
                                  onClick={() => onUpdateQty(item.id, -1)}
                                  aria-label="Decrease quantity"
                                  className="w-9 h-9 rounded-full flex items-center justify-center text-[#0B2142] hover:bg-[#DCEBFA] cursor-pointer"
                                >
                                  <Minus className="w-3.5 h-3.5" />
                                </button>
                                <span className="px-2.5 text-xs font-semibold tabular-nums text-[#0B2142]">
                                  {item.quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => onUpdateQty(item.id, 1)}
                                  aria-label="Increase quantity"
                                  className="w-9 h-9 rounded-full flex items-center justify-center text-[#0B2142] hover:bg-[#DCEBFA] cursor-pointer"
                                >
                                  <Plus className="w-3.5 h-3.5" />
                                </button>
                              </div>
                              <span className="text-sm font-bold text-[#0B2142] tabular-nums">
                                {formatAed(
                                  getProductUnitPrice(item.product, item.size) * item.quantity
                                )}
                              </span>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="px-4 sm:px-6 py-4 sm:py-5 pb-safe border-t border-[#0B2142]/10 bg-[#F4F8FD] space-y-3">
                <div className="space-y-1.5 text-xs sm:text-[13px] text-[#314866]">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="tabular-nums font-semibold text-[#0B2142]">
                      {formatAed(subtotal)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>UAE Delivery</span>
                    <span className="tabular-nums font-semibold text-[#0B2142]">
                      {shippingFee === 0 ? 'Free' : formatAed(shippingFee)}
                    </span>
                  </div>
                  <div className="pt-2 border-t border-[#0B2142]/10 flex justify-between text-base font-bold text-[#0B2142]">
                    <span>Total (Includes VAT)</span>
                    <span className="tabular-nums">{formatAed(total)}</span>
                  </div>
                </div>

                {items.length > 5 && (
                  <div className="rounded-xl bg-[#F7E8E6] border border-[#993A32]/25 px-3.5 py-2.5 text-xs font-medium text-[#6F251F]">
                    Single orders support up to 5 distinct items at once. Please remove extra items to proceed.
                  </div>
                )}

                <button
                  type="button"
                  disabled={items.length > 5}
                  onClick={onProceedToCheckout}
                  className="w-full min-h-[48px] py-3.5 rounded-full bg-[#2B9DF4] text-white text-sm font-semibold hover:bg-[#1E8AE0] transition-colors disabled:opacity-50 inline-flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                >
                  {!user && <Lock className="w-4 h-4" aria-hidden="true" />}
                  <span>
                    {user
                      ? 'Proceed to Checkout'
                      : 'Sign In to Checkout'}
                  </span>
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
