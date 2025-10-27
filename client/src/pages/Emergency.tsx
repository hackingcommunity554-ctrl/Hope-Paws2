import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { AlertCircle, MapPin, Phone, Mail, User, FileText, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { insertEmergencyReportSchema, type InsertEmergencyReport } from "@shared/schema";
import { apiRequest, queryClient } from "@/lib/queryClient";
import emergencyHero from "@assets/generated_images/Emergency_veterinary_care_scene_b9477342.png";

export default function Emergency() {
  const { toast } = useToast();
  const [step, setStep] = useState(1);

  const form = useForm<InsertEmergencyReport>({
    resolver: zodResolver(insertEmergencyReportSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      location: "",
      description: "",
      animalType: "",
      urgency: "medium",
    },
  });

  const mutation = useMutation({
    mutationFn: (data: InsertEmergencyReport) =>
      apiRequest("POST", "/api/emergency-reports", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/emergency-reports"] });
      toast({
        title: "Emergency Report Submitted",
        description: "Our team has been notified and will respond as soon as possible.",
      });
      form.reset();
      setStep(1);
    },
    onError: () => {
      toast({
        title: "Submission Failed",
        description: "Please try again or call our emergency hotline.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertEmergencyReport) => {
    mutation.mutate(data);
  };

  const nextStep = async () => {
    let fieldsToValidate: (keyof InsertEmergencyReport)[] = [];
    
    if (step === 1) {
      fieldsToValidate = ["location", "animalType", "urgency"];
    } else if (step === 2) {
      fieldsToValidate = ["description"];
    }

    const isValid = await form.trigger(fieldsToValidate);
    if (isValid) {
      setStep(step + 1);
    }
  };

  const urgencyLevels = [
    { value: "low", label: "Low - Animal needs attention", color: "text-blue-600" },
    { value: "medium", label: "Medium - Animal in distress", color: "text-yellow-600" },
    { value: "high", label: "High - Animal injured", color: "text-orange-600" },
    { value: "critical", label: "Critical - Life threatening", color: "text-red-600" },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <section className="relative h-[40vh] sm:h-[50vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${emergencyHero})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-display font-bold text-4xl sm:text-5xl text-white mb-4" data-testid="text-emergency-title">
            Report an Emergency
          </h1>
          <p className="text-lg text-white/90" data-testid="text-emergency-subtitle">
            Help us save lives by reporting animals in distress
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-background flex-1">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="font-display flex items-center gap-2" data-testid="text-form-title">
                    <AlertCircle className="w-6 h-6 text-primary" />
                    Emergency Report Form
                  </CardTitle>
                  <CardDescription data-testid="text-form-description">
                    Step {step} of 3 - {step === 1 ? "Location & Details" : step === 2 ? "Description" : "Your Contact Info"}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                      {step === 1 && (
                        <div className="space-y-4">
                          <FormField
                            control={form.control}
                            name="location"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Location *</FormLabel>
                                <FormControl>
                                  <div className="relative">
                                    <MapPin className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                                    <Input
                                      {...field}
                                      placeholder="Enter street address, landmark, or area"
                                      className="pl-10"
                                      data-testid="input-location"
                                    />
                                  </div>
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />

                          <FormField
                            control={form.control}
                            name="animalType"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Animal Type</FormLabel>
                                <FormControl>
                                  <Input
                                    {...field}
                                    placeholder="e.g., Dog, Cat, Cow, etc."
                                    data-testid="input-animal-type"
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />

                          <FormField
                            control={form.control}
                            name="urgency"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Urgency Level *</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                  <FormControl>
                                    <SelectTrigger data-testid="select-urgency">
                                      <SelectValue placeholder="Select urgency level" />
                                    </SelectTrigger>
                                  </FormControl>
                                  <SelectContent>
                                    {urgencyLevels.map((level) => (
                                      <SelectItem key={level.value} value={level.value} data-testid={`option-urgency-${level.value}`}>
                                        <span className={level.color}>{level.label}</span>
                                      </SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                                <FormMessage />
                              </FormItem>
                            )}
                          />

                          <Button type="button" onClick={nextStep} className="w-full" data-testid="button-next-step-1">
                            Next Step
                          </Button>
                        </div>
                      )}

                      {step === 2 && (
                        <div className="space-y-4">
                          <FormField
                            control={form.control}
                            name="description"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Description *</FormLabel>
                                <FormControl>
                                  <Textarea
                                    {...field}
                                    placeholder="Describe the situation, animal's condition, and any immediate dangers..."
                                    rows={8}
                                    data-testid="input-description"
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />

                          <div className="flex gap-4">
                            <Button type="button" variant="outline" onClick={() => setStep(1)} className="flex-1" data-testid="button-previous-step-2">
                              Previous
                            </Button>
                            <Button type="button" onClick={nextStep} className="flex-1" data-testid="button-next-step-2">
                              Next Step
                            </Button>
                          </div>
                        </div>
                      )}

                      {step === 3 && (
                        <div className="space-y-4">
                          <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Your Name *</FormLabel>
                                <FormControl>
                                  <div className="relative">
                                    <User className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                                    <Input
                                      {...field}
                                      placeholder="Full name"
                                      className="pl-10"
                                      data-testid="input-name"
                                    />
                                  </div>
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />

                          <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Email *</FormLabel>
                                <FormControl>
                                  <div className="relative">
                                    <Mail className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                                    <Input
                                      {...field}
                                      type="email"
                                      placeholder="your.email@example.com"
                                      className="pl-10"
                                      data-testid="input-email"
                                    />
                                  </div>
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />

                          <FormField
                            control={form.control}
                            name="phone"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Phone Number *</FormLabel>
                                <FormControl>
                                  <div className="relative">
                                    <Phone className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                                    <Input
                                      {...field}
                                      type="tel"
                                      placeholder="+91 XXXXXXXXXX"
                                      className="pl-10"
                                      data-testid="input-phone"
                                    />
                                  </div>
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />

                          <div className="flex gap-4">
                            <Button type="button" variant="outline" onClick={() => setStep(2)} className="flex-1" data-testid="button-previous-step-3">
                              Previous
                            </Button>
                            <Button type="submit" className="flex-1" disabled={mutation.isPending} data-testid="button-submit">
                              {mutation.isPending ? "Submitting..." : "Submit Report"}
                            </Button>
                          </div>
                        </div>
                      )}
                    </form>
                  </Form>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <Card className="bg-destructive/10 border-destructive/20">
                <CardHeader>
                  <CardTitle className="font-display text-lg flex items-center gap-2 text-destructive" data-testid="text-hotline-title">
                    <AlertTriangle className="w-5 h-5" />
                    Emergency Hotline
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-3" data-testid="text-hotline-description">
                    For life-threatening emergencies, call immediately:
                  </p>
                  <p className="text-2xl font-bold text-destructive" data-testid="text-hotline-number">
                    +91-XXXXXXXXXX
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="font-display text-lg" data-testid="text-tips-title">Safety Tips</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm text-muted-foreground">
                  <div className="flex gap-2">
                    <div className="w-1 h-1 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <p data-testid="text-tip-1">Do not approach aggressive or scared animals</p>
                  </div>
                  <div className="flex gap-2">
                    <div className="w-1 h-1 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <p data-testid="text-tip-2">Keep a safe distance to avoid injuries</p>
                  </div>
                  <div className="flex gap-2">
                    <div className="w-1 h-1 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <p data-testid="text-tip-3">Take photos if safe to do so</p>
                  </div>
                  <div className="flex gap-2">
                    <div className="w-1 h-1 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <p data-testid="text-tip-4">Note landmarks for easier location</p>
                  </div>
                  <div className="flex gap-2">
                    <div className="w-1 h-1 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <p data-testid="text-tip-5">Stay with the animal if possible until help arrives</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
