import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { Heart, DollarSign, CheckCircle2, User, Phone, Hash } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { insertDonationSchema, type InsertDonation } from "@shared/schema";
import { apiRequest, queryClient } from "@/lib/queryClient";
import donateHero from "@assets/generated_images/Dog_rescue_before_after_transformation_137a9a44.png";

export default function Donate() {
  const { toast } = useToast();
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);

  const form = useForm<InsertDonation>({
    resolver: zodResolver(insertDonationSchema),
    defaultValues: {
      donorName: "",
      amount: 0,
      transactionNumber: "",
      mobileNumber: "",
    },
  });

  const mutation = useMutation({
    mutationFn: (data: InsertDonation) =>
      apiRequest("POST", "/api/donations", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/donations"] });
      toast({
        title: "Donation Recorded",
        description: "Thank you for your generous contribution! We'll send you a receipt shortly.",
      });
      form.reset();
      setSelectedAmount(null);
    },
    onError: () => {
      toast({
        title: "Submission Failed",
        description: "Please verify your transaction details and try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertDonation) => {
    mutation.mutate(data);
  };

  const presetAmounts = [500, 1000, 2000, 5000];

  const handleAmountSelect = (amount: number) => {
    setSelectedAmount(amount);
    form.setValue("amount", amount);
  };

  const impactExamples = [
    { amount: 500, impact: "Provides food for 5 dogs for a week" },
    { amount: 1000, impact: "Covers basic medical treatment for 1 animal" },
    { amount: 2000, impact: "Supports 1 animal's full rehabilitation" },
    { amount: 5000, impact: "Funds emergency rescue operations for a month" },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <section className="relative h-[40vh] sm:h-[50vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${donateHero})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-display font-bold text-4xl sm:text-5xl text-white mb-4" data-testid="text-donate-title">
            Make a Difference
          </h1>
          <p className="text-lg text-white/90" data-testid="text-donate-subtitle">
            Your donation helps us rescue, treat, and rehome animals in need
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-background flex-1">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-8">
            <div className="lg:col-span-3">
              <Card>
                <CardHeader>
                  <CardTitle className="font-display flex items-center gap-2" data-testid="text-donation-form-title">
                    <Heart className="w-6 h-6 text-primary" />
                    Donation Details
                  </CardTitle>
                  <CardDescription data-testid="text-donation-form-description">
                    Support our mission with a contribution of any amount
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                      <div>
                        <label className="text-sm font-medium mb-3 block">Select Amount</label>
                        <div className="grid grid-cols-2 gap-3">
                          {presetAmounts.map((amount) => (
                            <Button
                              key={amount}
                              type="button"
                              variant={selectedAmount === amount ? "default" : "outline"}
                              onClick={() => handleAmountSelect(amount)}
                              className="h-16 text-lg font-semibold"
                              data-testid={`button-amount-${amount}`}
                            >
                              ₹{amount.toLocaleString()}
                            </Button>
                          ))}
                        </div>
                      </div>

                      <FormField
                        control={form.control}
                        name="amount"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Custom Amount (₹)</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <DollarSign className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                                <Input
                                  {...field}
                                  type="number"
                                  placeholder="Enter custom amount"
                                  className="pl-10"
                                  onChange={(e) => {
                                    field.onChange(Number(e.target.value));
                                    setSelectedAmount(Number(e.target.value));
                                  }}
                                  data-testid="input-custom-amount"
                                />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <div className="border rounded-md p-4 bg-accent/20">
                        <h3 className="font-semibold mb-2 text-sm" data-testid="text-upi-title">UPI Payment Details</h3>
                        <div className="space-y-2 text-sm text-muted-foreground">
                          <p data-testid="text-upi-id"><strong>UPI ID:</strong> hopepaws@jio</p>
                          <p data-testid="text-payment-instruction">Scan QR code or use the UPI ID above to make payment</p>
                          <p className="text-xs text-muted-foreground" data-testid="text-transaction-note">
                            After payment, please enter the transaction number below
                          </p>
                        </div>
                      </div>

                      <FormField
                        control={form.control}
                        name="transactionNumber"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Transaction Number *</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <Hash className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                                <Input
                                  {...field}
                                  placeholder="Enter UPI transaction number"
                                  className="pl-10"
                                  data-testid="input-transaction-number"
                                />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="donorName"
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
                                  data-testid="input-donor-name"
                                />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="mobileNumber"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Mobile Number *</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <Phone className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                                <Input
                                  {...field}
                                  type="tel"
                                  placeholder="+91 XXXXXXXXXX"
                                  className="pl-10"
                                  data-testid="input-mobile-number"
                                />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <Button
                        type="submit"
                        className="w-full"
                        size="lg"
                        disabled={mutation.isPending}
                        data-testid="button-submit-donation"
                      >
                        {mutation.isPending ? "Processing..." : "Submit Donation"}
                      </Button>
                    </form>
                  </Form>
                </CardContent>
              </Card>
            </div>

            <div className="lg:col-span-2 space-y-6">
              <Card className="bg-primary text-primary-foreground">
                <CardHeader>
                  <CardTitle className="font-display text-lg" data-testid="text-impact-title">Your Impact</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {impactExamples.map((example, index) => (
                    <div key={example.amount} className="flex items-start gap-3" data-testid={`impact-${index}`}>
                      <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold" data-testid={`text-impact-amount-${index}`}>₹{example.amount.toLocaleString()}</p>
                        <p className="text-sm text-primary-foreground/90" data-testid={`text-impact-desc-${index}`}>
                          {example.impact}
                        </p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="font-display text-lg" data-testid="text-transparency-title">Transparency Promise</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm text-muted-foreground">
                  <div className="flex gap-2">
                    <div className="w-1 h-1 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <p data-testid="text-transparency-1">100% of donations go directly to animal welfare</p>
                  </div>
                  <div className="flex gap-2">
                    <div className="w-1 h-1 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <p data-testid="text-transparency-2">Monthly reports on fund utilization</p>
                  </div>
                  <div className="flex gap-2">
                    <div className="w-1 h-1 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <p data-testid="text-transparency-3">Tax exemption certificate provided</p>
                  </div>
                  <div className="flex gap-2">
                    <div className="w-1 h-1 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <p data-testid="text-transparency-4">Registered 501(c)(3) non-profit organization</p>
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
