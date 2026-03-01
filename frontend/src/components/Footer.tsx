import { SiFacebook, SiInstagram, SiX, SiYoutube } from 'react-icons/si';
import { Heart } from 'lucide-react';

export function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-accent/5 border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img 
                src="/assets/generated/ghaffar-manzil-logo-transparent.dim_200x200.png" 
                alt="Ghaffar Manzil Gaming Station" 
                className="h-10 w-10 object-contain"
              />
              <span className="text-xl font-bold text-primary font-orbitron">
                Ghaffar Manzil
              </span>
            </div>
            <p className="text-muted-foreground font-rajdhani">
              Your ultimate destination for premium PlayStation gaming experiences. 
              High-end consoles, arcade machines, and unmatched comfort.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4 font-orbitron text-foreground">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => scrollToSection('home')}
                  className="text-muted-foreground hover:text-primary transition-colors font-rajdhani"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('pricing')}
                  className="text-muted-foreground hover:text-primary transition-colors font-rajdhani"
                >
                  Pricing
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('location')}
                  className="text-muted-foreground hover:text-primary transition-colors font-rajdhani"
                >
                  Location
                </button>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-lg font-bold mb-4 font-orbitron text-foreground">Follow Us</h3>
            <div className="flex gap-4">
              <a
                href="#"
                className="p-2 bg-primary/10 hover:bg-primary/20 rounded-lg transition-colors"
                aria-label="Facebook"
              >
                <SiFacebook className="w-5 h-5 text-primary" />
              </a>
              <a
                href="#"
                className="p-2 bg-primary/10 hover:bg-primary/20 rounded-lg transition-colors"
                aria-label="Instagram"
              >
                <SiInstagram className="w-5 h-5 text-primary" />
              </a>
              <a
                href="#"
                className="p-2 bg-primary/10 hover:bg-primary/20 rounded-lg transition-colors"
                aria-label="X (Twitter)"
              >
                <SiX className="w-5 h-5 text-primary" />
              </a>
              <a
                href="#"
                className="p-2 bg-primary/10 hover:bg-primary/20 rounded-lg transition-colors"
                aria-label="YouTube"
              >
                <SiYoutube className="w-5 h-5 text-primary" />
              </a>
            </div>
          </div>
        </div>

        {/* Menu Section */}
        <div className="pt-8 border-t border-border mb-8">
          <h3 className="text-lg font-bold mb-3 font-orbitron text-foreground text-center">Menu</h3>
          <p className="text-muted-foreground font-rajdhani text-center">
            We also have services like burger, chips, cold drink, momos and many more.
          </p>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border text-center">
          <p className="text-muted-foreground font-rajdhani flex items-center justify-center gap-2 flex-wrap">
            © 2025. Built with 
            <Heart className="w-4 h-4 text-primary fill-primary" /> 
            using 
            <a 
              href="https://caffeine.ai" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-primary hover:underline font-semibold"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
