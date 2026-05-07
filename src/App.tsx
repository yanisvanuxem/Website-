import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { 
  ShoppingBag, 
  User, 
  Search, 
  ArrowRight, 
  Instagram, 
  Facebook, 
  Twitter,
  Flower2,
  Coffee,
  Sparkles,
  Menu,
  X,
  ChevronRight
} from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 md:px-12 py-4 ${
        isScrolled ? 'bg-brand-cream/80 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-8'
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Left Links */}
        <div className="hidden md:flex items-center space-x-8">
          <a href="#" className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] hover:text-brand-amber transition-colors">Collections</a>
          <a href="#" className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] hover:text-brand-amber transition-colors">Experience</a>
        </div>

        {/* Logo */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <h1 className="font-serif text-2xl md:text-3xl tracking-tighter text-brand-brown">
            Vanilla Addiction
          </h1>
        </div>

        {/* Right Links & Icons */}
        <div className="flex items-center space-x-4 md:space-x-8">
          <div className="hidden md:flex items-center space-x-8">
            <a href="#" className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] hover:text-brand-amber transition-colors">Bespoke</a>
            <a href="#" className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] hover:text-brand-amber transition-colors">Heritage</a>
          </div>
          <div className="flex items-center space-x-4">
            <button className="hover:text-brand-amber transition-colors"><User size={20} strokeWidth={1.5} /></button>
            <button className="relative hover:text-brand-amber transition-colors">
              <ShoppingBag size={20} strokeWidth={1.5} />
              <span className="absolute -top-1 -right-1 bg-brand-amber text-brand-cream text-[10px] w-4 h-4 flex items-center justify-center rounded-full">0</span>
            </button>
            <button className="md:hidden" onClick={() => setIsMobileMenuOpen(true)}>
              <Menu size={24} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 bg-brand-cream z-[60] flex flex-col p-8 md:hidden"
          >
            <div className="flex justify-between items-center mb-12">
              <h2 className="font-serif text-xl">Vanilla Addiction</h2>
              <button onClick={() => setIsMobileMenuOpen(false)}><X size={32} /></button>
            </div>
            <div className="flex flex-col space-y-6">
              {['Collections', 'Experience', 'Bespoke', 'Heritage'].map((item) => (
                <a key={item} href="#" className="font-serif text-4xl hover:text-brand-amber transition-colors border-b border-brand-brown/10 pb-4">{item}</a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-12 items-center z-10">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="space-y-6"
        >
          <span className="font-sans text-[11px] font-bold tracking-[0.4em] text-brand-amber uppercase">New Arrival</span>
          <h2 className="font-serif text-6xl md:text-8xl leading-[0.95] tracking-tight">
            Vanilla<br />Addiction
          </h2>
          <p className="font-sans text-lg text-brand-brown/70 max-w-sm leading-relaxed">
            The quintessence of refined indulgence. A symphony where Madagascan vanilla meets the electric energy of roasted dark coffee.
          </p>
          <button className="bg-brand-brown text-brand-cream font-sans text-xs font-bold tracking-widest uppercase px-10 py-5 gold-glow inline-flex items-center space-x-3 group">
            <span>Explore the Scent</span>
            <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>

        <motion.div 
          style={{ y: y1 }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="relative group"
        >
          <div className="absolute inset-0 bg-brand-amber/5 rounded-full blur-[120px] scale-150 animate-pulse pointer-events-none" />
          <img 
            src="https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=1974&auto=format&fit=crop" 
            alt="Vanilla Addiction Perfume"
            className="relative z-10 w-full max-w-md mx-auto drop-shadow-2xl hover:scale-105 transition-transform duration-700 pointer-events-none"
          />
        </motion.div>
      </div>

      {/* Decorative Circles */}
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-brand-gold/5 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-amber/5 rounded-full blur-3xl translate-y-1/3 translate-x-1/3" />
    </section>
  );
};

const Storytelling = () => {
  return (
    <section className="relative py-32 md:py-48 overflow-hidden">
      <div className="absolute inset-0 bg-brand-brown z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-amber/40 via-transparent to-brand-brown opacity-60" />
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="relative z-10 max-w-4xl mx-auto px-6 text-center text-brand-cream"
      >
        <h3 className="font-serif text-2xl md:text-3xl italic mb-12 opacity-80">L'Expérience Sensorielle</h3>
        <p className="font-serif text-3xl md:text-5xl leading-tight md:leading-snug mb-16 px-4">
          "Plus qu'un parfum, une obsession. Succombez à l'étreinte chaleureuse de la vanille de Madagascar mariée à l'énergie brute du café noir."
        </p>
        <div className="h-px w-24 bg-brand-gold mx-auto opacity-50" />
      </motion.div>
    </section>
  );
};

const ProductShop = () => {
  const [selectedSize, setSelectedSize] = useState('100ML');

  return (
    <section className="py-24 md:py-32 bg-brand-cream">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-20">
        {/* Gallery */}
        <div className="space-y-6">
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="bg-brand-brown/5 rounded-3xl p-12 aspect-[4/5] flex items-center justify-center overflow-hidden"
          >
            <img 
              src="https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=1974&auto=format&fit=crop" 
              alt="Close up product"
              className="w-full max-w-sm drop-shadow-xl"
            />
          </motion.div>
        </div>

        {/* Configurator */}
        <div className="flex flex-col justify-center space-y-10">
          <div>
            <h3 className="font-serif text-4xl md:text-5xl text-brand-brown mb-4">Vanilla Addiction Eau de Parfum</h3>
            <div className="flex items-center space-x-4">
              <span className="font-serif text-2xl text-brand-amber">185,00 €</span>
              <div className="h-px flex-grow bg-brand-brown/10" />
            </div>
          </div>

          <div className="space-y-6">
            <span className="font-sans text-[11px] font-bold tracking-widest uppercase text-brand-brown/50">Select Size</span>
            <div className="flex space-x-4">
              {['50ML', '100ML'].map((size) => (
                <button 
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`flex-1 py-4 font-sans text-xs font-bold tracking-widest uppercase border transition-all duration-300 ${
                    selectedSize === size 
                      ? 'bg-brand-brown text-brand-cream border-brand-brown' 
                      : 'bg-transparent text-brand-brown border-brand-brown/20 hover:border-brand-brown'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <button className="w-full bg-brand-brown text-brand-cream py-6 font-sans text-[10px] font-bold tracking-[0.3em] uppercase gold-glow">
            Add to Bag
          </button>

          {/* Related */}
          <div className="pt-12 border-t border-brand-brown/10">
            <span className="font-sans text-[11px] font-bold tracking-widest uppercase text-brand-brown/50 block mb-8">Complete Your Routine</span>
            <div className="grid grid-cols-2 gap-8">
              {[
                { name: 'Vanilla Cloud', type: 'Body Mist', price: '45€', img: 'https://images.unsplash.com/photo-1592303637753-ce1e6b8a0ffb?w=500' },
                { name: 'Amber Essence', type: 'Hair Mist', price: '35€', img: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=500' }
              ].map((item) => (
                <div key={item.name} className="group cursor-pointer">
                  <div className="bg-brand-brown/5 aspect-square rounded-2xl mb-4 overflow-hidden p-6 flex items-center justify-center">
                    <img 
                      src={item.img} 
                      alt={item.name} 
                      className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <span className="font-sans text-[9px] font-bold tracking-widest uppercase text-brand-amber mb-1 block">{item.type}</span>
                  <h4 className="font-serif text-lg text-brand-brown">{item.name}</h4>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const OlfactoryPyramid = () => {
  return (
    <section className="py-24 bg-brand-cream/50 border-y border-brand-brown/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-20">
          <h3 className="font-serif text-4xl text-brand-brown">The Olfactory Pyramid</h3>
          <div className="w-20 h-px bg-brand-amber mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-px md:bg-brand-brown/5">
          {[
            {
              role: 'Top Notes',
              scent: 'White Flowers',
              desc: 'The initial luminosity. A radiant bouquet that opens the fragrance with ethereal elegance.',
              icon: Flower2
            },
            {
              role: 'Heart Notes',
              scent: 'Dark Coffee',
              desc: 'The vibrating pulse. A rich, roasted energy that provides depth and character.',
              icon: Coffee
            },
            {
              role: 'Base Notes',
              scent: 'Vanilla & Amber',
              desc: 'The lasting embrace. A sensual trail of warmth that lingers on the skin for hours.',
              icon: Sparkles
            }
          ].map((note, idx) => (
            <div key={idx} className="bg-brand-cream/80 p-12 text-center flex flex-col items-center">
              <div className="w-16 h-16 bg-brand-amber/10 rounded-full flex items-center justify-center mb-8 text-brand-amber">
                <note.icon size={32} strokeWidth={1} />
              </div>
              <span className="font-sans text-[10px] font-semibold tracking-widest uppercase text-brand-amber mb-2">{note.role}</span>
              <h4 className="font-serif text-2xl text-brand-brown mb-6">{note.scent}</h4>
              <p className="font-sans text-sm text-brand-brown/60 leading-relaxed max-w-xs">{note.desc}</p>
            </div>
          ))}
        </div>

        {/* Intensity Scale */}
        <div className="mt-32 max-w-xl mx-auto text-center">
          <span className="font-sans text-[10px] font-bold tracking-widest uppercase text-brand-brown/40 block mb-6">Scent Intensity</span>
          <div className="relative h-px bg-brand-brown/10 w-full mb-4">
             <div className="absolute right-[15%] top-1/2 -translate-y-1/2 w-4 h-4 rounded-full border-2 border-brand-amber bg-brand-cream" />
             <div className="absolute left-0 top-0 h-full w-[85%] bg-gradient-to-r from-transparent to-brand-amber" />
          </div>
          <div className="flex justify-between items-center px-2">
            <span className="font-sans text-[9px] tracking-widest uppercase opacity-40">Subtle</span>
            <span className="font-sans text-[9px] tracking-widest uppercase opacity-40">Intense</span>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-brand-brown text-brand-cream pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
        <div className="space-y-8">
          <h2 className="font-serif text-3xl">Vanilla Addiction</h2>
          <p className="font-sans text-sm text-brand-cream/60 leading-relaxed max-w-xs">
            Artisanal fragrances crafted with the finest ingredients from across the globe. A Gulf Orchid Experience.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="w-10 h-10 border border-brand-cream/20 rounded-full flex items-center justify-center hover:bg-brand-cream hover:text-brand-brown transition-all"><Instagram size={18} /></a>
            <a href="#" className="w-10 h-10 border border-brand-cream/20 rounded-full flex items-center justify-center hover:bg-brand-cream hover:text-brand-brown transition-all"><Facebook size={18} /></a>
            <a href="#" className="w-10 h-10 border border-brand-cream/20 rounded-full flex items-center justify-center hover:bg-brand-cream hover:text-brand-brown transition-all"><Twitter size={18} /></a>
          </div>
        </div>

        <div className="space-y-8">
          <span className="font-sans text-[11px] font-bold tracking-widest uppercase text-brand-amber">Explore</span>
          <ul className="space-y-4 font-sans text-xs uppercase tracking-widest">
            <li><a href="#" className="hover:text-brand-amber transition-colors">Collections</a></li>
            <li><a href="#" className="hover:text-brand-amber transition-colors">Bespoke</a></li>
            <li><a href="#" className="hover:text-brand-amber transition-colors">Our Heritage</a></li>
            <li><a href="#" className="hover:text-brand-amber transition-colors">The Lab</a></li>
          </ul>
        </div>

        <div className="space-y-8">
          <span className="font-sans text-[11px] font-bold tracking-widest uppercase text-brand-amber">Support</span>
          <ul className="space-y-4 font-sans text-xs uppercase tracking-widest">
            <li><a href="#" className="hover:text-brand-amber transition-colors">Contact Us</a></li>
            <li><a href="#" className="hover:text-brand-amber transition-colors">Store Locator</a></li>
            <li><a href="#" className="hover:text-brand-amber transition-colors">Shipping</a></li>
            <li><a href="#" className="hover:text-brand-amber transition-colors">Returns</a></li>
          </ul>
        </div>

        <div className="space-y-8">
          <span className="font-sans text-[11px] font-bold tracking-widest uppercase text-brand-amber">Newsletter</span>
          <p className="font-sans text-sm text-brand-cream/60">Subscribe to receive exclusive fragrance previews.</p>
          <form className="relative group">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="w-full bg-transparent border-b border-brand-cream/30 py-4 font-sans text-xs outline-none focus:border-brand-amber transition-colors"
            />
            <button className="absolute right-0 top-1/2 -translate-y-1/2 p-2 hover:text-brand-amber transition-colors">
              <ArrowRight size={20} />
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-12 border-t border-brand-cream/10 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-widest text-brand-cream/40">
        <p>© 2024 Vanilla Addiction. A Gulf Orchid Experience.</p>
        <div className="flex space-x-8 mt-4 md:mt-0">
          <a href="#" className="hover:text-brand-cream transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-brand-cream transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen selection:bg-brand-amber selection:text-brand-cream overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Storytelling />
        <ProductShop />
        <OlfactoryPyramid />
      </main>
      <Footer />
    </div>
  );
}
