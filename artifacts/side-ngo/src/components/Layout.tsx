import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { Menu, X, ShoppingBag, Heart, HeartHandshake } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { CartDrawer } from './CartDrawer';

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { totalItems, setIsCartOpen } = useCart();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Our Team', path: '/team' },
    { name: 'Events', path: '/events' },
    { name: 'Handmade Products', path: '/products' },
  ];

  return (
    <div className="min-h-screen flex flex-col relative overflow-x-hidden">
      {/* Navbar */}
      <header 
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 border-b ${
          isScrolled ? 'bg-white/80 backdrop-blur-lg border-border shadow-sm py-3' : 'bg-transparent border-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white shadow-lg shadow-primary/30 group-hover:scale-105 transition-transform">
                <HeartHandshake className="w-7 h-7" />
              </div>
              <div>
                <h1 className="text-2xl font-display font-bold text-foreground leading-none tracking-tight">SIDE</h1>
                <p className="text-[0.65rem] uppercase tracking-widest text-muted-foreground font-semibold mt-1">Delhi NGO</p>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link 
                  key={link.path} 
                  href={link.path}
                  className={`text-sm font-medium transition-colors hover:text-primary ${
                    location === link.path ? 'text-primary' : 'text-foreground/80'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setIsCartOpen(true)}
                className="relative p-2 text-foreground hover:text-primary transition-colors"
                aria-label="Open cart"
              >
                <ShoppingBag className="w-6 h-6" />
                {totalItems > 0 && (
                  <span className="absolute top-0 right-0 w-5 h-5 bg-primary text-white text-xs font-bold rounded-full flex items-center justify-center transform translate-x-1/4 -translate-y-1/4 shadow-sm border-2 border-white">
                    {totalItems}
                  </span>
                )}
              </button>

              <Link 
                href="/join"
                className="hidden md:inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-secondary text-secondary-foreground font-semibold shadow-md shadow-secondary/20 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
              >
                Volunteer
              </Link>

              {/* Mobile Menu Toggle */}
              <button 
                className="lg:hidden p-2 text-foreground"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 top-[72px] z-30 bg-white border-t border-border lg:hidden flex flex-col py-6 px-6 overflow-y-auto">
          <nav className="flex flex-col gap-6 text-xl font-display font-medium">
            {navLinks.map((link) => (
              <Link 
                key={link.path} 
                href={link.path}
                className={location === link.path ? 'text-primary' : 'text-foreground'}
              >
                {link.name}
              </Link>
            ))}
            <Link 
              href="/join"
              className="mt-4 px-6 py-3 text-center rounded-xl bg-secondary text-secondary-foreground font-semibold"
            >
              Volunteer With Us
            </Link>
          </nav>
        </div>
      )}

      <CartDrawer />

      {/* Main Content */}
      <main className="flex-grow pt-[88px]">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-card border-t border-border mt-20 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            <div>
              <Link href="/" className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                  <HeartHandshake className="w-5 h-5" />
                </div>
                <h2 className="text-xl font-display font-bold">SIDE NGO</h2>
              </Link>
              <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
                Society for Integrated Development Through Empowerment. Working towards a brighter future for women and children since 1975.
              </p>
              <div className="mt-6 flex gap-4">
                {/* Social icons placeholder */}
                <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-foreground hover:bg-primary hover:text-white transition-colors cursor-pointer"><Heart className="w-4 h-4" /></div>
              </div>
            </div>
            
            <div>
              <h3 className="font-display font-bold text-lg mb-6">Quick Links</h3>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
                <li><Link href="/team" className="hover:text-primary transition-colors">Our Team</Link></li>
                <li><Link href="/events" className="hover:text-primary transition-colors">Latest Events</Link></li>
                <li><Link href="/products" className="hover:text-primary transition-colors">Handmade Products</Link></li>
                <li><Link href="/join" className="hover:text-primary transition-colors">Volunteer</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-display font-bold text-lg mb-6">Contact</h3>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li>New Delhi, India</li>
                <li>info@sidehomes.org</li>
                <li>+91 XXXXX XXXXX</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
            <p>© {new Date().getFullYear()} SIDE NGO. All rights reserved. Registration: S/489/District. South/2011</p>
            <p className="opacity-70">Website designed & managed by ScaleBridge Consulting</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
