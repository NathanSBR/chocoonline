import { useState } from 'react';
import { CartProvider } from '@/context/CartContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Home from '@/pages/Home';
import Catalog from '@/pages/Catalog';
import ProductDetail from '@/pages/ProductDetail';
import CartPage from '@/pages/CartPage';
import Checkout from '@/pages/Checkout';
import Confirmation from '@/pages/Confirmation';
import Tracking from '@/pages/Tracking';
import Admin from '@/pages/Admin';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [productId, setProductId] = useState('');

  const navigate = (page: string, pid?: string) => {
    setCurrentPage(page);
    if (pid) setProductId(pid);
    window.scrollTo(0, 0);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home': return <Home onNavigate={navigate} />;
      case 'catalog': return <Catalog onNavigate={navigate} />;
      case 'product': return <ProductDetail productId={productId} onNavigate={navigate} />;
      case 'cart': return <CartPage onNavigate={navigate} />;
      case 'checkout': return <Checkout onNavigate={navigate} />;
      case 'confirmation': return <Confirmation onNavigate={navigate} />;
      case 'tracking': return <Tracking onNavigate={navigate} />;
      case 'admin': return <Admin onNavigate={navigate} />;
      default: return <Home onNavigate={navigate} />;
    }
  };

  return (
    <CartProvider>
      <div className="min-h-screen flex flex-col bg-[#FFF8E7]">
        <Navbar currentPage={currentPage} onNavigate={navigate} />
        <main className="flex-1">
          {renderPage()}
        </main>
        <Footer onNavigate={navigate} />
      </div>
    </CartProvider>
  );
}
