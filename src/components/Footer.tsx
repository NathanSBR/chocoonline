import { Instagram, Facebook, MessageCircle } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#3E2723] text-[#FFF8E7] pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <img src="/images/logo_chocoonline.png" alt="ChocoO'nline" className="h-10 w-10 rounded-full" />
              <span className="text-[#D4AF37] font-bold text-lg">ChocoO'nline</span>
            </div>
            <p className="text-sm text-[#D7CCC8] leading-relaxed">
              Dulzura artesanal, experiencia digital. Chocolates personalizados con toque colombiano e inteligencia artificial.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-[#D4AF37] font-semibold mb-3">Navegación</h4>
            <ul className="space-y-2 text-sm">
              <li><button onClick={() => onNavigate('home')} className="text-[#D7CCC8] hover:text-[#D4AF37] transition">Inicio</button></li>
              <li><button onClick={() => onNavigate('catalog')} className="text-[#D7CCC8] hover:text-[#D4AF37] transition">Catálogo</button></li>
              <li><button onClick={() => onNavigate('tracking')} className="text-[#D7CCC8] hover:text-[#D4AF37] transition">Seguimiento</button></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[#D4AF37] font-semibold mb-3">Contacto</h4>
            <ul className="space-y-2 text-sm text-[#D7CCC8]">
              <li>contacto@chocoonline.co</li>
              <li>+57 300 123 4567</li>
              <li>Bogotá, Colombia</li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-[#D4AF37] font-semibold mb-3">Síguenos</h4>
            <div className="flex space-x-3">
              <span className="p-2 bg-[#5D4037] rounded-lg hover:bg-[#D4AF37] hover:text-[#3E2723] transition cursor-pointer">
                <Instagram className="w-4 h-4" />
              </span>
              <span className="p-2 bg-[#5D4037] rounded-lg hover:bg-[#D4AF37] hover:text-[#3E2723] transition cursor-pointer">
                <Facebook className="w-4 h-4" />
              </span>
              <span className="p-2 bg-[#5D4037] rounded-lg hover:bg-[#D4AF37] hover:text-[#3E2723] transition cursor-pointer">
                <MessageCircle className="w-4 h-4" />
              </span>
            </div>
          </div>
        </div>

        <div className="border-t border-[#5D4037] pt-4 text-center text-xs text-[#D7CCC8]">
          <p>© 2026 ChocoO'nline. Universidad Militar Nueva Granada - Electiva de Contexto II: Comercio Electrónico.</p>
          <p className="mt-1">Jonathan Stevens Betancourt Romero | Docente: Fabio Enrique Camero Angarita</p>
        </div>
      </div>
    </footer>
  );
}
