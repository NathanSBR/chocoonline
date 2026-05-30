import { ArrowLeft, Minus, Plus, Trash2, ShoppingBag, MapPin } from 'lucide-react';
import { useCart } from '@/context/CartContext';

interface CartPageProps {
  onNavigate: (page: string, productId?: string) => void;
}

export default function CartPage({ onNavigate }: CartPageProps) {
  const { items, updateQuantity, removeFromCart, total } = useCart();
  const shipping = total > 150000 ? 0 : 15000;
  const grandTotal = total + shipping;

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[#FFF8E7] flex items-center justify-center">
        <div className="text-center">
          <ShoppingBag className="w-16 h-16 text-[#D4AF37] mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-[#3E2723] mb-2">Tu carrito está vacío</h2>
          <p className="text-[#5D4037] mb-6">Explora nuestro catálogo y encuentra el chocolate perfecto.</p>
          <button
            onClick={() => onNavigate('catalog')}
            className="bg-[#D4AF37] text-[#3E2723] px-6 py-3 rounded-xl font-semibold hover:bg-[#C9A227] transition"
          >
            Ir al Catálogo
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFF8E7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button
          onClick={() => onNavigate('catalog')}
          className="flex items-center space-x-2 text-[#5D4037] hover:text-[#3E2723] mb-6 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Seguir comprando</span>
        </button>

        <h1 className="text-3xl font-bold text-[#3E2723] mb-8">Tu Carrito</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item, idx) => (
              <div key={`${item.product.id}-${idx}`} className="bg-white rounded-2xl p-4 flex gap-4 border border-[#D4AF37]/10 shadow-sm">
                <div className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0">
                  <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-[#3E2723] text-sm">{item.product.name}</h3>
                  {item.customMessage && (
                    <p className="text-xs text-[#8D6E63] mt-1">Mensaje: "{item.customMessage}"</p>
                  )}
                  {item.packaging && (
                    <p className="text-xs text-[#8D6E63]">Empaque: {item.packaging}</p>
                  )}
                  <p className="text-[#D4AF37] font-bold mt-2">${(item.product.price * item.quantity).toLocaleString('es-CO')}</p>
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="w-7 h-7 rounded bg-[#FFF3E0] flex items-center justify-center hover:bg-[#D4AF37]/30 transition"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="w-7 h-7 rounded bg-[#FFF3E0] flex items-center justify-center hover:bg-[#D4AF37]/30 transition"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.product.id)}
                      className="text-red-400 hover:text-red-600 transition"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="bg-white rounded-2xl p-6 border border-[#D4AF37]/20 h-fit">
            <h3 className="font-bold text-[#3E2723] mb-4 text-lg">Resumen del Pedido</h3>
            <div className="space-y-3 mb-4 text-sm">
              <div className="flex justify-between text-[#5D4037]">
                <span>Subtotal</span>
                <span>${total.toLocaleString('es-CO')}</span>
              </div>
              <div className="flex justify-between text-[#5D4037]">
                <span>Envío</span>
                <span>{shipping === 0 ? 'GRATIS' : `$${shipping.toLocaleString('es-CO')}`}</span>
              </div>
              {shipping === 0 && (
                <p className="text-xs text-green-600">¡Envío gratis por compras superiores a $150.000!</p>
              )}
              <div className="border-t border-[#D4AF37]/20 pt-3 flex justify-between font-bold text-[#3E2723] text-base">
                <span>Total</span>
                <span className="text-[#D4AF37]">${grandTotal.toLocaleString('es-CO')} COP</span>
              </div>
            </div>

            <div className="mb-4">
              <div className="flex items-center space-x-2 text-xs text-[#8D6E63] mb-2">
                <MapPin className="w-3 h-3" />
                <span>Envío a: Bogotá, Colombia</span>
              </div>
              <p className="text-xs text-[#8D6E63]">Entrega estimada: 2-3 días hábiles</p>
            </div>

            <button
              onClick={() => onNavigate('checkout')}
              className="w-full bg-[#D4AF37] text-[#3E2723] py-3 rounded-xl font-semibold hover:bg-[#C9A227] transition shadow-lg"
            >
              Proceder al Pago
            </button>
            <p className="text-xs text-center text-[#8D6E63] mt-3">
              Pago seguro procesado por Wompi
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
