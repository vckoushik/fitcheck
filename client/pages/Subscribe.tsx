import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import MainLayout from "@/components/MainLayout";

interface Plan {
  name: string;
  price: number;
  description: string;
  features: { name: string; included: boolean }[];
  cta: string;
  highlighted?: boolean;
}

const PLANS: Plan[] = [
  {
    name: "Basic",
    price: 0,
    description: "Perfect for getting started with your virtual closet",
    features: [
      { name: "Upload up to 50 items", included: true },
      { name: "Basic outfit recommendations", included: true },
      { name: "Light and dark mode", included: true },
      { name: "Mobile app access", included: false },
      { name: "AI-powered styling", included: false },
      { name: "Priority support", included: false },
    ],
    cta: "Get Started",
  },
  {
    name: "Pro",
    price: 9.99,
    description: "For fashion enthusiasts who want advanced features",
    features: [
      { name: "Upload unlimited items", included: true },
      { name: "AI-powered outfit recommendations", included: true },
      { name: "Advanced filters and sorting", included: true },
      { name: "Mobile app access", included: true },
      { name: "Seasonal style suggestions", included: true },
      { name: "Email support", included: true },
    ],
    cta: "Start Free Trial",
    highlighted: true,
  },
  {
    name: "Premium",
    price: 19.99,
    description: "For professionals and style experts",
    features: [
      { name: "Everything in Pro", included: true },
      { name: "Personal style consultation", included: true },
      { name: "Custom outfit collections", included: true },
      { name: "Export and sharing features", included: true },
      { name: "Advanced analytics", included: true },
      { name: "24/7 priority support", included: true },
    ],
    cta: "Start Free Trial",
  },
];

export default function Subscribe() {
  const navigate = useNavigate();
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("monthly");

  const handleSelectPlan = (planName: string) => {
    if (planName === "Basic") {
      navigate("/signup");
    } else {
      navigate("/payment", { state: { planName } });
    }
  };

  const getPrice = (basePrice: number) => {
    if (billingCycle === "yearly") {
      return Math.floor(basePrice * 12 * 0.8); // 20% discount for yearly
    }
    return basePrice;
  };

  return (
    <MainLayout>
      <div className="min-h-[calc(100vh-4rem-4rem)] md:min-h-[calc(100vh-4rem)] bg-gradient-to-br from-primary/5 via-secondary/5 to-background relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute top-10 right-10 w-56 h-56 bg-primary/10 rounded-full blur-3xl animate-float opacity-50"></div>
        <div className="absolute bottom-10 left-10 w-48 h-48 bg-secondary/10 rounded-full blur-3xl animate-bounce-slow opacity-50"></div>

        {/* Hero Section */}
        <section className="container max-w-6xl mx-auto px-4 py-12 sm:py-16 md:py-20 relative z-10">
          <div className="text-center mb-12 animate-slideInDown">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Simple, Transparent Pricing</h1>
            <p className="text-xl text-foreground/60 max-w-2xl mx-auto mb-8 animate-fadeIn">
              Choose the perfect plan for your style journey. All plans come with a 7-day free trial.
            </p>

            {/* Billing Toggle */}
            <div className="inline-flex items-center gap-4 bg-card rounded-full border border-border/50 p-2 animate-scaleIn">
              <button
                onClick={() => setBillingCycle("monthly")}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  billingCycle === "monthly"
                    ? "bg-gradient-to-r from-primary to-secondary text-white shadow-lg"
                    : "text-foreground/70 hover:text-foreground"
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setBillingCycle("yearly")}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  billingCycle === "yearly"
                    ? "bg-gradient-to-r from-primary to-secondary text-white shadow-lg"
                    : "text-foreground/70 hover:text-foreground"
                }`}
              >
                Yearly
                <span className="ml-2 text-xs font-bold bg-accent/20 text-accent px-2 py-1 rounded-full">
                  Save 20%
                </span>
              </button>
            </div>
          </div>

          {/* Pricing Cards */}
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16 stagger-fade">
            {PLANS.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-2xl border transition-all duration-300 hover-lift ${
                  plan.highlighted
                    ? "border-primary/50 shadow-2xl md:scale-105 bg-gradient-to-br from-card via-card to-primary/5 animate-pulse-glow"
                    : "border-border/50 bg-card"
                }`}
              >
                {/* Highlighted Badge */}
                {plan.highlighted && (
                  <div className="px-6 pt-6">
                    <div className="inline-block bg-gradient-to-r from-primary to-secondary text-white px-4 py-1 rounded-full text-sm font-semibold">
                      Most Popular
                    </div>
                  </div>
                )}

                {/* Card Content */}
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-foreground mb-2">{plan.name}</h3>
                  <p className="text-foreground/60 text-sm mb-6">{plan.description}</p>

                  {/* Price */}
                  <div className="mb-8">
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl md:text-5xl font-bold text-foreground">
                        ${getPrice(plan.price).toFixed(0)}
                      </span>
                      {plan.price > 0 && (
                        <span className="text-foreground/60">
                          /{billingCycle === "monthly" ? "month" : "year"}
                        </span>
                      )}
                    </div>
                    {plan.price === 0 && (
                      <p className="text-foreground/60 text-sm mt-2">Free forever</p>
                    )}
                    {billingCycle === "yearly" && plan.price > 0 && (
                      <p className="text-sm text-green-600 dark:text-green-400 mt-2">
                        Save ${(plan.price * 2.4).toFixed(2)} per year
                      </p>
                    )}
                  </div>

                  {/* CTA Button */}
                  <Button
                    onClick={() => handleSelectPlan(plan.name)}
                    className={`w-full h-11 font-semibold transition-all mb-8 ${
                      plan.highlighted
                        ? "bg-gradient-to-r from-primary to-secondary hover:shadow-lg text-white"
                        : "bg-muted hover:bg-muted/80 text-foreground"
                    }`}
                  >
                    {plan.cta}
                  </Button>

                  {/* Features List */}
                  <div className="space-y-4">
                    {plan.features.map((feature) => (
                      <div key={feature.name} className="flex items-start gap-3">
                        {feature.included ? (
                          <Check className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                        ) : (
                          <X className="w-5 h-5 text-foreground/30 flex-shrink-0 mt-0.5" />
                        )}
                        <span
                          className={`text-sm ${
                            feature.included ? "text-foreground" : "text-foreground/50"
                          }`}
                        >
                          {feature.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* FAQ Section */}
          <section className="max-w-3xl mx-auto animate-slideInUp">
            <h2 className="text-3xl font-bold text-foreground mb-12 text-center">Frequently Asked Questions</h2>

            <div className="space-y-6 stagger-fade">
              <div className="bg-card rounded-xl border border-border/50 p-6 hover-lift">
                <h3 className="text-lg font-semibold text-foreground mb-3">Can I cancel my subscription anytime?</h3>
                <p className="text-foreground/70">
                  Yes! You can cancel your subscription at any time. No cancellation fees or commitments required.
                </p>
              </div>

              <div className="bg-card rounded-xl border border-border/50 p-6 hover-lift">
                <h3 className="text-lg font-semibold text-foreground mb-3">Do you offer a free trial?</h3>
                <p className="text-foreground/70">
                  Absolutely! All paid plans come with a 7-day free trial so you can explore all features before committing.
                </p>
              </div>

              <div className="bg-card rounded-xl border border-border/50 p-6 hover-lift">
                <h3 className="text-lg font-semibold text-foreground mb-3">What payment methods do you accept?</h3>
                <p className="text-foreground/70">
                  We accept all major credit cards, debit cards, and digital payment methods including Apple Pay and Google Pay.
                </p>
              </div>

              <div className="bg-card rounded-xl border border-border/50 p-6 hover-lift">
                <h3 className="text-lg font-semibold text-foreground mb-3">Is there an education discount?</h3>
                <p className="text-foreground/70">
                  Yes! Students get 50% off any plan. Just verify your student status during checkout.
                </p>
              </div>
            </div>
          </section>
        </section>
      </div>
    </MainLayout>
  );
}
