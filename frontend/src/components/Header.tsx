import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-primary/20">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <img 
              src="/assets/generated/ghaffar-manzil-logo-transparent.dim_200x200.png" 
              alt="Ghaffar Manzil Gaming Station" 
              className="h-12 w-12 object-contain"
            />
            <span className="text-xl font-bold text-primary font-orbitron">
              Ghaffar Manzil
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection('home')}
              className="text-foreground hover:text-primary transition-colors font-rajdhani font-semibold"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection('pricing')}
              className="text-foreground hover:text-primary transition-colors font-rajdhani font-semibold"
            >
              Pricing
            </button>
            <button
              onClick={() => scrollToSection('location')}
              className="text-foreground hover:text-primary transition-colors font-rajdhani font-semibold"
            >
              Location
            </button>
            <Button 
              onClick={() => scrollToSection('location')}
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-rajdhani font-bold"
            >
              Contact Us
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-foreground hover:text-primary transition-colors"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-primary/20 pt-4">
            <div className="flex flex-col gap-4">
              <button
                onClick={() => scrollToSection('home')}
                className="text-foreground hover:text-primary transition-colors font-rajdhani font-semibold text-left"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection('pricing')}
                className="text-foreground hover:text-primary transition-colors font-rajdhani font-semibold text-left"
              >
                Pricing
              </button>
              <button
                onClick={() => scrollToSection('location')}
                className="text-foreground hover:text-primary transition-colors font-rajdhani font-semibold text-left"
              >
                Location
              </button>
              <Button 
                onClick={() => scrollToSection('location')}
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-rajdhani font-bold w-full"
              >
                Contact Us
              </Button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
