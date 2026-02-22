/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  MapPin, 
  Bell, 
  ShoppingCart, 
  Star, 
  Clock, 
  ChevronRight, 
  ChevronLeft, 
  Plus, 
  Minus, 
  Home, 
  Compass, 
  ReceiptText, 
  MessageSquare, 
  User,
  UtensilsCrossed,
  ShoppingBasket,
  Stethoscope,
  Flower2,
  IceCream,
  Cookie,
  Wine,
  Sparkles,
  Fish,
  LayoutGrid,
  Info,
  Wallet,
  CreditCard,
  Lock,
  Phone,
  Trash2,
  TrendingUp,
  PlusCircle,
  MoreHorizontal,
  Store as StoreIcon
} from 'lucide-react';
import { View, Store, MenuItem, CartItem, OrderStatus } from './types';
import { STORES, MENU_ITEMS } from './constants';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('home');
  const [selectedStore, setSelectedStore] = useState<Store | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isDarkMode, setIsDarkMode] = useState(false);

  const cartTotal = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }, [cart]);

  const addToCart = (item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (itemId: string) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === itemId);
      if (existing && existing.quantity > 1) {
        return prev.map(i => i.id === itemId ? { ...i, quantity: i.quantity - 1 } : i);
      }
      return prev.filter(i => i.id !== itemId);
    });
  };

  const renderHome = () => (
    <div className="pb-24">
      <header className="sticky top-0 z-50 bg-background-light/95 backdrop-blur-md px-4 pt-4 pb-2">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-1 group cursor-pointer">
            <MapPin className="text-primary size-5" />
            <span className="font-bold text-base truncate max-w-[180px]">Deliver to: 123 Main St</span>
            <ChevronRight className="text-slate-400 size-4 rotate-90" />
          </div>
          <div className="flex gap-3">
            <button className="relative p-1">
              <Bell className="text-slate-700 size-6" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full border-2 border-background-light"></span>
            </button>
            <button className="p-1" onClick={() => setCurrentView('checkout')}>
              <ShoppingCart className="text-slate-700 size-6" />
            </button>
          </div>
        </div>
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="text-slate-400 size-5" />
          </div>
          <input 
            className="block w-full pl-10 pr-4 py-2.5 bg-white border-none rounded-xl text-sm placeholder:text-slate-400 focus:ring-2 focus:ring-primary/50 shadow-sm" 
            placeholder="Search for food, groceries, or stores..." 
            type="text"
          />
          <button className="absolute inset-y-0 right-0 pr-3 flex items-center text-primary font-semibold text-sm">
            Search
          </button>
        </div>
      </header>

      <section className="px-4 py-4 grid grid-cols-5 gap-y-4 gap-x-2">
        {[
          { icon: UtensilsCrossed, label: 'Food', color: 'bg-orange-100 text-primary' },
          { icon: ShoppingBasket, label: 'Grocery', color: 'bg-green-100 text-green-600' },
          { icon: Stethoscope, label: 'Pharmacy', color: 'bg-blue-100 text-blue-600' },
          { icon: Flower2, label: 'Flowers', color: 'bg-pink-100 text-pink-600' },
          { icon: IceCream, label: 'Dessert', color: 'bg-purple-100 text-purple-600' },
          { icon: Cookie, label: 'Snacks', color: 'bg-yellow-100 text-yellow-600' },
          { icon: Wine, label: 'Liquor', color: 'bg-red-100 text-red-600' },
          { icon: Sparkles, label: 'Beauty', color: 'bg-cyan-100 text-cyan-600' },
          { icon: Fish, label: 'Meat', color: 'bg-emerald-100 text-emerald-600' },
          { icon: LayoutGrid, label: 'More', color: 'bg-slate-200 text-slate-600' },
        ].map((cat, i) => (
          <div key={i} className="flex flex-col items-center gap-1.5 cursor-pointer">
            <div className={`w-12 h-12 rounded-2xl ${cat.color} flex items-center justify-center`}>
              <cat.icon className="size-6" />
            </div>
            <span className="text-[11px] font-medium text-center">{cat.label}</span>
          </div>
        ))}
      </section>

      <section className="mt-2 overflow-x-auto no-scrollbar flex gap-3 px-4 pb-4">
        <div className="min-w-[300px] h-32 rounded-xl bg-primary/10 relative overflow-hidden flex-shrink-0">
          <img src="https://picsum.photos/seed/food1/600/300" className="absolute inset-0 w-full h-full object-cover" alt="Promo" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent p-4 flex flex-col justify-center">
            <h3 className="text-white font-bold text-lg">Flash Sale</h3>
            <p className="text-white/90 text-sm">Up to 50% Off Today</p>
            <button className="mt-2 w-max px-3 py-1 bg-primary text-white text-xs font-bold rounded-lg uppercase tracking-wide">Shop Now</button>
          </div>
        </div>
        <div className="min-w-[300px] h-32 rounded-xl bg-primary/10 relative overflow-hidden flex-shrink-0">
          <img src="https://picsum.photos/seed/food2/600/300" className="absolute inset-0 w-full h-full object-cover" alt="Promo" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent p-4 flex flex-col justify-center">
            <h3 className="text-white font-bold text-lg">Free Delivery</h3>
            <p className="text-white/90 text-sm">On your first 3 grocery orders</p>
            <button className="mt-2 w-max px-3 py-1 bg-primary text-white text-xs font-bold rounded-lg uppercase tracking-wide">Redeem</button>
          </div>
        </div>
      </section>

      <section className="sticky top-[108px] z-40 bg-background-light/95 backdrop-blur-md px-4 py-2 border-y border-slate-200">
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          <button className="px-3 py-1.5 bg-primary text-white text-xs font-bold rounded-lg whitespace-nowrap">Sort: Best Match</button>
          <button className="px-3 py-1.5 bg-white border border-slate-200 text-xs font-medium rounded-lg whitespace-nowrap">Nearby</button>
          <button className="px-3 py-1.5 bg-white border border-slate-200 text-xs font-medium rounded-lg whitespace-nowrap">Rating 4.5+</button>
          <button className="px-3 py-1.5 bg-white border border-slate-200 text-xs font-medium rounded-lg whitespace-nowrap">Free Delivery</button>
        </div>
      </section>

      <section className="px-4 py-4 space-y-6">
        {STORES.map(store => (
          <motion.div 
            key={store.id} 
            className="flex flex-col gap-3 group cursor-pointer"
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              setSelectedStore(store);
              setCurrentView('menu');
            }}
          >
            <div className="relative w-full aspect-[2/1] rounded-xl overflow-hidden bg-slate-200">
              <img src={store.image} className="absolute inset-0 w-full h-full object-cover transition-transform group-hover:scale-105" alt={store.name} />
              {store.tags.map(tag => (
                <div key={tag} className="absolute top-3 left-3 px-2 py-1 bg-primary text-white text-[10px] font-bold rounded">{tag}</div>
              ))}
              <div className="absolute bottom-3 right-3 px-2 py-1 bg-white/90 backdrop-blur rounded text-[11px] font-bold">{store.deliveryTime}</div>
            </div>
            <div className="flex flex-col">
              <div className="flex justify-between items-start">
                <h4 className="font-bold text-lg leading-tight">{store.name}</h4>
                <div className="flex items-center gap-0.5 text-primary">
                  <Star className="size-3 fill-primary" />
                  <span className="text-sm font-bold">{store.rating}</span>
                  <span className="text-slate-400 text-xs font-normal ml-0.5">({store.reviews})</span>
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-500 mt-1">
                <span>{store.category}</span>
                <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                <span>{store.deliveryFee}</span>
              </div>
              <div className="flex gap-2 mt-2">
                {store.promos.map((promo, i) => (
                  <span key={i} className={`px-2 py-0.5 text-[10px] font-bold rounded border ${i === 0 ? 'bg-red-50 text-red-600 border-red-100' : 'bg-orange-50 text-primary border-orange-100'}`}>
                    {promo}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </section>
    </div>
  );

  const renderMenu = () => (
    <div className="relative flex h-screen w-full flex-col overflow-hidden bg-white">
      <header className="bg-white pt-4 px-4 pb-2 shrink-0 z-20 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <button className="text-slate-900 p-1" onClick={() => setCurrentView('home')}>
            <ChevronLeft className="size-6" />
          </button>
          <div className="flex gap-4">
            <button className="text-slate-900 p-1"><Search className="size-6" /></button>
            <button className="text-slate-900 p-1"><MoreHorizontal className="size-6" /></button>
          </div>
        </div>
        <div className="flex gap-4 items-start">
          <div className="bg-slate-100 rounded-xl h-20 w-20 shadow-md overflow-hidden">
            <img src={selectedStore?.image} className="w-full h-full object-cover" alt="Logo" />
          </div>
          <div className="flex flex-col flex-1">
            <h1 className="text-xl font-bold leading-tight tracking-tight">{selectedStore?.name}</h1>
            <div className="flex items-center gap-1 mt-1">
              <Star className="text-primary size-4 fill-primary" />
              <p className="text-slate-600 text-sm font-semibold">{selectedStore?.rating}</p>
              <span className="text-slate-300 mx-1">•</span>
              <p className="text-slate-600 text-sm">{selectedStore?.deliveryTime}</p>
            </div>
            <p className="text-slate-500 text-xs mt-1">{selectedStore?.deliveryFee} • $15.00 Min. Order</p>
          </div>
        </div>
      </header>

      <main className="flex flex-1 overflow-hidden relative">
        <nav className="w-24 bg-slate-100 overflow-y-auto no-scrollbar shrink-0">
          <ul className="flex flex-col">
            {['Popular', 'Main Dish', 'Sides', 'Beverages', 'Desserts', 'Offers'].map((cat, i) => (
              <li key={cat}>
                <a className={`flex flex-col items-center justify-center py-5 px-2 ${i === 0 ? 'bg-white text-primary font-bold border-l-4 border-primary' : 'text-slate-500 font-medium'}`} href="#">
                  <span className="text-[11px] text-center">{cat}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <section className="flex-1 bg-white overflow-y-auto no-scrollbar px-4 pb-32">
          <h3 className="text-lg font-bold py-4 sticky top-0 bg-white z-10">Popular Items</h3>
          <div className="flex flex-col gap-6">
            {MENU_ITEMS.map(item => (
              <div key={item.id} className="flex gap-3">
                <div className="bg-slate-100 rounded-lg size-24 shrink-0 shadow-sm overflow-hidden">
                  <img src={item.image} className="w-full h-full object-cover" alt={item.name} />
                </div>
                <div className="flex flex-col flex-1 justify-between py-0.5">
                  <div>
                    <p className="text-slate-900 font-bold leading-snug">{item.name}</p>
                    <p className="text-slate-500 text-xs mt-1 line-clamp-2">{item.description}</p>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <p className="text-slate-900 font-bold">${item.price}</p>
                    <div className="flex items-center gap-3">
                      {cart.find(i => i.id === item.id) && (
                        <>
                          <button 
                            className="size-8 rounded-full border border-slate-200 text-slate-400 flex items-center justify-center active:scale-95 transition-transform"
                            onClick={() => removeFromCart(item.id)}
                          >
                            <Minus className="size-4" />
                          </button>
                          <span className="text-sm font-bold">{cart.find(i => i.id === item.id)?.quantity}</span>
                        </>
                      )}
                      <button 
                        className="size-8 rounded-full bg-primary text-white flex items-center justify-center shadow-md active:scale-95 transition-transform"
                        onClick={() => addToCart(item)}
                      >
                        <Plus className="size-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {cart.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 p-4 pb-8 bg-gradient-to-t from-white via-white/90 to-transparent pointer-events-none">
          <div className="max-w-md mx-auto pointer-events-auto">
            <button 
              className="w-full bg-primary rounded-xl p-4 flex items-center justify-between shadow-2xl shadow-primary/40 active:scale-[0.98] transition-all"
              onClick={() => setCurrentView('checkout')}
            >
              <div className="flex items-center gap-3">
                <div className="relative">
                  <ShoppingBasket className="text-white size-7" />
                  <div className="absolute -top-2 -right-2 bg-white text-primary text-[10px] font-bold h-5 w-5 rounded-full flex items-center justify-center border-2 border-primary">
                    {cart.reduce((s, i) => s + i.quantity, 0)}
                  </div>
                </div>
                <div className="flex flex-col items-start">
                  <span className="text-white font-bold text-lg leading-none">${cartTotal.toFixed(2)}</span>
                  <span className="text-white/80 text-[10px] uppercase tracking-wider font-semibold">Includes Taxes & Fees</span>
                </div>
              </div>
              <div className="flex items-center gap-1 text-white font-bold">
                <span>View Cart</span>
                <ChevronRight className="size-4" />
              </div>
            </button>
          </div>
        </div>
      )}
    </div>
  );

  const renderCheckout = () => (
    <div className="bg-background-light min-h-screen flex flex-col">
      <div className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="flex items-center justify-between px-4 h-14">
          <button className="w-10 h-10 flex items-center justify-start text-slate-900" onClick={() => setCurrentView('menu')}>
            <ChevronLeft className="size-6" />
          </button>
          <h1 className="text-lg font-bold flex-1 text-center">Checkout</h1>
          <div className="w-10"></div>
        </div>
      </div>

      <main className="flex-1 pb-32">
        <div className="relative w-full h-40 bg-slate-200 overflow-hidden">
          <img src="https://picsum.photos/seed/map/800/400" className="absolute inset-0 w-full h-full object-cover" alt="Map" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-primary text-white p-2 rounded-full shadow-lg border-2 border-white">
              <MapPin className="size-6" />
            </div>
          </div>
        </div>

        <div className="mx-4 -mt-6 relative z-10 bg-white rounded-xl shadow-sm border border-slate-100 p-4">
          <div className="flex justify-between items-start mb-2">
            <div className="flex items-center gap-2">
              <Home className="text-primary size-5" />
              <span className="font-bold text-base">Home</span>
            </div>
            <button className="text-primary text-sm font-semibold">Change</button>
          </div>
          <p className="text-slate-900 font-medium">Alex Johnson • +1 (555) 098-7654</p>
          <p className="text-slate-500 text-sm mt-1 leading-relaxed">123 Market St, Suite 450, San Francisco, CA 94103</p>
        </div>

        <div className="mt-6 px-4">
          <h3 className="text-lg font-bold mb-3">Order Summary</h3>
          <div className="bg-white rounded-xl overflow-hidden border border-slate-100">
            {cart.map(item => (
              <div key={item.id} className="flex items-center gap-4 p-4 border-b border-slate-50 last:border-0">
                <div className="w-16 h-16 rounded-lg bg-slate-100 overflow-hidden shrink-0">
                  <img src={item.image} className="w-full h-full object-cover" alt={item.name} />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-slate-900">{item.name}</p>
                  <p className="text-sm text-slate-500">Qty: {item.quantity}</p>
                  <div className="flex justify-between items-center mt-1">
                    <span className="font-bold">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 px-4">
          <div className="bg-white rounded-xl p-4 border border-slate-100 space-y-3">
            <div className="flex justify-between text-slate-600">
              <span>Subtotal</span>
              <span className="font-medium text-slate-900">${cartTotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Delivery Fee</span>
              <div className="flex gap-2 items-center">
                <span className="line-through text-xs opacity-50">$2.99</span>
                <span className="font-medium text-primary">Free</span>
              </div>
            </div>
            <div className="flex justify-between text-slate-600">
              <div className="flex items-center gap-1">
                <span>Platform Service Fee</span>
                <Info className="size-4 opacity-60" />
              </div>
              <span className="font-medium text-slate-900">$1.20</span>
            </div>
            <div className="pt-3 border-t border-slate-100 flex justify-between items-center">
              <span className="font-bold text-lg">Total</span>
              <span className="font-bold text-xl text-primary">${(cartTotal + 1.2).toFixed(2)}</span>
            </div>
          </div>
        </div>

        <div className="mt-6 px-4">
          <h3 className="text-lg font-bold mb-3">Payment Method</h3>
          <div className="bg-white rounded-xl border border-slate-100 divide-y divide-slate-50">
            <label className="flex items-center gap-4 p-4 cursor-pointer">
              <div className="w-10 h-10 rounded bg-slate-100 flex items-center justify-center">
                <Wallet className="text-indigo-600 size-6" />
              </div>
              <div className="flex-1">
                <p className="font-semibold">Digital Wallet</p>
                <p className="text-xs text-slate-500">Balance: $142.50</p>
              </div>
              <input defaultChecked className="w-5 h-5 text-primary border-slate-300 focus:ring-primary" name="payment" type="radio" />
            </label>
            <label className="flex items-center gap-4 p-4 cursor-pointer">
              <div className="w-10 h-10 rounded bg-slate-100 flex items-center justify-center">
                <CreditCard className="text-slate-600 size-6" />
              </div>
              <div className="flex-1">
                <p className="font-semibold">Credit Card</p>
                <p className="text-xs text-slate-500">Visa •••• 4242</p>
              </div>
              <input className="w-5 h-5 text-primary border-slate-300 focus:ring-primary" name="payment" type="radio" />
            </label>
          </div>
          <div className="mt-4 flex items-center justify-center gap-2 text-slate-400 text-xs">
            <Lock className="size-4" />
            <span>Secure SSL Encryption</span>
          </div>
        </div>
      </main>

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-4 pt-4 pb-8 shadow-[0_-10px_20px_rgba(0,0,0,0.05)]">
        <div className="max-w-md mx-auto flex items-center gap-4">
          <div className="flex flex-col">
            <span className="text-xs text-slate-500 font-medium">Total Price</span>
            <span className="text-xl font-bold text-slate-900">${(cartTotal + 1.2).toFixed(2)}</span>
          </div>
          <button 
            className="flex-1 bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/30 transition-all flex items-center justify-center gap-2"
            onClick={() => setCurrentView('tracking')}
          >
            <span>Pay Now</span>
            <ChevronRight className="size-5" />
          </button>
        </div>
      </div>
    </div>
  );

  const renderTracking = () => (
    <div className="relative mx-auto max-w-[430px] h-screen bg-white overflow-hidden flex flex-col">
      <div className="absolute top-0 left-0 right-0 z-20 p-4 flex items-center justify-between">
        <button className="bg-white/90 backdrop-blur-md size-10 flex items-center justify-center rounded-full shadow-lg text-slate-900" onClick={() => setCurrentView('home')}>
          <ChevronLeft className="size-6" />
        </button>
        <div className="bg-white/90 backdrop-blur-md px-4 py-2 rounded-full shadow-lg flex items-center gap-2">
          <span className="text-sm font-bold text-slate-900">Order #2940-X1</span>
        </div>
        <button className="bg-white/90 backdrop-blur-md size-10 flex items-center justify-center rounded-full shadow-lg text-slate-900">
          <Info className="size-6" />
        </button>
      </div>

      <div className="relative flex-1 bg-slate-200 overflow-hidden">
        <img src="https://picsum.photos/seed/tracking/800/1200" className="absolute inset-0 w-full h-full object-cover" alt="Map" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-white pointer-events-none"></div>
        
        <div className="absolute top-[240px] right-[110px] z-10 flex flex-col items-center">
          <div className="bg-primary text-white p-2 rounded-xl shadow-xl border-2 border-white transform rotate-12">
            <UtensilsCrossed className="size-6" />
          </div>
          <div className="w-2 h-2 bg-primary rounded-full mt-1 animate-ping"></div>
        </div>

        <div className="absolute bottom-[140px] left-[90px] z-10">
          <div className="bg-slate-900 text-white p-2 rounded-xl shadow-xl border-2 border-white">
            <Home className="size-6" />
          </div>
          <div className="mt-2 bg-white px-2 py-1 rounded-lg shadow-md text-[10px] font-bold text-slate-900 uppercase tracking-wider">You</div>
        </div>
      </div>

      <div className="relative z-30 bg-white rounded-t-[2.5rem] shadow-[0_-10px_40px_rgba(0,0,0,0.1)] -mt-12 pt-2">
        <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto my-3"></div>
        <div className="px-6 py-4">
          <div className="flex justify-between items-end mb-6">
            <div>
              <p className="text-slate-500 text-sm font-medium">Estimated Arrival</p>
              <h2 className="text-3xl font-bold text-slate-900 mt-1">12:45 PM <span className="text-primary text-lg font-semibold">(15 min)</span></h2>
            </div>
            <div className="bg-primary/10 px-3 py-1 rounded-full">
              <span className="text-primary text-xs font-bold uppercase tracking-widest">In Transit</span>
            </div>
          </div>

          <div className="relative flex items-center justify-between mb-8">
            <div className="absolute top-1/2 left-0 w-full h-1 bg-slate-100 -translate-y-1/2 z-0"></div>
            <div className="absolute top-1/2 left-0 w-[66%] h-1 bg-primary -translate-y-1/2 z-0"></div>
            
            <div className="relative z-10 flex flex-col items-center gap-2">
              <div className="size-4 rounded-full bg-primary border-4 border-white shadow-sm"></div>
              <span className="text-[10px] font-bold text-slate-400 uppercase">Confirmed</span>
            </div>
            <div className="relative z-10 flex flex-col items-center gap-2">
              <div className="size-4 rounded-full bg-primary border-4 border-white shadow-sm"></div>
              <span className="text-[10px] font-bold text-slate-400 uppercase">Preparing</span>
            </div>
            <div className="relative z-10 flex flex-col items-center gap-2">
              <div className="size-8 rounded-full bg-primary border-4 border-white shadow-lg flex items-center justify-center">
                <UtensilsCrossed className="text-white size-4" />
              </div>
              <span className="text-[10px] font-bold text-primary uppercase">On the way</span>
            </div>
            <div className="relative z-10 flex flex-col items-center gap-2">
              <div className="size-4 rounded-full bg-slate-200 border-4 border-white shadow-sm"></div>
              <span className="text-[10px] font-bold text-slate-400 uppercase">Arrived</span>
            </div>
          </div>

          <div className="bg-background-light rounded-2xl p-4 flex items-center gap-4 border border-slate-100">
            <div className="relative">
              <img alt="Driver" className="size-14 rounded-xl object-cover" src="https://picsum.photos/seed/driver/100/100" />
              <div className="absolute -bottom-1 -right-1 bg-green-500 size-4 border-2 border-white rounded-full"></div>
            </div>
            <div className="flex-1">
              <h4 className="text-slate-900 font-bold">Carlos Rodriguez</h4>
              <div className="flex items-center gap-1 text-slate-500 text-xs">
                <Star className="text-yellow-500 size-3 fill-yellow-500" />
                <span className="font-bold text-slate-700">4.9</span>
                <span className="mx-1">•</span>
                <span>Honda Super Cub</span>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="size-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-primary shadow-sm"><MessageSquare className="size-6" /></button>
              <button className="size-12 rounded-xl bg-primary flex items-center justify-center text-white shadow-lg shadow-primary/20"><Phone className="size-6" /></button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderSeller = () => (
    <div className="w-full max-w-[430px] mx-auto bg-background-light min-h-screen flex flex-col relative shadow-2xl">
      <header className="sticky top-0 z-30 bg-background-light/80 backdrop-blur-md px-4 py-3 flex items-center justify-between border-b border-primary/10">
        <div className="flex items-center gap-3">
          <button className="w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-sm" onClick={() => setCurrentView('home')}>
            <ChevronLeft className="text-slate-600 size-6" />
          </button>
          <h1 className="text-lg font-bold">Shop Dashboard</h1>
        </div>
        <button className="w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-sm">
          <MoreHorizontal className="text-slate-600 size-6" />
        </button>
      </header>

      <main className="flex-1 overflow-y-auto pb-32">
        <section className="px-4 pt-6">
          <div className="bg-gradient-to-br from-primary to-orange-600 rounded-xl p-5 text-white shadow-lg shadow-primary/20">
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-white/80 text-sm font-medium">Daily Sales Revenue</p>
                <h2 className="text-3xl font-bold mt-1">¥4,250.00</h2>
              </div>
              <div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm">
                <TrendingUp className="size-6" />
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm font-medium">
              <span className="bg-white/20 px-2 py-0.5 rounded-full">+12.5%</span>
              <span className="text-white/70">vs yesterday</span>
            </div>
          </div>
        </section>

        <section className="px-4 pt-6 pb-2">
          <button className="w-full bg-primary hover:bg-orange-600 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all active:scale-95 shadow-md shadow-primary/30">
            <PlusCircle className="size-6" />
            <span>Add New Product</span>
          </button>
        </section>

        <div className="flex gap-4 px-4 py-4 overflow-x-auto no-scrollbar">
          <button className="whitespace-nowrap px-4 py-2 rounded-full bg-primary text-white text-sm font-bold">All Products (24)</button>
          <button className="whitespace-nowrap px-4 py-2 rounded-full bg-white text-slate-600 text-sm font-medium border border-slate-200">Food & Drink</button>
          <button className="whitespace-nowrap px-4 py-2 rounded-full bg-white text-slate-600 text-sm font-medium border border-slate-200">Desserts</button>
        </div>

        <section className="px-4 space-y-4">
          <h3 className="font-bold text-slate-800 text-base">Product List</h3>
          {[
            { name: 'Spicy Chicken Burger', price: '¥45.00', stock: '42 units', status: 'IN STOCK', color: 'bg-green-100 text-green-700', img: STORES[2].image },
            { name: 'Iced Americano', price: '¥22.00', stock: '8 units', status: 'LOW STOCK', color: 'bg-orange-100 text-orange-700', img: 'https://picsum.photos/seed/coffee/200/200' },
            { name: 'Glazed Donut', price: '¥12.00', stock: '0 units', status: 'OUT OF STOCK', color: 'bg-slate-200 text-slate-500', img: 'https://picsum.photos/seed/donut/200/200' },
          ].map((prod, i) => (
            <div key={i} className="bg-white rounded-xl p-3 flex gap-4 shadow-sm border border-slate-100">
              <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0 bg-slate-100">
                <img className="w-full h-full object-cover" src={prod.img} alt={prod.name} />
              </div>
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start">
                    <h4 className="font-bold text-slate-900 leading-tight">{prod.name}</h4>
                    <span className={`${prod.color} text-[10px] font-bold px-2 py-0.5 rounded-full uppercase`}>{prod.status}</span>
                  </div>
                  <p className="text-primary font-bold mt-1">{prod.price}</p>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-xs text-slate-400 font-medium">Stock: {prod.stock}</span>
                  <div className="flex gap-2">
                    <button className="p-1.5 rounded-lg bg-slate-100 text-slate-600"><MoreHorizontal className="size-4" /></button>
                    <button className="p-1.5 rounded-lg bg-red-50 text-red-500"><Trash2 className="size-4" /></button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </section>
      </main>
    </div>
  );

  return (
    <div className="flex justify-center bg-slate-100 min-h-screen">
      <div className="w-full max-w-[430px] bg-background-light min-h-screen shadow-2xl relative flex flex-col overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentView}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
            className="flex-1 overflow-y-auto no-scrollbar"
          >
            {currentView === 'home' && renderHome()}
            {currentView === 'menu' && renderMenu()}
            {currentView === 'checkout' && renderCheckout()}
            {currentView === 'tracking' && renderTracking()}
            {currentView === 'seller' && renderSeller()}
          </motion.div>
        </AnimatePresence>

        {/* Bottom Navigation */}
        <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-white border-t border-slate-200 pb-8 pt-3 px-6 flex justify-between items-center z-50">
          <button 
            className={`flex flex-col items-center gap-1 ${currentView === 'home' ? 'text-primary' : 'text-slate-400'}`}
            onClick={() => setCurrentView('home')}
          >
            <Home className="size-6" />
            <span className="text-[10px] font-medium">Home</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-slate-400">
            <Compass className="size-6" />
            <span className="text-[10px] font-medium">Discover</span>
          </button>
          <button 
            className={`flex flex-col items-center gap-1 ${currentView === 'tracking' ? 'text-primary' : 'text-slate-400'}`}
            onClick={() => setCurrentView('tracking')}
          >
            <ReceiptText className="size-6" />
            <span className="text-[10px] font-medium">Orders</span>
          </button>
          <button 
            className={`flex flex-col items-center gap-1 ${currentView === 'seller' ? 'text-primary' : 'text-slate-400'}`}
            onClick={() => setCurrentView('seller')}
          >
            <StoreIcon className="size-6" />
            <span className="text-[10px] font-medium">Merchant</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-slate-400">
            <User className="size-6" />
            <span className="text-[10px] font-medium">Profile</span>
          </button>
        </nav>
      </div>
    </div>
  );
}
