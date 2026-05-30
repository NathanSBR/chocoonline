import { ArrowRight, MessageCircle, Shield, Sparkles, Truck } from 'lucide-react';
import { products } from '@/data/products';

interface HomeProps {
  onNavigate: (page: string, productId?: string) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  const featuredIds = ['CH-001', 'CH-003', 'CH-005'];
  const featured = products.filter((product) => featuredIds.includes(product.id));

  return (
    <div className="min-h-screen bg-[#FFF8E7]">
      {/* Hero Section */}
      <section className="relative min-h-[620px] overflow-hidden bg-[#2A1713] text-white">
        <img
          src="/images/products/caja-regalo-premium.jpg"
          alt="Caja de chocolates artesanales ChocoO'nline"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-70"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(42,23,19,0.98)_0%,rgba(42,23,19,0.86)_42%,rgba(42,23,19,0.34)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-[linear-gradient(180deg,rgba(42,23,19,0)_0%,#FFF8E7_100%)]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-28 md:pt-28">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/35 bg-[#D4AF37]/15 px-4 py-2 text-sm font-semibold text-[#F0C94A]">
              <Sparkles className="w-4 h-4" />
              <span>Impulsado por inteligencia artificial</span>
            </div>
            <h1 className="mt-7 max-w-2xl text-4xl font-bold leading-[1.05] md:text-6xl lg:text-7xl">
              Chocolates artesanales para regalar mejor
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-[#F8E6C7] md:text-lg">
              Bombones, trufas y cajas premium elaboradas con cacao colombiano, recomendaciones inteligentes y opciones personalizadas para cada ocasión.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                onClick={() => onNavigate('catalog')}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#D4AF37] px-7 py-3 font-semibold text-[#2A1713] shadow-lg shadow-black/20 hover:bg-[#E3C454]"
              >
                <span>Ver catálogo</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              <button
                onClick={() => onNavigate('catalog')}
                className="inline-flex items-center justify-center rounded-lg border border-[#D4AF37] px-7 py-3 font-semibold text-[#F0C94A] hover:bg-[#D4AF37] hover:text-[#2A1713]"
              >
                Personalizar regalo
              </button>
            </div>
          </div>

          <div className="mt-14 grid max-w-3xl grid-cols-1 gap-3 sm:grid-cols-3">
            {featured.map((p) => (
              <button
                key={p.id}
                onClick={() => onNavigate('product', p.id)}
                className="group flex items-center gap-3 rounded-lg border border-white/10 bg-white/10 p-3 text-left backdrop-blur-md hover:border-[#D4AF37]/70 hover:bg-white/15"
              >
                <img
                  src={p.image}
                  alt={p.name}
                  className="h-14 w-16 flex-none rounded-md object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <span className="min-w-0">
                  <span className="block truncate text-sm font-semibold text-white">{p.name}</span>
                  <span className="mt-1 block text-sm font-bold text-[#F0C94A]">${p.price.toLocaleString('es-CO')}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#3E2723] mb-3">¿Por qué elegir ChocoO'nline?</h2>
            <p className="text-[#5D4037]">La dulzura artesanal encuentra la experiencia digital</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Sparkles, title: 'IA personalizada', desc: 'Nuestro chatbot recomienda el chocolate perfecto según la ocasión, gustos y presupuesto.' },
              { icon: Truck, title: 'Envío seguro', desc: 'Empaque térmico especializado y alianzas con mensajería confiable. Rastreo en tiempo real.' },
              { icon: Shield, title: 'Pago protegido', desc: 'Pasarela Wompi con certificación PCI DSS. No almacenamos tus datos financieros.' },
            ].map((f, i) => (
              <div key={i} className="bg-[#FFF8E7] rounded-lg p-6 border border-[#D4AF37]/20 hover:shadow-lg transition">
                <div className="w-12 h-12 bg-[#D4AF37]/20 rounded-lg flex items-center justify-center mb-4">
                  <f.icon className="w-6 h-6 text-[#D4AF37]" />
                </div>
                <h3 className="text-lg font-bold text-[#3E2723] mb-2">{f.title}</h3>
                <p className="text-sm text-[#5D4037] leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-[#FFF8E7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#3E2723] mb-3">Productos destacados</h2>
            <p className="text-[#5D4037]">Los favoritos de nuestros clientes</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {featured.map((p) => (
              <div key={p.id} className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition group">
                <div className="aspect-[3/2] overflow-hidden bg-[#F6E8D1]">
                  <img
                    src={p.image}
                    alt={p.name}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition duration-500"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-[#3E2723] mb-2">{p.name}</h3>
                  <p className="text-[#D4AF37] font-bold text-lg mb-3">${p.price.toLocaleString('es-CO')} COP</p>
                  <button
                    onClick={() => onNavigate('product', p.id)}
                    className="w-full bg-[#3E2723] text-white py-2 rounded-lg font-medium hover:bg-[#5D4037] transition"
                  >
                    Ver detalle
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <button
              onClick={() => onNavigate('catalog')}
              className="inline-flex items-center space-x-2 border-2 border-[#3E2723] text-[#3E2723] px-6 py-3 rounded-lg font-semibold hover:bg-[#3E2723] hover:text-white transition"
            >
              <span>Ver todo el catálogo</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* AI Chatbot Promo */}
      <section className="py-16 bg-[#3E2723] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-4">
                ¿No sabes qué elegir? <span className="text-[#D4AF37]">Nuestra IA te ayuda</span>
              </h2>
              <p className="text-[#D7CCC8] mb-6 leading-relaxed">
                Cuéntanos la ocasión, el presupuesto y los gustos de la persona, y nuestro asistente virtual te recomendará el chocolate artesanal perfecto en segundos.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center space-x-2 text-[#D4AF37]">
                  <MessageCircle className="w-5 h-5" />
                  <span className="font-medium">Chatbot 24/7</span>
                </div>
                <div className="flex items-center space-x-2 text-[#D4AF37]">
                  <Sparkles className="w-5 h-5" />
                  <span className="font-medium">Recomendaciones inteligentes</span>
                </div>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-[#D4AF37] rounded-full flex items-center justify-center flex-shrink-0">
                    <Bot className="w-4 h-4 text-[#3E2723]" />
                  </div>
                  <div className="bg-white/20 rounded-lg rounded-tl-none px-4 py-2 text-sm">
                    ¡Hola! Soy ChocoBot. ¿Para qué ocasión buscas el regalo perfecto?
                  </div>
                </div>
                <div className="flex items-start space-x-3 justify-end">
                  <div className="bg-[#D4AF37] text-[#3E2723] rounded-lg rounded-tr-none px-4 py-2 text-sm font-medium">
                    Es el cumpleaños de mi mamá, le encanta el chocolate oscuro.
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-[#D4AF37] rounded-full flex items-center justify-center flex-shrink-0">
                    <Bot className="w-4 h-4 text-[#3E2723]" />
                  </div>
                  <div className="bg-white/20 rounded-lg rounded-tl-none px-4 py-2 text-sm">
                    Perfecto. Te recomiendo nuestra <strong>Caja de Regalo Premium</strong> con bombones de chocolate oscuro y tarjeta personalizada.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function Bot({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 8V4H8" /><rect width="16" height="12" x="4" y="8" rx="2" /><path d="M2 14h2" /><path d="M20 14h2" /><path d="M15 13v2" /><path d="M9 13v2" />
    </svg>
  );
}
