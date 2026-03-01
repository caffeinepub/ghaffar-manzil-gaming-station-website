import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MapPin, Phone, Clock } from 'lucide-react';

export function Location() {
  return (
    <section id="location" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 font-orbitron text-foreground">
            Visit Us
          </h2>
          <p className="text-xl text-muted-foreground font-rajdhani">
            Find us and start your gaming adventure
          </p>
        </div>

        {/* Location Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {/* Address */}
          <Card className="border-border hover:border-primary/50 transition-colors">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-lg font-orbitron">Address</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground font-rajdhani">
                Gaffar Manzil Street No.1<br />
                near Shahbaan General Store<br />
                PINCODE 110025
              </p>
            </CardContent>
          </Card>

          {/* Phone */}
          <Card className="border-border hover:border-primary/50 transition-colors">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-lg font-orbitron">Phone</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground font-rajdhani">
                7838028734
              </p>
              <p className="text-sm text-muted-foreground/70 mt-2 font-rajdhani">
                Call for bookings
              </p>
            </CardContent>
          </Card>

          {/* Hours */}
          <Card className="border-border hover:border-primary/50 transition-colors">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-lg font-orbitron">Hours</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground font-rajdhani">
                Everyday<br />
                11:00 AM – 12:00 AM
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Map Placeholder */}
        <div className="mt-12 max-w-4xl mx-auto">
          <Card className="overflow-hidden border-border">
            <div className="aspect-video bg-gradient-to-br from-accent/20 to-primary/20 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-16 h-16 text-primary mx-auto mb-4" />
                <p className="text-xl font-orbitron text-foreground">Map Location</p>
                <p className="text-muted-foreground font-rajdhani mt-2">
                  Visit us at Ghaffar Manzil Gaming Station
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
