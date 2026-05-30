import { CheckCircle, Package, Truck, Calendar, Download } from 'lucide-react';

interface ConfirmationProps {
  onNavigate: (page: string) => void;
}

export default function Confirmation({ onNavigate }: ConfirmationProps) {
  const orderId = 'CH-2026-' + String(Math.floor(Math.random() * 9000) + 1000);
  const trackingNum = 'TRK' + Math.floor(Math.random() * 1000000000);

  return (
    <div className="min-h-screen bg-[#FFF8E7] flex items-center justify-center py-12">
      <div className="max-w-2xl mx-auto px-4 w-full">
        <div className="bg-white rounded-3xl p-8 md:p-10 shadow-xl border border-[#D4AF37]/20 text-center">
          {/* Success Icon */}
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-12 h-12 text-green-600" />
          </div>

          <h1 className="text-3xl font-bold text-[#3E2723] mb-2">¡Pedido Confirmado!</h1>
          <p className="text-[#5D4037] mb-6">
            Gracias por tu compra. Hemos enviado un correo de confirmación a tu dirección.
          </p>

          {/* Order ID */}
          <div className="bg-[#FFF8E7] rounded-2xl p-4 mb-6 inline-block">
            <span className="text-sm text-[#5D4037]">Número de orden:</span>
            <p className="text-2xl font-bold text-[#D4AF37] tracking-wider">{orderId}</p>
          </div>

          {/* Details */}
          <div className="grid sm:grid-cols-3 gap-4 mb-8 text-left">
            <div className="bg-[#FFF8E7] rounded-xl p-4">
              <Package className="w-5 h-5 text-[#D4AF37] mb-2" />
              <p className="text-xs text-[#8D6E63]">Productos</p>
              <p className="font-bold text-[#3E2723] text-sm">Chocolates artesanales</p>
            </div>
            <div className="bg-[#FFF8E7] rounded-xl p-4">
              <Truck className="w-5 h-5 text-[#D4AF37] mb-2" />
              <p className="text-xs text-[#8D6E63]">Envío</p>
              <p className="font-bold text-[#3E2723] text-sm">Bogotá, Colombia</p>
            </div>
            <div className="bg-[#FFF8E7] rounded-xl p-4">
              <Calendar className="w-5 h-5 text-[#D4AF37] mb-2" />
              <p className="text-xs text-[#8D6E63]">Entrega estimada</p>
              <p className="font-bold text-[#3E2723] text-sm">2-3 días hábiles</p>
            </div>
          </div>

          {/* Tracking */}
          <div className="bg-[#3E2723] rounded-2xl p-5 mb-8 text-left">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-[#D7CCC8] text-sm">Número de guía</p>
                <p className="text-[#D4AF37] font-bold text-lg tracking-wider">{trackingNum}</p>
              </div>
              <button
                onClick={() => onNavigate('tracking')}
                className="bg-[#D4AF37] text-[#3E2723] px-4 py-2 rounded-lg text-sm font-semibold hover:bg-[#C9A227] transition"
              >
                Rastrear
              </button>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={() => onNavigate('tracking')}
              className="inline-flex items-center justify-center space-x-2 bg-[#3E2723] text-white px-6 py-3 rounded-xl font-semibold hover:bg-[#5D4037] transition"
            >
              <Truck className="w-4 h-4" />
              <span>Seguir mi Pedido</span>
            </button>
            <button
              onClick={() => onNavigate('home')}
              className="inline-flex items-center justify-center space-x-2 border-2 border-[#3E2723] text-[#3E2723] px-6 py-3 rounded-xl font-semibold hover:bg-[#3E2723] hover:text-white transition"
            >
              <span>Volver al Inicio</span>
            </button>
          </div>

          <div className="mt-6 flex justify-center">
            <button className="inline-flex items-center space-x-2 text-sm text-[#8D6E63] hover:text-[#3E2723] transition">
              <Download className="w-4 h-4" />
              <span>Descargar comprobante</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
