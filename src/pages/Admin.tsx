import { Package, Users, ShoppingCart, TrendingUp, AlertTriangle, CheckCircle, Clock, Truck } from 'lucide-react';

interface AdminProps {
  onNavigate: (page: string) => void;
}

export default function Admin({ onNavigate }: AdminProps) {
  const stats = [
    { label: 'Ventas del Mes', value: '$12.540.000', icon: TrendingUp, color: 'bg-green-100 text-green-700' },
    { label: 'Pedidos', value: '145', icon: ShoppingCart, color: 'bg-[#FFF3E0] text-[#D4AF37]' },
    { label: 'Clientes Nuevos', value: '38', icon: Users, color: 'bg-blue-100 text-blue-700' },
    { label: 'Productos', value: '24', icon: Package, color: 'bg-purple-100 text-purple-700' },
  ];

  const recentOrders = [
    { id: 'CH-2026-0042', customer: 'María García', date: '31/05/2026', amount: 255000, status: 'preparing' },
    { id: 'CH-2026-0041', customer: 'Carlos López', date: '31/05/2026', amount: 120000, status: 'shipped' },
    { id: 'CH-2026-0040', customer: 'Ana Martínez', date: '30/05/2026', amount: 180000, status: 'delivered' },
    { id: 'CH-2026-0039', customer: 'Juan Pérez', date: '30/05/2026', amount: 90000, status: 'pending' },
    { id: 'CH-2026-0038', customer: 'Empresa ABC', date: '29/05/2026', amount: 1800000, status: 'preparing' },
  ];

  const topProducts = [
    { name: 'Caja de Regalo Premium', sales: 42, pct: 85 },
    { name: 'Bombones de Chocolate Oscuro', sales: 38, pct: 75 },
    { name: 'Chocolate Personalizado', sales: 31, pct: 62 },
    { name: 'Ancheta Dulce Especial', sales: 24, pct: 48 },
  ];

  const lowStock = [
    { name: 'Cacao en Polvo', qty: '10 kg' },
    { name: 'Moldes de Trufas', qty: '20 unid.' },
    { name: 'Chocolate de Cobertura', qty: '5 kg' },
  ];

  const statusBadge = (status: string) => {
    const map: Record<string, { text: string; class: string; icon: typeof CheckCircle }> = {
      pending: { text: 'Pendiente', class: 'bg-yellow-100 text-yellow-700', icon: Clock },
      preparing: { text: 'En Preparación', class: 'bg-blue-100 text-blue-700', icon: Package },
      shipped: { text: 'Enviado', class: 'bg-purple-100 text-purple-700', icon: Truck },
      delivered: { text: 'Entregado', class: 'bg-green-100 text-green-700', icon: CheckCircle },
    };
    const s = map[status] || map.pending;
    const Icon = s.icon;
    return (
      <span className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${s.class}`}>
        <Icon className="w-3 h-3" />
        <span>{s.text}</span>
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-[#FFF8E7]">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#3E2723] to-[#5D4037] text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold">Panel Administrativo</h1>
              <p className="text-[#D7CCC8] text-sm">ChocoO'nline - Gestión de operaciones</p>
            </div>
            <button
              onClick={() => onNavigate('home')}
              className="text-sm text-[#D4AF37] hover:text-white transition"
            >
              ← Volver a la tienda
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((s, i) => (
            <div key={i} className="bg-white rounded-2xl p-5 border border-[#D4AF37]/10 shadow-sm">
              <div className="flex justify-between items-start mb-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${s.color}`}>
                  <s.icon className="w-5 h-5" />
                </div>
              </div>
              <p className="text-2xl font-bold text-[#3E2723]">{s.value}</p>
              <p className="text-xs text-[#8D6E63] mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Recent Orders */}
          <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-[#D4AF37]/10">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-[#3E2723]">Últimos Pedidos</h3>
              <button className="text-sm text-[#D4AF37] hover:underline">Ver todos</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-[#D4AF37]/20">
                    <th className="text-left py-2 text-[#8D6E63] font-medium">ID Pedido</th>
                    <th className="text-left py-2 text-[#8D6E63] font-medium">Cliente</th>
                    <th className="text-left py-2 text-[#8D6E63] font-medium">Fecha</th>
                    <th className="text-left py-2 text-[#8D6E63] font-medium">Monto</th>
                    <th className="text-left py-2 text-[#8D6E63] font-medium">Estado</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map(o => (
                    <tr key={o.id} className="border-b border-gray-50 last:border-0">
                      <td className="py-3 font-medium text-[#3E2723]">{o.id}</td>
                      <td className="py-3 text-[#5D4037]">{o.customer}</td>
                      <td className="py-3 text-[#8D6E63]">{o.date}</td>
                      <td className="py-3 text-[#3E2723]">${o.amount.toLocaleString('es-CO')}</td>
                      <td className="py-3">{statusBadge(o.status)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Alerts + Top Products */}
          <div className="space-y-6">
            {/* Low Stock Alert */}
            <div className="bg-white rounded-2xl p-5 border border-red-100">
              <div className="flex items-center space-x-2 mb-3">
                <AlertTriangle className="w-5 h-5 text-red-500" />
                <h3 className="font-bold text-[#3E2723]">Alertas de Inventario</h3>
              </div>
              <div className="space-y-2">
                {lowStock.map((item, i) => (
                  <div key={i} className="flex justify-between items-center text-sm py-2 border-b border-gray-50 last:border-0">
                    <span className="text-[#5D4037]">{item.name}</span>
                    <span className="text-red-500 font-medium text-xs">{item.qty}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Top Products */}
            <div className="bg-white rounded-2xl p-5 border border-[#D4AF37]/10">
              <h3 className="font-bold text-[#3E2723] mb-4">Productos Más Vendidos</h3>
              <div className="space-y-3">
                {topProducts.map((p, i) => (
                  <div key={i}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-[#5D4037]">{p.name}</span>
                      <span className="text-[#8D6E63]">{p.sales} ventas</span>
                    </div>
                    <div className="h-2 bg-[#FFF8E7] rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-[#D4AF37] to-[#C9A227] rounded-full" style={{ width: `${p.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
