import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { MapPin, Phone, Search, Map, List, Languages } from "lucide-react";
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
  const [viewMode, setViewMode] = useState<"list" | "map">("list");
  const [language, setLanguage] = useState<"en" | "hi">("en");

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

  const mapCenter = useMemo(() => {
    if (filteredClinics.length === 0) return { lat: 26.9124, lng: 75.7873 };
    
    const validClinics = filteredClinics.filter(c => c.latitude && c.longitude);
    if (validClinics.length === 0) return { lat: 26.9124, lng: 75.7873 };
    
    const avgLat = validClinics.reduce((sum, c) => sum + parseFloat(c.latitude!), 0) / validClinics.length;
    const avgLng = validClinics.reduce((sum, c) => sum + parseFloat(c.longitude!), 0) / validClinics.length;
    
    return { lat: avgLat, lng: avgLng };
  }, [filteredClinics]);

  const getClinicName = (clinic: VeterinaryClinic) => 
    language === "hi" && clinic.nameHindi ? clinic.nameHindi : clinic.name;
  
  const getClinicAddress = (clinic: VeterinaryClinic) => 
    language === "hi" && clinic.addressHindi ? clinic.addressHindi : clinic.address;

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
            {language === "hi" ? "पशु चिकित्सा निर्देशिका" : "Veterinary Directory"}
          </h1>
          <p className="text-lg text-white/90 mb-8" data-testid="text-directory-subtitle">
            {language === "hi" 
              ? "अपने नज़दीक विश्वसनीय पशु चिकित्सा क्लीनिक और पशु देखभाल सेवाएं खोजें"
              : "Find trusted veterinary clinics and animal care services near you"}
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
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <div className="flex flex-wrap gap-2">
              <Button
                variant={!cityFilter ? "default" : "outline"}
                size="sm"
                onClick={() => setCityFilter("")}
                data-testid="button-filter-all"
              >
                {language === "hi" ? "सभी शहर" : "All Cities"}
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

            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setLanguage(language === "en" ? "hi" : "en")}
                data-testid="button-toggle-language"
              >
                <Languages className="w-4 h-4 mr-2" />
                {language === "en" ? "हिंदी" : "English"}
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("list")}
                data-testid="button-view-list"
              >
                <List className="w-4 h-4 mr-2" />
                {language === "hi" ? "सूची" : "List"}
              </Button>
              <Button
                variant={viewMode === "map" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("map")}
                data-testid="button-view-map"
              >
                <Map className="w-4 h-4 mr-2" />
                {language === "hi" ? "मानचित्र" : "Map"}
              </Button>
            </div>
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
                  {language === "hi" 
                    ? "आपकी खोज से मेल खाने वाली कोई पशु चिकित्सा क्लीनिक नहीं मिली।"
                    : "No veterinary clinics found matching your search."}
                </p>
              </CardContent>
            </Card>
          ) : viewMode === "list" ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredClinics.map((clinic) => (
                <Card key={clinic.id} className="hover-elevate" data-testid={`card-clinic-${clinic.id}`}>
                  {clinic.imageUrl && (
                    <div className="h-48 overflow-hidden rounded-t-md bg-muted">
                      <img
                        src={clinic.imageUrl}
                        alt={getClinicName(clinic)}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <CardHeader>
                    <CardTitle className="font-display text-xl" data-testid={`text-clinic-name-${clinic.id}`}>
                      {getClinicName(clinic)}
                    </CardTitle>
                    <div className="flex items-start gap-2 text-sm text-muted-foreground">
                      <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                      <span data-testid={`text-clinic-address-${clinic.id}`}>{getClinicAddress(clinic)}</span>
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
                          +{clinic.services.length - 3} {language === "hi" ? "और" : "more"}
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
                    
                    {clinic.latitude && clinic.longitude && (
                      <Button 
                        className="w-full" 
                        variant="outline" 
                        asChild
                        data-testid={`button-directions-${clinic.id}`}
                      >
                        <a 
                          href={`https://www.google.com/maps/dir/?api=1&destination=${clinic.latitude},${clinic.longitude}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <MapPin className="w-4 h-4 mr-2" />
                          {language === "hi" ? "दिशा-निर्देश प्राप्त करें" : "Get Directions"}
                        </a>
                      </Button>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="space-y-6">
              <Card>
                <CardContent className="p-0">
                  <iframe
                    src={`https://www.google.com/maps?q=${mapCenter.lat},${mapCenter.lng}&z=12&output=embed`}
                    width="100%"
                    height="500"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="rounded-lg"
                    data-testid="map-view"
                  />
                </CardContent>
              </Card>
              
              <div className="grid gap-4">
                {filteredClinics.map((clinic) => (
                  <Card key={clinic.id} className="hover-elevate" data-testid={`card-clinic-map-${clinic.id}`}>
                    <CardContent className="p-6">
                      <div className="flex flex-col sm:flex-row gap-4">
                        <div className="flex-1">
                          <h3 className="font-display text-lg font-semibold mb-2" data-testid={`text-clinic-name-map-${clinic.id}`}>
                            {getClinicName(clinic)}
                          </h3>
                          <div className="flex items-start gap-2 text-sm text-muted-foreground mb-3">
                            <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                            <span data-testid={`text-clinic-address-map-${clinic.id}`}>{getClinicAddress(clinic)}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm mb-3">
                            <Phone className="w-4 h-4 text-muted-foreground" />
                            <a
                              href={`tel:${clinic.phone}`}
                              className="text-primary hover:underline"
                              data-testid={`link-phone-map-${clinic.id}`}
                            >
                              {clinic.phone}
                            </a>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {clinic.services.slice(0, 4).map((service, idx) => (
                              <Badge key={idx} variant="secondary" className="text-xs">
                                {service}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        {clinic.latitude && clinic.longitude && (
                          <Button 
                            variant="outline"
                            asChild
                            data-testid={`button-directions-map-${clinic.id}`}
                          >
                            <a 
                              href={`https://www.google.com/maps/dir/?api=1&destination=${clinic.latitude},${clinic.longitude}`}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <MapPin className="w-4 h-4 mr-2" />
                              {language === "hi" ? "दिशा-निर्देश" : "Directions"}
                            </a>
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
