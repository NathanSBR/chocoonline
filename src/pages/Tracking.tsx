import { useState } from 'react';
import { Search, Truck, CheckCircle, Clock, MapPin } from 'lucide-react';

interface TrackingProps {
  onNavigate: (page: string) => void;
}

export default function Tracking({ onNavigate: _onNavigate }: TrackingProps) {
  const [trackingNumber, setTrackingNumber] = useState('');
  const [searched, setSearched] = useState(false);

  const handleSearch = () => {
    if (trackingNumber.trim()) setSearched(true);
  };

  const steps = [
    { label: 'Pedido Confirmado', time: '31 may, 10:30 AM', done: true },
    { label: 'En Preparación', time: '31 may, 02:15 PM', done: true },
    { label: 'Despachado', time: '31 may, 04:00 PM', done: true },
    { label: 'En Camino', time: '01 jun, 09:00 AM', done: true },
    { label: 'Entregado', time: 'Estimado: 02 jun', done: false },
  ];

  return (
    <div className="min-h-screen bg-[#FFF8E7]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-10">
          <Truck className="w-12 h-12 text-[#D4AF37] mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-[#3E2723] mb-2">Seguimiento de Pedido</h1>
          <p className="text-[#5D4037]">Ingresa tu número de guía para rastrear tu pedido</p>
        </div>

        {/* Search */}
        <div className="flex gap-3 mb-10">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8D6E63]" />
            <input
              type="text"
              value={trackingNumber}
              onChange={e => setTrackingNumber(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSearch()}
              placeholder="Ej: TRK123456789"
              className="w-full pl-12 pr-4 py-4 rounded-xl border border-[#D4AF37]/30 bg-white focus:outline-none focus:ring-2 focus:ring-[#D4AF37] text-[#3E2723] text-lg"
            />
          </div>
          <button
            onClick={handleSearch}
            className="bg-[#D4AF37] text-[#3E2723] px-8 py-4 rounded-xl font-semibold hover:bg-[#C9A227] transition"
          >
            Buscar
          </button>
        </div>

        {/* Quick demo button */}
        {!searched && (
          <div className="text-center mb-8">
            <button
              onClick={() => { setTrackingNumber('TRK837460915'); setSearched(true); }}
              className="text-sm text-[#8D6E63] hover:text-[#D4AF37] underline transition"
            >
              Ver demo de seguimiento
            </button>
          </div>
        )}

        {/* Results */}
        {searched && (
          <div className="bg-white rounded-2xl p-6 border border-[#D4AF37]/20 shadow-lg">
            <div className="flex flex-wrap justify-between items-start mb-6">
              <div>
                <p className="text-sm text-[#8D6E63]">Pedido</p>
                <p className="font-bold text-[#3E2723] text-lg">#CH-2026-0042</p>
              </div>
              <div>
                <p className="text-sm text-[#8D6E63]">Transportadora</p>
                <p className="font-bold text-[#3E2723]">Servientrega</p>
              </div>
              <div>
                <p className="text-sm text-[#8D6E63]">Estado</p>
                <span className="inline-flex items-center space-x-1 bg-[#FFF3E0] text-[#D4AF37] px-3 py-1 rounded-full text-sm font-medium">
                  <Truck className="w-3 h-3" />
                  <span>En Camino</span>
                </span>
              </div>
            </div>

            {/* Timeline */}
            <div className="relative">
              {steps.map((step, i) => (
                <div key={i} className="flex items-start mb-6 last:mb-0">
                  <div className="flex flex-col items-center mr-4">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      step.done ? 'bg-green-100 text-green-600' : 'bg-[#FFF3E0] text-[#D4AF37]'
                    }`}>
                      {step.done ? <CheckCircle className="w-5 h-5" /> : <Clock className="w-5 h-5" />}
                    </div>
                    {i < steps.length - 1 && (
                      <div className={`w-px h-10 mt-1 ${step.done ? 'bg-green-300' : 'bg-[#D4AF37]/30'}`} />
                    )}
                  </div>
                  <div className="pt-1">
                    <p className={`font-medium ${step.done ? 'text-[#3E2723]' : 'text-[#8D6E63]'}`}>{step.label}</p>
                    <p className="text-xs text-[#8D6E63]">{step.time}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Address */}
            <div className="mt-6 pt-6 border-t border-[#D4AF37]/20">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-[#3E2723]">Dirección de entrega</p>
                  <p className="text-sm text-[#5D4037]">Calle del Cacao 123, Bogotá, Colombia</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
