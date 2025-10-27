import { Link } from "wouter";
import { AlertCircle, Heart, MapPin, DollarSign, Users, PawPrint, Building2, Ambulance } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import heroImage from "@assets/generated_images/Rescued_dog_with_caretaker_7d7812fa.png";

export default function Home() {
  const stats = [
    { icon: PawPrint, label: "Animals Rescued", value: "500+", color: "text-primary" },
    { icon: Users, label: "Active Volunteers", value: "150+", color: "text-accent-foreground" },
    { icon: Building2, label: "Partner Clinics", value: "45+", color: "text-primary" },
    { icon: Heart, label: "Donations Received", value: "₹10L+", color: "text-accent-foreground" },
  ];

  const services = [
    {
      icon: AlertCircle,
      title: "Emergency Reporting",
      description: "Report injured or distressed animals in your area. Our team responds quickly to provide immediate care and rescue.",
      link: "/emergency",
      buttonText: "Report Now",
    },
    {
      icon: MapPin,
      title: "Veterinary Directory",
      description: "Find trusted veterinary clinics near you. Browse services, locations, and contact information for immediate assistance.",
      link: "/directory",
      buttonText: "Find Clinics",
    },
    {
      icon: DollarSign,
      title: "Transparent Donations",
      description: "Support our mission with complete transparency. Every donation is tracked and reported to ensure your contribution makes a real impact.",
      link: "/donate",
      buttonText: "Donate Now",
    },
  ];

  const howItWorks = [
    {
      step: "1",
      title: "Report",
      description: "Spot an animal in need? Submit an emergency report with location details through our quick form.",
      icon: AlertCircle,
    },
    {
      step: "2",
      title: "Respond",
      description: "Our team receives your report immediately and dispatches the nearest rescue team or veterinary partner.",
      icon: Ambulance,
    },
    {
      step: "3",
      title: "Rescue",
      description: "Trained professionals provide medical care, rehabilitation, and find loving homes for rescued animals.",
      icon: Heart,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-white mb-6" data-testid="text-hero-title">
            Saving Lives, One Paw at a Time
          </h1>
          <p className="text-lg sm:text-xl text-white/90 mb-8 max-w-2xl mx-auto" data-testid="text-hero-subtitle">
            Join our mission to ensure animal welfare and road safety through real-time emergency reporting, community action, and transparent donations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/emergency">
              <Button size="lg" className="backdrop-blur-md bg-primary border border-primary-border" data-testid="button-hero-emergency">
                <AlertCircle className="w-5 h-5 mr-2" />
                Report Emergency
              </Button>
            </Link>
            <Link href="/about">
              <Button size="lg" variant="outline" className="backdrop-blur-md bg-background/20 text-white border-white/30 hover:bg-background/30" data-testid="button-hero-learn">
                Learn More
              </Button>
            </Link>
          </div>
          
          <div className="mt-12 inline-flex items-center gap-2 px-4 py-2 bg-primary/90 backdrop-blur-md rounded-full" data-testid="badge-trust">
            <PawPrint className="w-5 h-5 text-primary-foreground" />
            <span className="text-sm font-medium text-primary-foreground">500+ Animals Rescued & Counting</span>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {stats.map((stat, index) => (
              <Card key={index} className="text-center hover-elevate" data-testid={`card-stat-${index}`}>
                <CardContent className="pt-8 pb-8">
                  <stat.icon className={`w-10 h-10 mx-auto mb-4 ${stat.color}`} />
                  <div className="font-accent font-bold text-3xl sm:text-4xl mb-2" data-testid={`text-stat-value-${index}`}>
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground" data-testid={`text-stat-label-${index}`}>
                    {stat.label}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display font-semibold text-3xl sm:text-4xl mb-4" data-testid="text-how-title">
              How It Works
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-how-subtitle">
              Our simple three-step process ensures rapid response to animal emergencies
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {howItWorks.map((step, index) => (
              <div key={index} className="text-center" data-testid={`step-${index}`}>
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary text-primary-foreground font-display font-bold text-2xl mb-6">
                  {step.step}
                </div>
                <step.icon className="w-12 h-12 mx-auto mb-4 text-primary" />
                <h3 className="font-display font-semibold text-xl mb-3" data-testid={`text-step-title-${index}`}>
                  {step.title}
                </h3>
                <p className="text-muted-foreground" data-testid={`text-step-desc-${index}`}>
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display font-semibold text-3xl sm:text-4xl mb-4" data-testid="text-services-title">
              Our Services
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-services-subtitle">
              Comprehensive support for animal welfare in your community
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="hover-elevate" data-testid={`card-service-${index}`}>
                <CardHeader>
                  <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center mb-4">
                    <service.icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="font-display" data-testid={`text-service-title-${index}`}>
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-6" data-testid={`text-service-desc-${index}`}>
                    {service.description}
                  </p>
                  <Link href={service.link}>
                    <Button className="w-full" data-testid={`button-service-${index}`}>
                      {service.buttonText}
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Heart className="w-16 h-16 mx-auto mb-6" />
          <h2 className="font-display font-semibold text-3xl sm:text-4xl mb-6" data-testid="text-cta-title">
            Make a Difference Today
          </h2>
          <p className="text-lg mb-8 text-primary-foreground/90" data-testid="text-cta-subtitle">
            Your support helps us rescue, rehabilitate, and rehome animals in need. Join our community of compassionate volunteers and donors.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/donate">
              <Button size="lg" variant="secondary" data-testid="button-cta-donate">
                <Heart className="w-5 h-5 mr-2" />
                Donate Now
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10" data-testid="button-cta-volunteer">
                Become a Volunteer
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
