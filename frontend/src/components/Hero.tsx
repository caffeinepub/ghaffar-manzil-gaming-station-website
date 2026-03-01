import { Button } from '@/components/ui/button';
import { Gamepad2, Zap } from 'lucide-react';

export function Hero() {
  const scrollToPricing = () => {
    const element = document.getElementById('pricing');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/assets/generated/playstation-station-hero.dim_1200x600.jpg" 
          alt="PlayStation Gaming Station" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/80 to-background"></div>
      </div>

      {/* Animated Background Elements */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 z-10 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Icon */}
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-xl"></div>
              <Gamepad2 className="relative w-16 h-16 text-primary" />
            </div>
          </div>

          {/* Title */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 font-orbitron">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-primary animate-gradient">
              Ghaffar Manzil
            </span>
            <br />
            <span className="text-foreground">Gaming Station</span>
          </h1>

          {/* Tagline */}
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 font-rajdhani font-medium">
            Experience PlayStation Gaming in Premium Comfort
          </p>

          {/* Features */}
          <div className="flex flex-wrap justify-center gap-6 mb-10">
            <div className="flex items-center gap-2 text-foreground">
              <Zap className="w-5 h-5 text-primary" />
              <span className="font-rajdhani font-semibold">PlayStation 3</span>
            </div>
            <div className="flex items-center gap-2 text-foreground">
              <Zap className="w-5 h-5 text-primary" />
              <span className="font-rajdhani font-semibold">PlayStation 4</span>
            </div>
            <div className="flex items-center gap-2 text-foreground">
              <Zap className="w-5 h-5 text-primary" />
              <span className="font-rajdhani font-semibold">PlayStation 5</span>
            </div>
          </div>

          {/* CTA Button */}
          <Button 
            onClick={scrollToPricing}
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-rajdhani font-bold text-lg px-8 py-6 shadow-lg shadow-primary/50 hover:shadow-xl hover:shadow-primary/60 transition-all"
          >
            View Pricing
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-primary rounded-full"></div>
        </div>
      </div>
    </section>
  );
}
