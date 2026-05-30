import { useState } from 'react';
import { ArrowLeft, Check, Package, Clock, Shield } from 'lucide-react';
import { products } from '@/data/products';
import { useCart } from '@/context/CartContext';

interface ProductDetailProps {
  productId: string;
  onNavigate: (page: string, productId?: string) => void;
}

export default function ProductDetail({ productId, onNavigate }: ProductDetailProps) {
  const product = products.find(p => p.id === productId) || products[0];
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [customMessage, setCustomMessage] = useState('');
  const [packaging, setPackaging] = useState('premium');
  const [extras, setExtras] = useState<string[]>([]);
  const [added, setAdded] = useState(false);

  const packagingOptions = [
    { id: 'premium', name: 'Caja Premium Dorada', price: 0 },
    { id: 'rustica', name: 'Caja Rústica Kraft', price: 0 },
    { id: 'regalo', name: 'Caja de Regalo con Moño', price: 5000 },
  ];

  const extraOptions = [
    { id: 'frutos', name: 'Frutos Secos (+$8.000)', price: 8000 },
    { id: 'esencias', name: 'Esencias Naturales (+$5.000)', price: 5000 },
    { id: 'decoraciones', name: 'Decoraciones Comestibles (+$6.000)', price: 6000 },
  ];

  const extrasTotal = extraOptions.filter(e => extras.includes(e.id)).reduce((s, e) => s + e.price, 0);
  const packagingPrice = packagingOptions.find(p => p.id === packaging)?.price || 0;
  const totalPrice = (product.price + packagingPrice + extrasTotal) * quantity;

  const handleAddToCart = () => {
    addToCart(product, quantity, customMessage, packaging, extras);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const toggleExtra = (id: string) => {
    setExtras(prev => prev.includes(id) ? prev.filter(e => e !== id) : [...prev, id]);
  };

  return (
    <div className="min-h-screen bg-[#FFF8E7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button
          onClick={() => onNavigate('catalog')}
          className="flex items-center space-x-2 text-[#5D4037] hover:text-[#3E2723] mb-6 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Volver al catálogo</span>
        </button>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Product Image */}
          <div className="aspect-[3/2] bg-white rounded-2xl overflow-hidden shadow-lg border border-[#D4AF37]/10">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover object-center"
            />
          </div>

          {/* Product Info */}
          <div>
            <h1 className="text-3xl font-bold text-[#3E2723] mb-3">{product.name}</h1>
            <p className="text-[#D4AF37] text-2xl font-bold mb-4">${product.price.toLocaleString('es-CO')} COP</p>
            <p className="text-[#5D4037] mb-6 leading-relaxed">{product.description}</p>

            {/* Features */}
            <div className="flex flex-wrap gap-4 mb-6">
              <div className="flex items-center space-x-2 text-sm text-[#5D4037]">
                <Package className="w-4 h-4 text-[#D4AF37]" />
                <span>Empaque seguro</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-[#5D4037]">
                <Clock className="w-4 h-4 text-[#D4AF37]" />
                <span>Entrega 2-5 días</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-[#5D4037]">
                <Shield className="w-4 h-4 text-[#D4AF37]" />
                <span>Garantía de frescura</span>
              </div>
            </div>

            {/* Personalization */}
            {product.customizable && (
              <>
                <div className="mb-4">
                  <label className="block text-sm font-semibold text-[#3E2723] mb-2">Mensaje personalizado (grabado en chocolate)</label>
                  <input
                    type="text"
                    value={customMessage}
                    onChange={e => setCustomMessage(e.target.value)}
                    placeholder="Ej: Feliz Cumpleaños Mamá"
                    maxLength={30}
                    className="w-full px-4 py-3 rounded-xl border border-[#D4AF37]/30 bg-white focus:outline-none focus:ring-2 focus:ring-[#D4AF37] text-[#3E2723]"
                  />
                  <span className="text-xs text-[#8D6E63]">{customMessage.length}/30 caracteres</span>
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-semibold text-[#3E2723] mb-2">Tipo de empaque</label>
                  <div className="grid grid-cols-3 gap-2">
                    {packagingOptions.map(p => (
                      <button
                        key={p.id}
                        onClick={() => setPackaging(p.id)}
                        className={`px-3 py-2 rounded-lg text-xs font-medium border transition ${
                          packaging === p.id ? 'bg-[#D4AF37] text-[#3E2723] border-[#D4AF37]' : 'bg-white text-[#5D4037] border-[#D4AF37]/30 hover:border-[#D4AF37]'
                        }`}
                      >
                        {p.name}
                        {p.price > 0 && <span className="block text-xs">+${p.price.toLocaleString('es-CO')}</span>}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-semibold text-[#3E2723] mb-2">Adicionales</label>
                  <div className="space-y-2">
                    {extraOptions.map(e => (
                      <label key={e.id} className="flex items-center space-x-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={extras.includes(e.id)}
                          onChange={() => toggleExtra(e.id)}
                          className="w-4 h-4 accent-[#D4AF37]"
                        />
                        <span className="text-sm text-[#5D4037]">{e.name}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* Quantity */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-[#3E2723] mb-2">Cantidad</label>
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 rounded-lg bg-[#FFF3E0] text-[#3E2723] font-bold hover:bg-[#D4AF37]/30 transition"
                >
                  -
                </button>
                <span className="text-lg font-bold text-[#3E2723] w-8 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 rounded-lg bg-[#FFF3E0] text-[#3E2723] font-bold hover:bg-[#D4AF37]/30 transition"
                >
                  +
                </button>
              </div>
            </div>

            {/* Price & CTA */}
            <div className="bg-white rounded-2xl p-5 border border-[#D4AF37]/20">
              <div className="flex justify-between items-center mb-4">
                <span className="text-[#5D4037]">Total:</span>
                <span className="text-2xl font-bold text-[#D4AF37]">${totalPrice.toLocaleString('es-CO')}</span>
              </div>
              <button
                onClick={handleAddToCart}
                className={`w-full py-3 rounded-xl font-semibold transition flex items-center justify-center space-x-2 ${
                  added
                    ? 'bg-green-600 text-white'
                    : 'bg-[#D4AF37] text-[#3E2723] hover:bg-[#C9A227] shadow-lg'
                }`}
              >
                {added ? (
                  <>
                    <Check className="w-5 h-5" />
                    <span>¡Agregado al carrito!</span>
                  </>
                ) : (
                  <span>Agregar al Carrito</span>
                )}
              </button>
              <button
                onClick={() => onNavigate('cart')}
                className="w-full mt-2 py-2 text-sm text-[#5D4037] hover:text-[#3E2723] transition"
              >
                Ver carrito →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
