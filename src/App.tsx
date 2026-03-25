/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  Bell, 
  User, 
  Store, 
  ChevronRight, 
  Star, 
  Heart, 
  ShoppingCart, 
  Plus, 
  Minus, 
  ArrowLeft, 
  Share2, 
  CheckCircle2,
  Trash2,
  ArrowRight,
  Home as HomeIcon,
  ShoppingBag,
  Settings,
  LogOut,
  Package,
  CreditCard,
  MapPin,
  Shield,
  HelpCircle,
  Monitor,
  Shirt,
  Home,
  Dumbbell,
  Scissors,
  Gamepad2,
  Check
} from 'lucide-react';
import { Product, CartItem, Screen, Category } from './types';
import { useStoreData } from './api';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);

  // Persistence (optional for demo but good)
  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    const savedWishlist = localStorage.getItem('wishlist');
    if (savedCart) setCart(JSON.parse(savedCart));
    if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
  }, []);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
  }, [cart, wishlist]);

  const addToCart = (product: Product, quantity = 1) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item);
      }
      return [...prev, { ...product, quantity }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === productId) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const toggleWishlist = (productId: string) => {
    setWishlist(prev => 
      prev.includes(productId) ? prev.filter(id => id !== productId) : [...prev, productId]
    );
  };

  const navigateToProduct = (product: Product) => {
    setSelectedProduct(product);
    setCurrentScreen('product-detail');
  };

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="max-w-md mx-auto min-h-screen bg-background-light flex flex-col relative overflow-hidden shadow-2xl">
      <AnimatePresence mode="wait">
        {currentScreen === 'home' && (
          <HomeScreen 
            onNavigate={navigateToProduct} 
            onSwitchScreen={setCurrentScreen}
            onToggleWishlist={toggleWishlist}
            wishlist={wishlist}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onSelectCategory={(catId: string) => {
              setSelectedCategory(catId);
              setCurrentScreen('shop');
            }}
          />
        )}
        {currentScreen === 'shop' && (
          <ShopScreen 
            onNavigate={navigateToProduct} 
            onSwitchScreen={setCurrentScreen}
            onToggleWishlist={toggleWishlist}
            wishlist={wishlist}
            onAddToCart={addToCart}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />
        )}
        {currentScreen === 'product-detail' && selectedProduct && (
          <ProductDetailScreen 
            product={selectedProduct} 
            onBack={() => setCurrentScreen('home')}
            onAddToCart={addToCart}
            onToggleWishlist={toggleWishlist}
            wishlist={wishlist}
          />
        )}
        {currentScreen === 'wishlist' && (
          <WishlistScreen 
            wishlist={wishlist}
            onNavigate={navigateToProduct}
            onToggleWishlist={toggleWishlist}
            onAddToCart={addToCart}
            onSwitchScreen={setCurrentScreen}
          />
        )}
        {currentScreen === 'cart' && (
          <CartScreen 
            cart={cart}
            onUpdateQuantity={updateQuantity}
            onRemove={removeFromCart}
            onCheckout={() => setShowSuccess(true)}
            onSwitchScreen={setCurrentScreen}
          />
        )}
        {currentScreen === 'profile' && (
          <ProfileScreen 
            onSwitchScreen={setCurrentScreen}
          />
        )}
        {currentScreen === 'notifications' && (
          <NotificationScreen 
            onBack={() => setCurrentScreen('home')}
          />
        )}
      </AnimatePresence>

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white/95 backdrop-blur-md border-t border-slate-200 pb-8 pt-2 px-6 flex justify-between items-center z-40">
        <NavItem 
          icon={<HomeIcon size={24} />} 
          label="首頁" 
          active={currentScreen === 'home'} 
          onClick={() => setCurrentScreen('home')} 
        />
        <NavItem 
          icon={<ShoppingBag size={24} />} 
          label="商店" 
          active={currentScreen === 'shop'} 
          onClick={() => setCurrentScreen('shop')} 
        />
        <NavItem 
          icon={<Heart size={24} />} 
          label="願望清單" 
          active={currentScreen === 'wishlist'} 
          onClick={() => setCurrentScreen('wishlist')} 
        />
        <NavItem 
          icon={
            <div className="relative">
              <ShoppingCart size={24} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </div>
          } 
          label="購物車" 
          active={currentScreen === 'cart'} 
          onClick={() => setCurrentScreen('cart')} 
        />
        <NavItem 
          icon={<User size={24} />} 
          label="個人檔案" 
          active={currentScreen === 'profile'} 
          onClick={() => setCurrentScreen('profile')} 
        />
      </nav>

      {/* Success Overlay */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-white flex items-center justify-center p-6 text-center"
          >
            <div className="max-w-md w-full space-y-6">
              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', damping: 12 }}
                className="size-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4"
              >
                <CheckCircle2 size={48} />
              </motion.div>
              <h2 className="text-3xl font-bold tracking-tight">訂單已成立！</h2>
              <p className="text-slate-500">您的訂單已成功成立，正在準備出貨。</p>
              <div className="pt-4">
                <button 
                  onClick={() => {
                    setShowSuccess(false);
                    setCart([]);
                    setCurrentScreen('home');
                  }}
                  className="w-full bg-primary text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/20 flex items-center justify-center gap-2"
                >
                  繼續購物
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ProfileScreen({ onSwitchScreen }: any) {
  const menuItems = [
    { icon: <Package size={20} />, label: '我的訂單', sub: '查看所有訂單狀態' },
    { icon: <User size={20} />, label: '個人資料', sub: '編輯姓名、電話、地址' },
    { icon: <CreditCard size={20} />, label: '付款方式', sub: '管理信用卡與電子錢包' },
    { icon: <MapPin size={20} />, label: '收件地址', sub: '管理常用配送地址' },
    { icon: <Bell size={20} />, label: '通知設定', sub: '管理推播與電子郵件' },
    { icon: <Shield size={20} />, label: '帳號安全', sub: '修改密碼與雙重驗證' },
    { icon: <HelpCircle size={20} />, label: '幫助中心', sub: '常見問題與客服支援' },
  ];

  return (
    <motion.main 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="flex-1 pb-24 overflow-y-auto no-scrollbar bg-slate-50"
    >
      <header className="bg-primary pt-12 pb-20 px-6 rounded-b-[40px] relative">
        <div className="flex justify-between items-center mb-6">
          <button onClick={() => onSwitchScreen('home')} className="text-white/80 hover:text-white">
            <ArrowLeft size={24} />
          </button>
          <button className="text-white/80 hover:text-white">
            <Settings size={24} />
          </button>
        </div>
        <div className="flex items-center gap-4">
          <div className="size-20 rounded-3xl bg-white/20 backdrop-blur-md border-2 border-white/30 p-1">
            <div className="w-full h-full rounded-2xl bg-white flex items-center justify-center overflow-hidden">
              <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop" className="w-full h-full object-cover" />
            </div>
          </div>
          <div className="text-white">
            <h2 className="text-2xl font-bold">王小明</h2>
            <p className="text-white/70 text-sm">王小明@範例.台灣</p>
          </div>
        </div>
      </header>

      <div className="px-6 -mt-10 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 bg-white p-4 rounded-3xl shadow-sm border border-slate-100">
          <div className="text-center">
            <p className="text-xl font-bold text-primary">12</p>
            <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">進行中</p>
          </div>
          <div className="text-center border-x border-slate-100">
            <p className="text-xl font-bold text-primary">48</p>
            <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">已完成</p>
          </div>
          <div className="text-center">
            <p className="text-xl font-bold text-primary">1,200</p>
            <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">積分</p>
          </div>
        </div>

        {/* Menu */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
          {menuItems.map((item, idx) => (
            <button 
              key={idx}
              className={`w-full flex items-center gap-4 p-4 hover:bg-slate-50 transition-colors ${idx !== menuItems.length - 1 ? 'border-b border-slate-50' : ''}`}
            >
              <div className="size-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                {item.icon}
              </div>
              <div className="flex-1 text-left">
                <p className="font-bold text-slate-900">{item.label}</p>
                <p className="text-xs text-slate-500">{item.sub}</p>
              </div>
              <ChevronRight size={18} className="text-slate-300" />
            </button>
          ))}
        </div>

        <button className="w-full py-4 rounded-2xl bg-red-50 text-red-500 font-bold flex items-center justify-center gap-2 hover:bg-red-100 transition-colors">
          <LogOut size={20} />
          登出帳號
        </button>
      </div>
    </motion.main>
  );
}

function NavItem({ icon, label, active, onClick }: { icon: React.ReactNode, label: string, active: boolean, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`flex flex-col items-center gap-1 transition-colors ${active ? 'text-primary' : 'text-slate-400'}`}
    >
      {icon}
      <span className="text-[10px] font-medium uppercase tracking-wider">{label}</span>
    </button>
  );
}

function HomeScreen({ onNavigate, onSwitchScreen, onToggleWishlist, wishlist, searchQuery, onSearchChange, onSelectCategory }: any) {
  const { products: PRODUCTS, categories: CATEGORIES } = useStoreData();
  
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(p => 
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  return (
    <motion.main 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className="flex-1 pb-24 overflow-y-auto no-scrollbar"
    >
      <header className="sticky top-0 z-30 bg-background-light/80 backdrop-blur-md px-4 py-3">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="bg-primary text-white p-2 rounded-lg">
              <Store size={20} />
            </div>
            <h1 className="text-xl font-bold tracking-tight">現代商店</h1>
          </div>
          <div className="flex items-center gap-3">
            <button 
              onClick={() => onSwitchScreen('notifications')}
              className="p-2 text-slate-600 hover:bg-primary/10 rounded-full transition-colors relative"
            >
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
            </button>
            <div 
              onClick={() => onSwitchScreen('profile')}
              className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center overflow-hidden border-2 border-primary cursor-pointer"
            >
              <User size={20} className="text-primary" />
            </div>
          </div>
        </div>
        <div className="mt-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="搜尋產品、品牌..." 
              className="w-full bg-white border-none rounded-xl pl-10 pr-4 py-3 text-sm focus:ring-2 focus:ring-primary shadow-sm"
            />
          </div>
        </div>
      </header>

      {searchQuery ? (
        <section className="px-4 py-4">
          <h3 className="font-bold text-lg mb-4">搜尋結果 ({filteredProducts.length})</h3>
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 gap-4">
              {filteredProducts.map(product => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onNavigate={onNavigate} 
                  onToggleWishlist={onToggleWishlist}
                  isWishlisted={wishlist.includes(product.id)}
                />
              ))}
            </div>
          ) : (
            <div className="py-12 text-center text-slate-500">找不到相關產品</div>
          )}
        </section>
      ) : (
        <>
          {/* Hero Banner */}
          <section className="px-4 py-4">
            <div className="relative w-full aspect-[21/9] rounded-xl overflow-hidden bg-primary/10 shadow-lg group">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDodYEqaPika6ZdLeGCM8Ufv5mR-gjK7TX9MJDM_h_qf_iUx3fJcSPFzVn0jj0sD0vlnLrTsVuPAhYv4vtuXPVXg9gJJsWBa_wozIEy9NQ9f7Oxy6M6NPFtVBKmiqXyqRfCbQ9vPA0HjpKIL6tujhxiUPJ3Ujlyu_xA1z0JFNeVwYXjVVtHrRn_61PNUeS5ZyM09ZNqDT_oVbWpFV6lnP6X9ly_iwBtA7W__Zzakl3QM2xVOdSv5AQdOx04IgHPX1_ce9h5w8qBMvI" 
                className="absolute inset-0 w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent flex flex-col justify-center px-6">
                <span className="text-primary font-bold text-xs uppercase tracking-widest mb-1">限時優惠</span>
                <h2 className="text-white text-2xl font-bold mb-2 leading-tight">夏季科技大促<br/>最高 5 折優惠</h2>
                <button className="bg-primary text-white px-5 py-2 rounded-lg text-sm font-semibold w-fit hover:bg-blue-700 transition-colors" onClick={() => onSwitchScreen('shop')}>立即選購</button>
              </div>
            </div>
          </section>

          {/* Categories */}
          <section className="py-2">
            <div className="flex items-center justify-between px-4 mb-3">
              <h3 className="font-bold text-lg">產品分類</h3>
              <button className="text-primary text-sm font-medium" onClick={() => onSwitchScreen('shop')}>查看全部</button>
            </div>
            <div className="flex overflow-x-auto gap-4 px-4 pb-2 no-scrollbar">
              {CATEGORIES.map(cat => {
                const IconComponent = {
                  devices: Monitor,
                  apparel: Shirt,
                  chair: Home,
                  fitness_center: Dumbbell,
                  content_cut: Scissors,
                  toys: Gamepad2
                }[cat.icon] || Monitor;

                return (
                  <div key={cat.id} className="flex flex-col items-center gap-2 shrink-0 group cursor-pointer" onClick={() => onSelectCategory(cat.id)}>
                    <div className="w-20 h-24 rounded-2xl bg-white shadow-sm overflow-hidden relative border border-slate-100 transition-transform group-hover:-translate-y-1">
                      <img src={cat.image} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end justify-center pb-2">
                         <IconComponent className="text-white" size={20} />
                      </div>
                    </div>
                    <span className="text-[11px] font-bold text-slate-700">{cat.name}</span>
                  </div>
                );
              })}
            </div>
          </section>

          {/* New Arrivals */}
          <section className="px-4 py-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-lg">新品上市</h3>
              <button className="text-primary text-sm font-medium" onClick={() => onSwitchScreen('shop')}>查看更多</button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {PRODUCTS.filter(p => p.isNew).slice(0, 2).map(product => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onNavigate={onNavigate} 
                  onToggleWishlist={onToggleWishlist}
                  isWishlisted={wishlist.includes(product.id)}
                />
              ))}
            </div>
          </section>

          {/* Popular Products */}
          <section className="px-4 py-4">
            <h3 className="font-bold text-lg mb-4">熱門產品</h3>
            <div className="space-y-4">
              {PRODUCTS.slice(2, 4).map(product => (
                <div 
                  key={product.id} 
                  onClick={() => onNavigate(product)}
                  className="flex gap-4 bg-white p-3 rounded-xl shadow-sm border border-slate-100 cursor-pointer hover:border-primary/30 transition-colors"
                >
                  <div className="w-24 h-24 rounded-lg overflow-hidden bg-slate-100 shrink-0">
                    <img src={product.image} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div className="flex flex-1 flex-col justify-between py-1">
                    <div>
                      <h4 className="font-semibold text-slate-900">{product.name}</h4>
                      <p className="text-xs text-slate-500 mt-1 line-clamp-1">{product.description}</p>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-primary text-lg">${product.price.toFixed(2)}</span>
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          onSwitchScreen('cart');
                        }}
                        className="bg-primary/10 text-primary p-1.5 rounded-lg hover:bg-primary hover:text-white transition-colors"
                      >
                        <ShoppingCart size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </>
      )}
    </motion.main>
  );
}

function ProductCard({ product, onNavigate, onToggleWishlist, isWishlisted }: any) {
  return (
    <div 
      onClick={() => onNavigate(product)}
      className="bg-white rounded-xl overflow-hidden shadow-sm border border-slate-100 group cursor-pointer"
    >
      <div className="relative aspect-square bg-slate-100">
        <img src={product.image} className="w-full h-full object-cover transition-transform group-hover:scale-105" referrerPolicy="no-referrer" />
        <button 
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product.id);
          }}
          className={`absolute top-2 right-2 p-1.5 rounded-full backdrop-blur-md transition-colors ${isWishlisted ? 'bg-primary text-white' : 'bg-white/80 text-slate-600'}`}
        >
          <Heart size={18} fill={isWishlisted ? "currentColor" : "none"} />
        </button>
      </div>
      <div className="p-3">
        <h4 className="text-sm font-medium truncate">{product.name}</h4>
        <div className="flex items-center justify-between mt-2">
          <span className="font-bold text-primary">${product.price.toFixed(2)}</span>
          <div className="flex items-center gap-1">
            <Star size={12} className="text-yellow-500 fill-current" />
            <span className="text-[10px] text-slate-500">{product.rating}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function ShopScreen({ onNavigate, onSwitchScreen, onToggleWishlist, wishlist, onAddToCart, searchQuery, onSearchChange, selectedCategory, onSelectCategory }: any) {
  const { products: PRODUCTS, categories: CATEGORIES } = useStoreData();
  
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           p.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory ? p.category === CATEGORIES.find(c => c.id === selectedCategory)?.name : true;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <motion.main 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex-1 pb-24 overflow-y-auto no-scrollbar"
    >
      <header className="sticky top-0 z-30 bg-background-light/80 backdrop-blur-md px-4 py-3 border-b border-slate-200">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <button onClick={() => {
              onSelectCategory(null);
              onSwitchScreen('home');
            }} className="p-2 hover:bg-slate-200 rounded-full transition-colors">
              <ArrowLeft size={24} />
            </button>
            <h1 className="text-xl font-bold tracking-tight">
              {selectedCategory ? CATEGORIES.find(c => c.id === selectedCategory)?.name : '所有產品'}
            </h1>
          </div>
          <button className="p-2 hover:bg-slate-200 rounded-full transition-colors">
            <Share2 size={20} />
          </button>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="搜尋產品..." 
            className="w-full bg-slate-200/50 border-none rounded-xl pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-primary"
          />
        </div>
      </header>

      <div className="flex gap-2 p-4 overflow-x-auto no-scrollbar whitespace-nowrap">
        <button 
          onClick={() => onSelectCategory(null)}
          className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${!selectedCategory ? 'bg-primary text-white' : 'bg-slate-200 text-slate-600'}`}
        >
          全部
        </button>
        {CATEGORIES.map(cat => (
          <button 
            key={cat.id}
            onClick={() => onSelectCategory(cat.id)}
            className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${selectedCategory === cat.id ? 'bg-primary text-white' : 'bg-slate-200 text-slate-600'}`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4 p-4">
        {filteredProducts.length > 0 ? (
          filteredProducts.map(product => (
            <div key={product.id} className="flex flex-col group">
              <div 
                onClick={() => onNavigate(product)}
                className="relative aspect-square rounded-xl overflow-hidden bg-slate-100 mb-3 cursor-pointer"
              >
                <img src={product.image} className="w-full h-full object-cover transition-transform group-hover:scale-105" referrerPolicy="no-referrer" />
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleWishlist(product.id);
                  }}
                  className={`absolute top-2 right-2 p-1.5 rounded-full backdrop-blur-md transition-colors ${wishlist.includes(product.id) ? 'bg-primary text-white' : 'bg-white/80 text-slate-700'}`}
                >
                  <Heart size={18} fill={wishlist.includes(product.id) ? "currentColor" : "none"} />
                </button>
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="text-sm font-semibold truncate">{product.name}</h3>
                <div className="flex items-center justify-between">
                  <span className="text-primary font-bold">${product.price.toFixed(2)}</span>
                  <button 
                    onClick={() => onAddToCart(product)}
                    className="p-2 bg-primary/10 text-primary rounded-lg hover:bg-primary hover:text-white transition-colors"
                  >
                    <ShoppingCart size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-2 py-20 text-center text-slate-500">找不到相關產品</div>
        )}
      </div>
    </motion.main>
  );
}

function ProductDetailScreen({ product, onBack, onAddToCart, onToggleWishlist, wishlist }: any) {
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[2] || '');
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0] || '');

  return (
    <motion.main 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      className="flex-1 pb-40 overflow-y-auto no-scrollbar"
    >
      <header className="sticky top-0 z-50 flex items-center bg-background-light/80 backdrop-blur-md px-4 py-3 justify-between">
        <button onClick={onBack} className="flex size-10 items-center justify-center rounded-full bg-white shadow-sm border border-slate-200">
          <ArrowLeft size={20} />
        </button>
        <h2 className="text-lg font-bold tracking-tight flex-1 text-center">產品詳情</h2>
        <div className="flex gap-2">
          <button className="flex size-10 items-center justify-center rounded-full bg-white shadow-sm border border-slate-200">
            <Share2 size={18} />
          </button>
          <button 
            onClick={() => onToggleWishlist(product.id)}
            className={`flex size-10 items-center justify-center rounded-full bg-white shadow-sm border border-slate-200 transition-colors ${wishlist.includes(product.id) ? 'text-primary' : 'text-slate-600'}`}
          >
            <Heart size={18} fill={wishlist.includes(product.id) ? "currentColor" : "none"} />
          </button>
        </div>
      </header>

      <div className="px-4 py-2">
        <div className="relative overflow-hidden bg-slate-200 rounded-xl min-h-[400px]">
          <img src={product.image} className="absolute inset-0 w-full h-full object-cover" referrerPolicy="no-referrer" />
          {product.isNew && (
            <div className="absolute top-4 right-4 bg-primary text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
              新品上市
            </div>
          )}
          <div className="absolute bottom-0 left-0 right-0 flex justify-center gap-2 p-5 bg-gradient-to-t from-black/40 to-transparent">
            <div className="size-2 rounded-full bg-primary"></div>
            <div className="size-2 rounded-full bg-white/60"></div>
            <div className="size-2 rounded-full bg-white/60"></div>
            <div className="size-2 rounded-full bg-white/60"></div>
          </div>
        </div>
      </div>

      <div className="px-4 pt-4">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-primary font-semibold text-sm uppercase tracking-wide">精英系列</p>
            <h1 className="text-2xl font-bold leading-tight mt-1">{product.name}</h1>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-primary">${product.price.toFixed(2)}</p>
            {product.originalPrice && (
              <p className="text-xs text-slate-500 line-through">${product.originalPrice.toFixed(2)}</p>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2 mt-3">
          <div className="flex text-yellow-500">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={14} className={i < Math.floor(product.rating) ? "fill-current" : ""} />
            ))}
          </div>
          <span className="text-sm font-medium">{product.rating}</span>
          <span className="text-sm text-slate-500">({product.reviews.toLocaleString()} 則評論)</span>
        </div>
      </div>

      {product.colors && (
        <div className="px-4 mt-8">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">選擇顏色</h3>
          <div className="flex gap-4 mt-3">
            {product.colors.map((color: string) => (
              <button 
                key={color}
                onClick={() => setSelectedColor(color)}
                style={{ backgroundColor: color }}
                className={`size-10 rounded-full transition-all ${selectedColor === color ? 'ring-2 ring-offset-2 ring-primary' : 'border border-slate-200'}`}
              />
            ))}
          </div>
        </div>
      )}

      {product.sizes && (
        <div className="px-4 mt-8">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">選擇尺寸</h3>
            <button className="text-primary text-xs font-bold underline">尺寸指南</button>
          </div>
          <div className="grid grid-cols-5 gap-2 mt-3">
            {product.sizes.map((size: string) => (
              <button 
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`h-12 flex items-center justify-center rounded-lg border transition-all font-medium ${selectedSize === size ? 'border-2 border-primary text-primary bg-primary/10 font-bold' : 'border-slate-200'}`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="px-4 mt-8">
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">產品描述</h3>
        <p className="mt-3 text-slate-600 leading-relaxed">{product.description}</p>
        <ul className="mt-4 space-y-2">
          <li className="flex items-center gap-2 text-sm text-slate-600">
            <CheckCircle2 size={18} className="text-primary" />
            超輕量化結構
          </li>
          <li className="flex items-center gap-2 text-sm text-slate-600">
            <CheckCircle2 size={18} className="text-primary" />
            優質材料製作
          </li>
          <li className="flex items-center gap-2 text-sm text-slate-600">
            <CheckCircle2 size={18} className="text-primary" />
            全天候耐用性
          </li>
        </ul>
      </div>

      <div className="fixed bottom-20 left-0 right-0 max-w-md mx-auto bg-white/80 backdrop-blur-md border-t border-slate-200 p-4 z-40">
        <div className="flex gap-4">
          <button 
            onClick={() => onAddToCart(product)}
            className="flex-1 flex h-14 items-center justify-center rounded-xl bg-primary/10 text-primary border-2 border-primary font-bold transition-all active:scale-95"
          >
            <ShoppingCart size={20} className="mr-2" />
            加入購物車
          </button>
          <button 
            onClick={() => onAddToCart(product)}
            className="flex-[1.5] flex h-14 items-center justify-center rounded-xl bg-primary text-white font-bold shadow-lg shadow-primary/25 transition-all active:scale-95"
          >
            立即購買
          </button>
        </div>
      </div>
    </motion.main>
  );
}

function WishlistScreen({ wishlist, onNavigate, onToggleWishlist, onAddToCart, onSwitchScreen }: any) {
  const { products: PRODUCTS } = useStoreData();
  
  const wishlistItems = PRODUCTS.filter(p => wishlist.includes(p.id));

  return (
    <motion.main 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className="flex-1 pb-24 overflow-y-auto no-scrollbar"
    >
      <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <button onClick={() => onSwitchScreen('home')} className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-slate-100 transition-colors">
              <ArrowLeft size={20} />
            </button>
            <h1 className="text-xl font-bold tracking-tight">願望清單</h1>
          </div>
          <button className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-slate-100 transition-colors">
            <Search size={20} />
          </button>
        </div>
        <div className="flex px-4 gap-6">
          <button className="relative py-3 text-sm font-semibold text-primary border-b-2 border-primary">
            所有項目 ({wishlist.length})
          </button>
          <button className="py-3 text-sm font-medium text-slate-500 hover:text-slate-700 transition-colors">特價中</button>
          <button className="py-3 text-sm font-medium text-slate-500 hover:text-slate-700 transition-colors">系列</button>
        </div>
      </header>

      <div className="p-4 space-y-4">
        {wishlistItems.length === 0 ? (
          <div className="py-20 text-center space-y-4">
            <div className="size-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto text-slate-400">
              <Heart size={40} />
            </div>
            <p className="text-slate-500 font-medium">您的願望清單是空的</p>
            <button 
              onClick={() => onSwitchScreen('shop')}
              className="text-primary font-bold underline"
            >
              開始購物
            </button>
          </div>
        ) : (
          wishlistItems.map(item => (
            <div key={item.id} className="flex flex-col gap-3 rounded-xl bg-white p-4 shadow-sm border border-slate-100">
              <div className="flex gap-4">
                <div 
                  onClick={() => onNavigate(item)}
                  className="h-24 w-24 flex-shrink-0 bg-center bg-cover rounded-lg bg-slate-100 cursor-pointer" 
                  style={{ backgroundImage: `url(${item.image})` }}
                />
                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start">
                      <p className="text-xs font-semibold uppercase tracking-wider text-primary">有現貨</p>
                      <button onClick={() => onToggleWishlist(item.id)} className="text-slate-400 hover:text-red-500 transition-colors">
                        <Trash2 size={18} />
                      </button>
                    </div>
                    <h3 className="font-bold text-slate-900 leading-snug">{item.name}</h3>
                    <p className="text-sm text-slate-500 truncate">{item.category}</p>
                  </div>
                  <div className="flex items-center justify-between mt-1">
                    <p className="text-lg font-bold text-slate-900">${item.price.toFixed(2)}</p>
                  </div>
                </div>
              </div>
              <div className="flex gap-2 pt-2">
                <button 
                  onClick={() => onAddToCart(item)}
                  className="flex-1 flex items-center justify-center gap-2 rounded-lg bg-primary py-2.5 text-sm font-bold text-white transition-opacity hover:opacity-90"
                >
                  <ShoppingCart size={16} />
                  加入購物車
                </button>
                <button className="flex items-center justify-center px-3 rounded-lg bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors">
                  <Share2 size={18} />
                </button>
              </div>
            </div>
          ))
        )}

        <div className="pt-6 pb-2">
          <h2 className="text-lg font-bold">為您推薦</h2>
          <p className="text-sm text-slate-500">根據您收藏的項目</p>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
          {PRODUCTS.filter(p => !wishlist.includes(p.id)).slice(0, 3).map(item => (
            <div key={item.id} className="min-w-[140px] flex flex-col gap-2">
              <div 
                onClick={() => onNavigate(item)}
                className="aspect-square w-full rounded-xl bg-center bg-cover bg-slate-100 cursor-pointer" 
                style={{ backgroundImage: `url(${item.image})` }}
              />
              <div>
                <p className="text-sm font-bold truncate">{item.name}</p>
                <p className="text-xs text-primary font-bold">${item.price.toFixed(2)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.main>
  );
}

function NotificationScreen({ onBack }: { onBack: () => void }) {
  const notifications = [
    {
      id: 1,
      title: '訂單出貨通知',
      desc: '您的訂單 #12345 已由物流中心發出。',
      time: '2 小時前',
      icon: <Package size={20} />,
      isNew: true
    },
    {
      id: 2,
      title: '限時優惠提醒',
      desc: '夏季大促最後一天！最高 5 折優惠，千萬別錯過。',
      time: '5 小時前',
      icon: <Bell size={20} />,
      isNew: true
    },
    {
      id: 3,
      title: '願望清單降價',
      desc: '您收藏的「無線降噪耳機」現在正在特價中！',
      time: '昨天',
      icon: <Heart size={20} />,
      isNew: false
    },
    {
      id: 4,
      title: '歡迎加入現代商店',
      desc: '感謝您的註冊！送您一張 9 折優惠券，歡迎選購。',
      time: '2 天前',
      icon: <Check size={20} />,
      isNew: false
    }
  ];

  return (
    <motion.main 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      className="flex-1 pb-24 overflow-y-auto no-scrollbar bg-slate-50"
    >
      <header className="sticky top-0 z-50 flex items-center bg-white/80 backdrop-blur-md px-4 py-3 border-b border-slate-100">
        <button onClick={onBack} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
          <ArrowLeft size={24} />
        </button>
        <h2 className="text-lg font-bold tracking-tight flex-1 text-center pr-10">通知中心</h2>
      </header>

      <div className="p-4 space-y-3">
        {notifications.map(notif => (
          <div 
            key={notif.id} 
            className={`flex gap-4 p-4 rounded-2xl border transition-colors ${notif.isNew ? 'bg-white border-primary/20 shadow-sm' : 'bg-slate-50 border-slate-100'}`}
          >
            <div className={`size-12 rounded-xl flex items-center justify-center shrink-0 ${notif.isNew ? 'bg-primary/10 text-primary' : 'bg-slate-200 text-slate-500'}`}>
              {notif.icon}
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-start mb-1">
                <h3 className={`font-bold text-sm ${notif.isNew ? 'text-slate-900' : 'text-slate-600'}`}>{notif.title}</h3>
                <span className="text-[10px] text-slate-400 font-medium">{notif.time}</span>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">{notif.desc}</p>
            </div>
            {notif.isNew && (
              <div className="size-2 bg-primary rounded-full mt-2 shrink-0"></div>
            )}
          </div>
        ))}
      </div>

      <div className="p-12 text-center">
        <p className="text-xs text-slate-400">沒有更多通知了</p>
      </div>
    </motion.main>
  );
}

function CartScreen({ cart, onUpdateQuantity, onRemove, onCheckout, onSwitchScreen }: any) {
  const subtotal = cart.reduce((acc: number, item: CartItem) => acc + (item.price * item.quantity), 0);
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  return (
    <motion.main 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex-1 pb-40 overflow-y-auto no-scrollbar"
    >
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="flex items-center p-4 justify-between">
          <button onClick={() => onSwitchScreen('home')} className="flex size-10 items-center justify-center rounded-full hover:bg-slate-100 transition-colors">
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-lg font-bold tracking-tight flex-1 text-center">我的購物車</h1>
          <button className="flex size-10 items-center justify-center rounded-full hover:bg-red-50 text-red-500 transition-colors">
            <Trash2 size={20} />
          </button>
        </div>
      </header>

      <div className="px-4 py-6 space-y-4">
        {cart.length === 0 ? (
          <div className="py-20 text-center space-y-4">
            <div className="size-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto text-slate-400">
              <ShoppingCart size={40} />
            </div>
            <p className="text-slate-500 font-medium">您的購物車是空的</p>
            <button 
              onClick={() => onSwitchScreen('shop')}
              className="text-primary font-bold underline"
            >
              開始購物
            </button>
          </div>
        ) : (
          <>
            <div className="space-y-3">
              {cart.map((item: CartItem) => (
                <div key={item.id} className="flex gap-4 bg-white p-4 rounded-xl shadow-sm border border-slate-100">
                  <div 
                    className="aspect-square bg-cover rounded-lg size-20 shrink-0 bg-slate-100" 
                    style={{ backgroundImage: `url(${item.image})` }}
                  />
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <div className="flex justify-between">
                        <p className="text-slate-900 text-base font-semibold leading-snug">{item.name}</p>
                        <button onClick={() => onRemove(item.id)} className="text-slate-400 hover:text-red-500">
                          <Trash2 size={16} />
                        </button>
                      </div>
                      <p className="text-slate-500 text-xs font-medium">{item.category}</p>
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <p className="text-primary font-bold text-lg">${item.price.toFixed(2)}</p>
                      <div className="flex items-center gap-3 bg-slate-50 px-2 py-1 rounded-lg">
                        <button 
                          onClick={() => onUpdateQuantity(item.id, -1)}
                          className="size-6 flex items-center justify-center rounded-md bg-white shadow-sm text-primary"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="text-sm font-bold min-w-[1rem] text-center">{item.quantity}</span>
                        <button 
                          onClick={() => onUpdateQuantity(item.id, 1)}
                          className="size-6 flex items-center justify-center rounded-md bg-white shadow-sm text-primary"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-xl p-5 border border-slate-100 space-y-4">
              <h3 className="font-bold text-lg">訂單摘要</h3>
              <div className="space-y-3">
                <div className="flex justify-between text-slate-500">
                  <span>小計</span>
                  <span className="text-slate-900 font-medium">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-slate-500">
                  <span>運費</span>
                  <span className="text-green-600 font-medium">免費</span>
                </div>
                <div className="flex justify-between text-slate-500">
                  <span>稅金</span>
                  <span className="text-slate-900 font-medium">${tax.toFixed(2)}</span>
                </div>
                <div className="border-t border-dashed border-slate-200 pt-3 flex justify-between">
                  <span className="text-lg font-bold">總計</span>
                  <span className="text-lg font-bold text-primary">${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {cart.length > 0 && (
        <div className="fixed bottom-20 left-0 right-0 max-w-md mx-auto bg-white/80 backdrop-blur-md border-t border-slate-200 p-4 z-40">
          <button 
            onClick={onCheckout}
            className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/20 flex items-center justify-center gap-2 transition-transform active:scale-[0.98]"
          >
            <span>結帳</span>
            <ArrowRight size={20} />
          </button>
        </div>
      )}
    </motion.main>
  );
}
