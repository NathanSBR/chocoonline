import { useState } from 'react';
import { ShoppingCart, Menu, X, Bot, Home, Package, User } from 'lucide-react';
import { useCart } from '@/context/CartContext';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export default function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const { count } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Inicio', icon: Home },
    { id: 'catalog', label: 'Catálogo', icon: Package },
    { id: 'tracking', label: 'Seguimiento', icon: User },
    { id: 'admin', label: 'Admin', icon: Bot },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-[#3E2723] shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <button 
            onClick={() => onNavigate('home')}
            className="flex items-center space-x-2 hover:opacity-90 transition"
          >
            <img src="/images/logo_chocoonline.png" alt="ChocoO'nline" className="h-10 w-10 rounded-full" />
            <span className="text-[#D4AF37] font-bold text-xl tracking-wide">ChocoO'nline</span>
          </button>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                  currentPage === item.id
                    ? 'bg-[#D4AF37] text-[#3E2723]'
                    : 'text-[#FFF8E7] hover:bg-[#5D4037] hover:text-[#D4AF37]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Cart + Mobile Menu */}
          <div className="flex items-center space-x-3">
            <button
              onClick={() => onNavigate('cart')}
              className="relative p-2 rounded-lg text-[#FFF8E7] hover:bg-[#5D4037] transition"
            >
              <ShoppingCart className="w-5 h-5" />
              {count > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#D4AF37] text-[#3E2723] text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {count}
                </span>
              )}
            </button>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 rounded-lg text-[#FFF8E7] hover:bg-[#5D4037] transition"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-[#3E2723] border-t border-[#5D4037] px-4 py-3 space-y-1">
          {navItems.map(item => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => { onNavigate(item.id); setMobileOpen(false); }}
                className={`flex items-center space-x-2 w-full px-3 py-2 rounded-lg text-sm font-medium transition ${
                  currentPage === item.id
                    ? 'bg-[#D4AF37] text-[#3E2723]'
                    : 'text-[#FFF8E7] hover:bg-[#5D4037]'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </nav>
  );
}
