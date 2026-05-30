import { useState } from 'react';
import { Search, SlidersHorizontal, Star } from 'lucide-react';
import { products, categories, occasions } from '@/data/products';

interface CatalogProps {
  onNavigate: (page: string, productId?: string) => void;
}

export default function Catalog({ onNavigate }: CatalogProps) {
  const [activeCategory, setActiveCategory] = useState('todos');
  const [activeOccasion, setActiveOccasion] = useState('');
  const [search, setSearch] = useState('');
  const [priceRange, setPriceRange] = useState(200000);
  const [showFilters, setShowFilters] = useState(false);

  const filtered = products.filter(p => {
    if (activeCategory !== 'todos' && p.category !== activeCategory) return false;
    if (activeOccasion && !p.occasion?.includes(activeOccasion)) return false;
    if (p.price > priceRange) return false;
    if (search && !p.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-[#FFF8E7]">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#3E2723] to-[#5D4037] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Nuestro Catálogo</h1>
          <p className="text-[#D7CCC8]">Chocolates artesanales colombianos para cada ocasión</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search & Filter Bar */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8D6E63]" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Buscar chocolates..."
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#D4AF37]/30 bg-white focus:outline-none focus:ring-2 focus:ring-[#D4AF37] text-[#3E2723]"
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center justify-center space-x-2 px-6 py-3 bg-white border border-[#D4AF37]/30 rounded-xl text-[#3E2723] hover:bg-[#FFF3E0] transition"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>Filtros</span>
          </button>
        </div>

        {/* Filters */}
        {showFilters && (
          <div className="bg-white rounded-2xl p-6 mb-6 border border-[#D4AF37]/20">
            <div className="mb-4">
              <label className="text-sm font-semibold text-[#3E2723] mb-2 block">Precio máximo: ${priceRange.toLocaleString('es-CO')}</label>
              <input
                type="range"
                min={20000}
                max={200000}
                step={5000}
                value={priceRange}
                onChange={e => setPriceRange(Number(e.target.value))}
                className="w-full accent-[#D4AF37]"
              />
            </div>
            <div>
              <label className="text-sm font-semibold text-[#3E2723] mb-2 block">Ocasión</label>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setActiveOccasion('')}
                  className={`px-4 py-2 rounded-lg text-sm transition ${!activeOccasion ? 'bg-[#D4AF37] text-[#3E2723]' : 'bg-[#FFF8E7] text-[#5D4037] hover:bg-[#D4AF37]/20'}`}
                >
                  Todas
                </button>
                {occasions.map(o => (
                  <button
                    key={o.id}
                    onClick={() => setActiveOccasion(o.id)}
                    className={`px-4 py-2 rounded-lg text-sm transition ${activeOccasion === o.id ? 'bg-[#D4AF37] text-[#3E2723]' : 'bg-[#FFF8E7] text-[#5D4037] hover:bg-[#D4AF37]/20'}`}
                  >
                    {o.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Categories */}
        <div className="flex flex-wrap gap-2 mb-8 overflow-x-auto pb-2">
          {categories.map(c => (
            <button
              key={c.id}
              onClick={() => setActiveCategory(c.id)}
              className={`px-5 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition ${
                activeCategory === c.id
                  ? 'bg-[#3E2723] text-[#D4AF37]'
                  : 'bg-white text-[#5D4037] border border-[#D4AF37]/30 hover:border-[#D4AF37]'
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-[#8D6E63] text-lg">No se encontraron productos con los filtros seleccionados.</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filtered.map(p => (
              <div key={p.id} className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition group border border-[#D4AF37]/10">
                <div className="aspect-[3/2] overflow-hidden bg-[#F6E8D1]">
                  <img
                    src={p.image}
                    alt={p.name}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition duration-500"
                  />
                </div>
                <div className="p-4">
                  <div className="flex items-center space-x-1 mb-1">
                    <Star className="w-3 h-3 fill-[#D4AF37] text-[#D4AF37]" />
                    <span className="text-xs text-[#8D6E63]">{p.rating}</span>
                  </div>
                  <h3 className="font-bold text-[#3E2723] mb-1 text-sm line-clamp-2">{p.name}</h3>
                  <p className="text-[#D4AF37] font-bold mb-3">${p.price.toLocaleString('es-CO')}</p>
                  <button
                    onClick={() => onNavigate('product', p.id)}
                    className="w-full bg-[#3E2723] text-white py-2 rounded-lg text-sm font-medium hover:bg-[#5D4037] transition"
                  >
                    {p.customizable ? 'Personalizar' : 'Ver Detalle'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
