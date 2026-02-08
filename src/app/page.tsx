'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import { Mail, Phone, Instagram, MapPin } from 'lucide-react';

export default function HomePage() {
  // Scroll reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#1a1a1a]">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#1a1a1a]/90 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <a href="#" className="font-serif text-2xl tracking-wide">
            <span className="gradient-gold">Toone</span>
          </a>
          <div className="hidden md:flex items-center gap-10 text-sm tracking-widest uppercase">
            <a href="#collection" className="text-white/60 hover:text-[#c9a962] transition-colors">Collection</a>
            <a href="#about" className="text-white/60 hover:text-[#c9a962] transition-colors">About</a>
            <a href="#order" className="text-white/60 hover:text-[#c9a962] transition-colors">Order</a>
          </div>
          <a href="#order" className="btn-gold hidden md:inline-block">
            Order Now
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=1920&q=80"
            alt="Luxury macarons"
            fill
            className="object-cover opacity-40"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a] via-transparent to-[#1a1a1a]" />
        </div>

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <p className="text-[#c9a962] tracking-[0.3em] uppercase text-sm mb-6 animate-fade-up opacity-0">
            Artisan French Macarons
          </p>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl mb-6 leading-[1.1] animate-fade-up opacity-0 delay-100">
            A Taste of<br />
            <span className="italic gradient-gold">Perfection</span>
          </h1>
          <p className="text-white/60 text-lg md:text-xl max-w-xl mx-auto mb-10 leading-relaxed animate-fade-up opacity-0 delay-200">
            Handcrafted with passion by Elizabeth Toone. Each macaron is a masterpiece of flavor, texture, and elegance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up opacity-0 delay-300">
            <a href="#order" className="btn-gold-filled">
              Place an Order
            </a>
            <a href="#collection" className="btn-gold">
              View Collection
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
          <div className="w-px h-16 bg-gradient-to-b from-[#c9a962] to-transparent" />
        </div>
      </section>

      {/* Featured Image Strip */}
      <section className="py-20 overflow-hidden">
        <div className="flex gap-6 justify-center px-6">
          {[
            'https://images.unsplash.com/photo-1558326567-98ae2405596b?w=600&q=80',
            'https://images.unsplash.com/photo-1612203985729-70726954388c?w=600&q=80',
            'https://images.unsplash.com/photo-1571115177098-24ec42ed204d?w=600&q=80',
          ].map((src, i) => (
            <div key={i} className="relative w-80 h-96 rounded-sm overflow-hidden reveal" style={{ transitionDelay: `${i * 0.15}s` }}>
              <Image
                src={src}
                alt="Macaron"
                fill
                className="object-cover image-hover"
              />
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="reveal">
              <p className="text-[#c9a962] tracking-[0.3em] uppercase text-sm mb-4">The Artisan</p>
              <h2 className="font-serif text-4xl md:text-5xl mb-6 leading-tight">
                Crafted with<br />
                <span className="italic text-[#c9a962]">Love & Precision</span>
              </h2>
              <div className="divider !mx-0" />
              <p className="text-white/60 leading-relaxed mb-6">
                Elizabeth Toone brings years of passion and expertise to every batch of macarons she creates. Using only the finest ingredients — French almond flour, pure Madagascar vanilla, and Belgian chocolate — each macaron is a testament to the art of French pâtisserie.
              </p>
              <p className="text-white/60 leading-relaxed">
                Every shell is perfectly crisp with that signature ruffled foot, giving way to a soft, chewy interior. The ganache fillings are crafted fresh, balancing sweetness with sophisticated flavor profiles.
              </p>
            </div>
            <div className="relative reveal" style={{ transitionDelay: '0.2s' }}>
              <div className="aspect-[4/5] rounded-sm overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1623428454614-abaf00244e52?w=800&q=80"
                  alt="Artisan macarons"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 border border-[#c9a962]/30" />
              <div className="absolute -top-6 -right-6 w-32 h-32 border border-[#c9a962]/30" />
            </div>
          </div>
        </div>
      </section>

      {/* Collection Section */}
      <section id="collection" className="py-32 px-6 bg-[#151515]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20 reveal">
            <p className="text-[#c9a962] tracking-[0.3em] uppercase text-sm mb-4">Our Flavors</p>
            <h2 className="font-serif text-4xl md:text-5xl mb-4">
              The <span className="italic text-[#c9a962]">Collection</span>
            </h2>
            <div className="divider" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: 'Tahitian Vanilla', desc: 'Pure Madagascar bourbon vanilla bean', price: '$4.50' },
              { name: 'Belgian Dark Chocolate', desc: '72% cacao Callebaut ganache', price: '$4.50' },
              { name: 'Pistachio Rose', desc: 'Sicilian pistachio with Persian rosewater', price: '$5.00' },
              { name: 'Salted Caramel', desc: 'Fleur de sel & burnt butter caramel', price: '$4.50' },
              { name: 'Lavender Honey', desc: 'Provence lavender & wildflower honey', price: '$5.00' },
              { name: 'Champagne', desc: 'Moët & Chandon infused buttercream', price: '$6.00' },
            ].map((flavor, i) => (
              <div key={i} className="group p-8 border border-white/10 hover:border-[#c9a962]/50 transition-all duration-500 reveal" style={{ transitionDelay: `${i * 0.1}s` }}>
                <h3 className="font-serif text-2xl mb-2 group-hover:text-[#c9a962] transition-colors">{flavor.name}</h3>
                <p className="text-white/50 text-sm mb-4">{flavor.desc}</p>
                <p className="text-[#c9a962] font-medium">{flavor.price}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-16 reveal">
            <p className="text-white/40 text-sm mb-6">Custom flavors available upon request</p>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="reveal">
            <p className="text-[#c9a962] tracking-[0.3em] uppercase text-sm mb-4">Gift Boxes</p>
            <h2 className="font-serif text-4xl md:text-5xl mb-4">
              Curated <span className="italic text-[#c9a962]">Collections</span>
            </h2>
            <div className="divider" />
          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-16">
            {[
              { name: 'Petit', count: '6 Macarons', price: '$28', desc: 'Perfect for a personal indulgence' },
              { name: 'Classique', count: '12 Macarons', price: '$52', desc: 'Our most popular gift selection', featured: true },
              { name: 'Grand', count: '24 Macarons', price: '$98', desc: 'For celebrations & special occasions' },
            ].map((box, i) => (
              <div key={i} className={`p-10 reveal ${box.featured ? 'bg-[#c9a962]/10 border border-[#c9a962]/30' : 'border border-white/10'}`} style={{ transitionDelay: `${i * 0.15}s` }}>
                <h3 className="font-serif text-3xl mb-2">{box.name}</h3>
                <p className="text-[#c9a962] text-sm tracking-widest uppercase mb-4">{box.count}</p>
                <p className="font-serif text-5xl gradient-gold mb-4">{box.price}</p>
                <p className="text-white/50 text-sm">{box.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Order Section */}
      <section id="order" className="py-32 px-6 bg-[#151515]">
        <div className="max-w-2xl mx-auto text-center">
          <div className="reveal">
            <p className="text-[#c9a962] tracking-[0.3em] uppercase text-sm mb-4">Place Your Order</p>
            <h2 className="font-serif text-4xl md:text-5xl mb-4">
              Get in <span className="italic text-[#c9a962]">Touch</span>
            </h2>
            <div className="divider" />
            <p className="text-white/60 leading-relaxed mb-12">
              All orders are handmade fresh. Please allow 3-5 days for preparation. For large orders or events, contact us at least 2 weeks in advance.
            </p>
          </div>

          <div className="space-y-6 reveal" style={{ transitionDelay: '0.2s' }}>
            <a href="mailto:elizabeth@toonemacarons.com" className="flex items-center justify-center gap-3 text-white/70 hover:text-[#c9a962] transition-colors">
              <Mail className="w-5 h-5" />
              elizabeth@toonemacarons.com
            </a>
            <a href="tel:+18015551234" className="flex items-center justify-center gap-3 text-white/70 hover:text-[#c9a962] transition-colors">
              <Phone className="w-5 h-5" />
              (801) 555-1234
            </a>
            <a href="#" className="flex items-center justify-center gap-3 text-white/70 hover:text-[#c9a962] transition-colors">
              <Instagram className="w-5 h-5" />
              @toonemacarons
            </a>
          </div>

          <div className="mt-16 reveal" style={{ transitionDelay: '0.3s' }}>
            <a href="mailto:elizabeth@toonemacarons.com?subject=Macaron Order Inquiry" className="btn-gold-filled inline-block">
              Email to Order
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <a href="#" className="font-serif text-2xl tracking-wide">
            <span className="gradient-gold">Toone</span>
          </a>
          <p className="text-white/30 text-sm">
            © 2026 Toone Macarons. Handcrafted with love.
          </p>
          <div className="flex items-center gap-2 text-white/30 text-sm">
            <MapPin className="w-4 h-4" />
            Utah
          </div>
        </div>
      </footer>
    </div>
  );
}
