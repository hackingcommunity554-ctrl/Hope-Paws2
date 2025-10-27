import { Heart, Target, Users, Award } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import aboutHero from "@assets/generated_images/Animal_welfare_team_group_photo_f8203974.png";

export default function About() {
  const stats = [
    { icon: Heart, value: "500+", label: "Animals Rescued", color: "text-primary" },
    { icon: Users, value: "150+", label: "Volunteers", color: "text-accent-foreground" },
    { icon: Award, value: "5+", label: "Years Active", color: "text-primary" },
    { icon: Target, value: "45+", label: "Partner Clinics", color: "text-accent-foreground" },
  ];

  const team = [
    { name: "Kartik Sharma", role: "Builder & Owner", initials: "KS" },
    { name: "Shobha Bhati", role: "Founder & Owner", initials: "SB" },
    { name: "Prince Kumar Ray", role: "Management & Owner", initials: "PR" },
    { name: "Sreshtha Chaudhuri", role: "Forensic & Owner", initials: "SC" },
    { name: "Sunil Kumar", role: "BCom", initials: "SK" },
  ];

  const timeline = [
    { year: "2020", event: "Hope Paws Founded", description: "Started with a mission to help stray animals" },
    { year: "2021", event: "First Rescue Center", description: "Opened our first animal rescue and rehabilitation center" },
    { year: "2022", event: "100 Animals Rescued", description: "Reached milestone of 100 successful rescues" },
    { year: "2023", event: "Partnership Network", description: "Partnered with 45+ veterinary clinics" },
    { year: "2024", event: "Digital Platform Launch", description: "Launched online emergency reporting system" },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <section className="relative h-[50vh] sm:h-[60vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${aboutHero})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-display font-bold text-4xl sm:text-5xl text-white mb-4" data-testid="text-about-title">
            Our Mission
          </h1>
          <p className="text-lg sm:text-xl text-white/90 max-w-3xl mx-auto" data-testid="text-about-subtitle">
            We're dedicated to ensuring the safety and welfare of stray animals through community-driven rescue efforts, medical care, and rehabilitation.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {stats.map((stat, index) => (
              <Card key={index} className="text-center hover-elevate" data-testid={`card-about-stat-${index}`}>
                <CardContent className="pt-8 pb-8">
                  <stat.icon className={`w-10 h-10 mx-auto mb-4 ${stat.color}`} />
                  <div className="font-accent font-bold text-3xl sm:text-4xl mb-2" data-testid={`text-about-stat-value-${index}`}>
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground" data-testid={`text-about-stat-label-${index}`}>
                    {stat.label}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-card">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display font-semibold text-3xl sm:text-4xl mb-4" data-testid="text-story-title">
              Our Story
            </h2>
          </div>
          
          <div className="prose prose-lg mx-auto text-muted-foreground">
            <p className="text-base mb-4" data-testid="text-story-p1">
              Hope Paws was born from a simple observation: too many animals were suffering on our streets without access to basic care. Founded in 2020 by a group of passionate animal lovers, we set out to create a systematic approach to animal welfare.
            </p>
            <p className="text-base mb-4" data-testid="text-story-p2">
              What started as a small team responding to emergency calls has grown into a comprehensive platform connecting volunteers, veterinarians, and donors. We've built a network of 45+ partner clinics, trained over 150 volunteers, and successfully rescued and rehabilitated more than 500 animals.
            </p>
            <p className="text-base" data-testid="text-story-p3">
              Our approach combines technology with compassion. Through our emergency reporting system, anyone can alert us to animals in distress. Our transparent donation platform ensures every rupee is accounted for and goes directly to animal care. Together, we're building a community that believes every life matters.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-background">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display font-semibold text-3xl sm:text-4xl mb-4" data-testid="text-team-title">
              Meet Our Team
            </h2>
            <p className="text-lg text-muted-foreground" data-testid="text-team-subtitle">
              Dedicated professionals working to make a difference
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="text-center hover-elevate" data-testid={`card-team-${index}`}>
                <CardContent className="pt-8 pb-8">
                  <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-primary flex items-center justify-center">
                    <span className="text-3xl font-display font-bold text-primary-foreground">
                      {member.initials}
                    </span>
                  </div>
                  <h3 className="font-display font-semibold text-xl mb-1" data-testid={`text-team-name-${index}`}>
                    {member.name}
                  </h3>
                  <p className="text-sm text-muted-foreground" data-testid={`text-team-role-${index}`}>
                    {member.role}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-card">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display font-semibold text-3xl sm:text-4xl mb-4" data-testid="text-timeline-title">
              Our Journey
            </h2>
          </div>
          
          <div className="space-y-8">
            {timeline.map((item, index) => (
              <div key={index} className="flex gap-6" data-testid={`timeline-${index}`}>
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground font-display font-bold text-xl flex items-center justify-center">
                    {item.year}
                  </div>
                </div>
                <div className="flex-1 pt-2">
                  <h3 className="font-display font-semibold text-lg mb-1" data-testid={`text-timeline-event-${index}`}>
                    {item.event}
                  </h3>
                  <p className="text-muted-foreground" data-testid={`text-timeline-desc-${index}`}>
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
