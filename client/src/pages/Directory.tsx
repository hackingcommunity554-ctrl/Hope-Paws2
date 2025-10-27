import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { MapPin, Phone, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import type { VeterinaryClinic } from "@shared/schema";
import directoryHero from "@assets/generated_images/Welcoming_veterinary_clinic_entrance_f64f33c9.png";

export default function Directory() {
  const [searchQuery, setSearchQuery] = useState("");
  const [cityFilter, setCityFilter] = useState("");

  const { data: clinics = [], isLoading } = useQuery<VeterinaryClinic[]>({
    queryKey: ["/api/veterinary-clinics"],
  });

  const filteredClinics = clinics.filter((clinic) => {
    const matchesSearch =
      clinic.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      clinic.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
      clinic.services.some((service) =>
        service.toLowerCase().includes(searchQuery.toLowerCase())
      );
    const matchesCity = !cityFilter || clinic.city === cityFilter;
    return matchesSearch && matchesCity;
  });

  const cities = Array.from(new Set(clinics.map((c) => c.city))).sort();

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <section className="relative h-[40vh] sm:h-[50vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${directoryHero})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-display font-bold text-4xl sm:text-5xl text-white mb-4" data-testid="text-directory-title">
            Veterinary Directory
          </h1>
          <p className="text-lg text-white/90 mb-8" data-testid="text-directory-subtitle">
            Find trusted veterinary clinics and animal care services near you
          </p>
          
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by clinic name, location, or services..."
                className="pl-12 h-12 text-base bg-background/95 backdrop-blur"
                data-testid="input-search"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-background flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 mb-8">
            <Button
              variant={!cityFilter ? "default" : "outline"}
              size="sm"
              onClick={() => setCityFilter("")}
              data-testid="button-filter-all"
            >
              All Cities
            </Button>
            {cities.map((city) => (
              <Button
                key={city}
                variant={cityFilter === city ? "default" : "outline"}
                size="sm"
                onClick={() => setCityFilter(city)}
                data-testid={`button-filter-${city.toLowerCase()}`}
              >
                {city}
              </Button>
            ))}
          </div>

          {isLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <Card key={i} className="animate-pulse">
                  <CardHeader>
                    <div className="h-6 bg-muted rounded w-3/4 mb-2" />
                    <div className="h-4 bg-muted rounded w-1/2" />
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="h-4 bg-muted rounded" />
                      <div className="h-4 bg-muted rounded w-2/3" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : filteredClinics.length === 0 ? (
            <Card className="text-center py-12">
              <CardContent>
                <p className="text-muted-foreground" data-testid="text-no-results">
                  No veterinary clinics found matching your search.
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredClinics.map((clinic) => (
                <Card key={clinic.id} className="hover-elevate" data-testid={`card-clinic-${clinic.id}`}>
                  {clinic.imageUrl && (
                    <div className="h-48 overflow-hidden rounded-t-md bg-muted">
                      <img
                        src={clinic.imageUrl}
                        alt={clinic.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <CardHeader>
                    <CardTitle className="font-display text-xl" data-testid={`text-clinic-name-${clinic.id}`}>
                      {clinic.name}
                    </CardTitle>
                    <div className="flex items-start gap-2 text-sm text-muted-foreground">
                      <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                      <span data-testid={`text-clinic-address-${clinic.id}`}>{clinic.address}</span>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                      {clinic.services.slice(0, 3).map((service, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs" data-testid={`badge-service-${clinic.id}-${idx}`}>
                          {service}
                        </Badge>
                      ))}
                      {clinic.services.length > 3 && (
                        <Badge variant="secondary" className="text-xs" data-testid={`badge-more-${clinic.id}`}>
                          +{clinic.services.length - 3} more
                        </Badge>
                      )}
                    </div>
                    
                    <div className="flex items-center gap-2 text-sm">
                      <Phone className="w-4 h-4 text-muted-foreground" />
                      <a
                        href={`tel:${clinic.phone}`}
                        className="text-primary hover:underline"
                        data-testid={`link-phone-${clinic.id}`}
                      >
                        {clinic.phone}
                      </a>
                    </div>
                    
                    <Button className="w-full" variant="outline" data-testid={`button-directions-${clinic.id}`}>
                      <MapPin className="w-4 h-4 mr-2" />
                      Get Directions
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
