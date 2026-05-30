import { useState } from 'react';
import { ArrowLeft, CreditCard, Building2, Smartphone, Lock, CheckCircle } from 'lucide-react';
import { useCart } from '@/context/CartContext';

interface CheckoutProps {
  onNavigate: (page: string, productId?: string) => void;
}

export default function Checkout({ onNavigate }: CheckoutProps) {
  const { items, total, clearCart } = useCart();
  const shipping = total > 150000 ? 0 : 15000;
  const grandTotal = total + shipping;

  const [step, setStep] = useState<'shipping' | 'payment' | 'processing'>('shipping');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'pse' | 'transfer'>('card');
  const handlePayment = () => {
    setStep('processing');
    setTimeout(() => {
      clearCart();
      onNavigate('confirmation');
    }, 2500);
  };

  if (items.length === 0 && step !== 'processing') {
    onNavigate('cart');
    return null;
  }

  return (
    <div className="min-h-screen bg-[#FFF8E7]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button
          onClick={() => onNavigate('cart')}
          className="flex items-center space-x-2 text-[#5D4037] hover:text-[#3E2723] mb-6 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Volver al carrito</span>
        </button>

        <h1 className="text-3xl font-bold text-[#3E2723] mb-6">Finalizar Compra</h1>

        {/* Steps */}
        <div className="flex items-center mb-8">
          <div className={`flex items-center space-x-2 ${step === 'shipping' ? 'text-[#D4AF37]' : 'text-green-600'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${step === 'shipping' ? 'bg-[#D4AF37] text-[#3E2723]' : 'bg-green-100'}`}>
              {step === 'shipping' ? '1' : <CheckCircle className="w-4 h-4" />}
            </div>
            <span className="font-medium text-sm">Envío</span>
          </div>
          <div className="flex-1 h-px bg-[#D4AF37]/30 mx-4" />
          <div className={`flex items-center space-x-2 ${step === 'payment' || step === 'processing' ? (step === 'payment' ? 'text-[#D4AF37]' : 'text-green-600') : 'text-[#8D6E63]'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${step === 'payment' ? 'bg-[#D4AF37] text-[#3E2723]' : step === 'processing' ? 'bg-green-100' : 'bg-[#FFF3E0]'}`}>
              {step === 'processing' ? <CheckCircle className="w-4 h-4" /> : '2'}
            </div>
            <span className="font-medium text-sm">Pago</span>
          </div>
        </div>

        {step === 'shipping' && (
          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2">
              <div className="bg-white rounded-2xl p-6 border border-[#D4AF37]/20">
                <h3 className="font-bold text-[#3E2723] mb-4">Datos de Envío</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <input placeholder="Nombre completo" className="input-field" />
                  <input placeholder="Correo electrónico" type="email" className="input-field" />
                  <input placeholder="Teléfono" className="input-field" />
                  <input placeholder="Ciudad" className="input-field" />
                  <input placeholder="Dirección completa" className="input-field sm:col-span-2" />
                  <input placeholder="Barrio / Localidad" className="input-field" />
                  <input placeholder="Código postal" className="input-field" />
                  <textarea placeholder="Instrucciones de entrega (opcional)" rows={3} className="input-field sm:col-span-2 resize-none" />
                </div>
                <button
                  onClick={() => setStep('payment')}
                  className="mt-6 w-full bg-[#D4AF37] text-[#3E2723] py-3 rounded-xl font-semibold hover:bg-[#C9A227] transition"
                >
                  Continuar al Pago
                </button>
              </div>
            </div>

            {/* Order Summary */}
            <div className="bg-white rounded-2xl p-5 border border-[#D4AF37]/20 h-fit">
              <h3 className="font-bold text-[#3E2723] mb-3">Tu Pedido</h3>
              <div className="space-y-2 mb-4">
                {items.map((item, i) => (
                  <div key={i} className="flex justify-between text-sm">
                    <span className="text-[#5D4037]">{item.quantity}x {item.product.name}</span>
                    <span className="text-[#3E2723] font-medium">${(item.product.price * item.quantity).toLocaleString('es-CO')}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-[#D4AF37]/20 pt-3 space-y-2 text-sm">
                <div className="flex justify-between text-[#5D4037]">
                  <span>Subtotal</span>
                  <span>${total.toLocaleString('es-CO')}</span>
                </div>
                <div className="flex justify-between text-[#5D4037]">
                  <span>Envío</span>
                  <span>{shipping === 0 ? 'GRATIS' : `$${shipping.toLocaleString('es-CO')}`}</span>
                </div>
                <div className="flex justify-between font-bold text-[#3E2723] text-base pt-2">
                  <span>Total</span>
                  <span className="text-[#D4AF37]">${grandTotal.toLocaleString('es-CO')}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {step === 'payment' && (
          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2">
              <div className="bg-white rounded-2xl p-6 border border-[#D4AF37]/20">
                {/* Payment Methods */}
                <h3 className="font-bold text-[#3E2723] mb-4">Método de Pago</h3>
                <div className="grid grid-cols-3 gap-3 mb-6">
                  <button
                    onClick={() => setPaymentMethod('card')}
                    className={`p-4 rounded-xl border-2 text-center transition ${paymentMethod === 'card' ? 'border-[#D4AF37] bg-[#FFF3E0]' : 'border-gray-200 hover:border-[#D4AF37]/50'}`}
                  >
                    <CreditCard className="w-6 h-6 mx-auto mb-2 text-[#3E2723]" />
                    <span className="text-xs font-medium">Tarjeta</span>
                  </button>
                  <button
                    onClick={() => setPaymentMethod('pse')}
                    className={`p-4 rounded-xl border-2 text-center transition ${paymentMethod === 'pse' ? 'border-[#D4AF37] bg-[#FFF3E0]' : 'border-gray-200 hover:border-[#D4AF37]/50'}`}
                  >
                    <Building2 className="w-6 h-6 mx-auto mb-2 text-[#3E2723]" />
                    <span className="text-xs font-medium">PSE</span>
                  </button>
                  <button
                    onClick={() => setPaymentMethod('transfer')}
                    className={`p-4 rounded-xl border-2 text-center transition ${paymentMethod === 'transfer' ? 'border-[#D4AF37] bg-[#FFF3E0]' : 'border-gray-200 hover:border-[#D4AF37]/50'}`}
                  >
                    <Smartphone className="w-6 h-6 mx-auto mb-2 text-[#3E2723]" />
                    <span className="text-xs font-medium">Transferencia</span>
                  </button>
                </div>

                {/* Card Form */}
                {paymentMethod === 'card' && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm text-[#5D4037] mb-1">Nombre del titular</label>
                      <input placeholder="Como aparece en la tarjeta" className="input-field" />
                    </div>
                    <div>
                      <label className="block text-sm text-[#5D4037] mb-1">Número de tarjeta</label>
                      <input placeholder="0000 0000 0000 0000" className="input-field" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm text-[#5D4037] mb-1">Fecha de vencimiento</label>
                        <input placeholder="MM/AA" className="input-field" />
                      </div>
                      <div>
                        <label className="block text-sm text-[#5D4037] mb-1">CVV</label>
                        <input placeholder="123" className="input-field" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm text-[#5D4037] mb-1">Número de cuotas</label>
                      <select className="input-field">
                        <option>1 cuota - ${grandTotal.toLocaleString('es-CO')}</option>
                        <option>3 cuotas - ${Math.round(grandTotal/3).toLocaleString('es-CO')}</option>
                        <option>6 cuotas - ${Math.round(grandTotal/6).toLocaleString('es-CO')}</option>
                        <option>12 cuotas - ${Math.round(grandTotal/12).toLocaleString('es-CO')}</option>
                      </select>
                    </div>
                  </div>
                )}

                {paymentMethod === 'pse' && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm text-[#5D4037] mb-1">Selecciona tu banco</label>
                      <select className="input-field">
                        <option>Bancolombia</option>
                        <option>Davivienda</option>
                        <option>Banco de Bogotá</option>
                        <option>BBVA Colombia</option>
                        <option>Nequi</option>
                        <option>Daviplata</option>
                      </select>
                    </div>
                    <p className="text-sm text-[#5D4037] bg-[#FFF3E0] p-4 rounded-xl">
                      Serás redirigido a la pasarela segura de Wompi para completar el pago con PSE.
                    </p>
                  </div>
                )}

                {paymentMethod === 'transfer' && (
                  <div className="bg-[#FFF3E0] p-4 rounded-xl">
                    <p className="text-sm text-[#5D4037] mb-2">
                      Realiza una transferencia a la cuenta:
                    </p>
                    <p className="font-bold text-[#3E2723]">Bancolombia - Ahorros</p>
                    <p className="text-[#3E2723]">Cuenta: 123-456789-00</p>
                    <p className="text-[#3E2723]">A nombre: ChocoO'nline SAS</p>
                    <p className="text-sm text-[#8D6E63] mt-2">
                      Envía el comprobante a pagos@chocoonline.co
                    </p>
                  </div>
                )}

                <div className="flex items-center space-x-2 mt-6 mb-4 text-green-600">
                  <Lock className="w-4 h-4" />
                  <span className="text-xs font-medium">Pago seguro procesado por Wompi - PCI DSS</span>
                </div>

                <button
                  onClick={handlePayment}
                  className="w-full bg-[#D4AF37] text-[#3E2723] py-3 rounded-xl font-semibold hover:bg-[#C9A227] transition shadow-lg"
                >
                  Pagar ${grandTotal.toLocaleString('es-CO')} COP
                </button>
              </div>
            </div>

            {/* Summary */}
            <div className="bg-white rounded-2xl p-5 border border-[#D4AF37]/20 h-fit">
              <h3 className="font-bold text-[#3E2723] mb-3">Resumen</h3>
              <div className="space-y-2 text-sm mb-4">
                <div className="flex justify-between text-[#5D4037]">
                  <span>Subtotal</span>
                  <span>${total.toLocaleString('es-CO')}</span>
                </div>
                <div className="flex justify-between text-[#5D4037]">
                  <span>Envío</span>
                  <span>{shipping === 0 ? 'GRATIS' : `$${shipping.toLocaleString('es-CO')}`}</span>
                </div>
                <div className="border-t border-[#D4AF37]/20 pt-2 flex justify-between font-bold text-[#3E2723]">
                  <span>Total</span>
                  <span className="text-[#D4AF37]">${grandTotal.toLocaleString('es-CO')}</span>
                </div>
              </div>
              <div className="bg-[#FFF8E7] rounded-xl p-3 text-xs text-[#5D4037]">
                <p><strong>Envío a:</strong> Bogotá, Colombia</p>
                <p><strong>Entrega:</strong> 2-3 días hábiles</p>
              </div>
            </div>
          </div>
        )}

        {step === 'processing' && (
          <div className="text-center py-20">
            <div className="w-16 h-16 border-4 border-[#D4AF37] border-t-transparent rounded-full animate-spin mx-auto mb-6" />
            <h2 className="text-2xl font-bold text-[#3E2723] mb-2">Procesando tu pago...</h2>
            <p className="text-[#5D4037]">Por favor no cierres esta ventana. Estamos conectando con Wompi.</p>
          </div>
        )}
      </div>
    </div>
  );
}
