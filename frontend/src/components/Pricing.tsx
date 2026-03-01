import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const pricingPlans = [
  {
    name: 'PlayStation 3',
    price: '₹60',
    duration: 'per hour',
    popular: false
  },
  {
    name: 'PlayStation 4',
    price: '₹80',
    duration: 'per hour',
    popular: true
  },
  {
    name: 'PlayStation 5',
    price: '₹120',
    duration: 'per hour',
    popular: false
  },
  {
    name: 'Arcade Machine',
    price: '₹5',
    duration: 'per coin',
    popular: false
  }
];

export function Pricing() {
  const scrollToLocation = () => {
    const element = document.getElementById('location');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="pricing" className="py-20 bg-gradient-to-b from-background to-accent/5">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 font-orbitron text-foreground">
            Pricing Plans
          </h2>
          <p className="text-xl text-muted-foreground font-rajdhani">
            Choose your PlayStation gaming experience
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {pricingPlans.map((plan) => (
            <Card 
              key={plan.name}
              className={`relative overflow-hidden transition-all hover:scale-105 ${
                plan.popular 
                  ? 'border-primary shadow-lg shadow-primary/20' 
                  : 'border-border'
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 right-0 bg-primary text-primary-foreground px-4 py-1 text-sm font-bold font-rajdhani">
                  POPULAR
                </div>
              )}
              
              <CardHeader className="text-center pb-8 pt-8">
                <CardTitle className="text-2xl font-orbitron mb-2">{plan.name}</CardTitle>
                <div className="mt-4">
                  <span className="text-5xl font-bold text-primary font-orbitron">{plan.price}</span>
                  <span className="text-muted-foreground font-rajdhani text-lg ml-2">{plan.duration}</span>
                </div>
              </CardHeader>

              <CardContent className="flex items-center justify-center py-8">
                <p className="text-center text-muted-foreground font-rajdhani text-lg">
                  Enjoy premium {plan.name === 'Arcade Machine' ? 'arcade' : 'PlayStation'} gaming
                </p>
              </CardContent>

              <CardFooter className="pt-6">
                <Button 
                  onClick={scrollToLocation}
                  className={`w-full font-rajdhani font-bold ${
                    plan.popular
                      ? 'bg-primary hover:bg-primary/90 text-primary-foreground'
                      : 'bg-secondary hover:bg-secondary/90 text-secondary-foreground'
                  }`}
                >
                  Book Now
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        {/* PlayStation Setup Image */}
        <div className="mt-16 max-w-4xl mx-auto">
          <div className="relative rounded-lg overflow-hidden shadow-2xl">
            <img 
              src="/assets/generated/playstation-setup-card.dim_400x300.jpg" 
              alt="PlayStation Gaming Setup" 
              className="w-full h-auto object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
