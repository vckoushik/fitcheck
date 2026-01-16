import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, CreditCard, Lock, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import MainLayout from "@/components/MainLayout";

interface PaymentFormData {
  cardNumber: string;
  cardName: string;
  expiryDate: string;
  cvv: string;
}

interface PaymentFormErrors {
  cardNumber?: string;
  cardName?: string;
  expiryDate?: string;
  cvv?: string;
}

const PLAN_PRICES: { [key: string]: number } = {
  Pro: 9.99,
  Premium: 19.99,
};

export default function Payment() {
  const location = useLocation();
  const navigate = useNavigate();
  const planName = location.state?.planName || "Pro";
  const price = PLAN_PRICES[planName] || 9.99;

  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentComplete, setPaymentComplete] = useState(false);
  const [formData, setFormData] = useState<PaymentFormData>({
    cardNumber: "",
    cardName: "",
    expiryDate: "",
    cvv: "",
  });
  const [errors, setErrors] = useState<PaymentFormErrors>({});

  const validateForm = () => {
    const newErrors: PaymentFormErrors = {};

    // Card Number validation (basic)
    if (!formData.cardNumber) {
      newErrors.cardNumber = "Card number is required";
    } else if (formData.cardNumber.replace(/\s/g, "").length !== 16) {
      newErrors.cardNumber = "Card number must be 16 digits";
    }

    // Card Name validation
    if (!formData.cardName.trim()) {
      newErrors.cardName = "Cardholder name is required";
    } else if (formData.cardName.trim().length < 3) {
      newErrors.cardName = "Please enter a valid name";
    }

    // Expiry Date validation
    if (!formData.expiryDate) {
      newErrors.expiryDate = "Expiry date is required";
    } else if (!/^\d{2}\/\d{2}$/.test(formData.expiryDate)) {
      newErrors.expiryDate = "Format should be MM/YY";
    }

    // CVV validation
    if (!formData.cvv) {
      newErrors.cvv = "CVV is required";
    } else if (!/^\d{3,4}$/.test(formData.cvv)) {
      newErrors.cvv = "CVV must be 3-4 digits";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const formatCardNumber = (value: string) => {
    const cleaned = value.replace(/\D/g, "").slice(0, 16);
    const formatted = cleaned.replace(/(.{4})/g, "$1 ").trim();
    return formatted;
  };

  const formatExpiryDate = (value: string) => {
    const cleaned = value.replace(/\D/g, "").slice(0, 4);
    if (cleaned.length >= 2) {
      return cleaned.slice(0, 2) + "/" + cleaned.slice(2);
    }
    return cleaned;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    let formattedValue = value;

    if (name === "cardNumber") {
      formattedValue = formatCardNumber(value);
    } else if (name === "expiryDate") {
      formattedValue = formatExpiryDate(value);
    } else if (name === "cvv") {
      formattedValue = value.replace(/\D/g, "").slice(0, 4);
    }

    setFormData((prev) => ({
      ...prev,
      [name]: formattedValue,
    }));

    // Clear error for this field when user starts typing
    if (errors[name as keyof PaymentFormErrors]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsProcessing(true);
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setPaymentComplete(true);
      // Redirect after 3 seconds
      setTimeout(() => {
        navigate("/closet");
      }, 3000);
    }, 2000);
  };

  if (paymentComplete) {
    return (
      <MainLayout>
        <div className="min-h-[calc(100vh-4rem-4rem)] md:min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12 bg-gradient-to-br from-primary/5 via-secondary/5 to-background relative overflow-hidden">
          {/* Animated background elements */}
          <div className="absolute top-20 right-20 w-48 h-48 bg-primary/10 rounded-full blur-3xl animate-float opacity-50"></div>
          <div className="absolute bottom-20 left-20 w-40 h-40 bg-secondary/10 rounded-full blur-3xl opacity-50"></div>

          <div className="text-center max-w-md relative z-10 animate-scaleIn">
            <div className="mb-6 flex justify-center">
              <div className="p-4 rounded-full bg-green-100 dark:bg-green-900/30 animate-bounce-slow">
                <CheckCircle className="w-12 h-12 text-green-600 dark:text-green-400 animate-pulse-glow" />
              </div>
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-3 animate-slideInUp">Payment Successful!</h1>
            <p className="text-foreground/70 mb-2 animate-slideInUp">Welcome to fitcheck {planName} Plan</p>
            <p className="text-sm text-foreground/60 mb-8">
              Your subscription is now active. You'll be redirected to your closet shortly.
            </p>
            <Button
              onClick={() => navigate("/closet")}
              className="bg-gradient-to-r from-primary to-secondary hover:shadow-lg text-white font-semibold"
            >
              Go to Closet
            </Button>
          </div>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="min-h-[calc(100vh-4rem-4rem)] md:min-h-[calc(100vh-4rem)] bg-gradient-to-br from-primary/5 via-secondary/5 to-background relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute top-20 right-20 w-48 h-48 bg-primary/10 rounded-full blur-3xl animate-float opacity-50"></div>
        <div className="absolute bottom-20 left-20 w-40 h-40 bg-secondary/10 rounded-full blur-3xl animate-bounce-slow opacity-50"></div>

        <div className="container max-w-4xl mx-auto px-4 py-12 sm:py-16 md:py-20 relative z-10">
          {/* Header */}
          <button
            onClick={() => navigate("/subscribe")}
            className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-8 font-medium animate-slideInLeft"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Plans
          </button>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Order Summary */}
            <div className="md:col-span-1 animate-slideInLeft">
              <div className="bg-card rounded-2xl border border-border/50 p-8 sticky top-24 hover-lift">
                <h2 className="text-xl font-bold text-foreground mb-6">Order Summary</h2>

                {/* Plan Details */}
                <div className="space-y-4 mb-6 pb-6 border-b border-border/50">
                  <div>
                    <p className="text-foreground/60 text-sm">Plan</p>
                    <p className="text-lg font-semibold text-foreground">{planName} Plan</p>
                  </div>
                  <div>
                    <p className="text-foreground/60 text-sm">Billing Cycle</p>
                    <p className="text-lg font-semibold text-foreground">Monthly</p>
                  </div>
                  <div>
                    <p className="text-foreground/60 text-sm">Free Trial</p>
                    <p className="text-lg font-semibold text-foreground">7 Days</p>
                  </div>
                </div>

                {/* Pricing */}
                <div className="space-y-2 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="text-foreground/70">Monthly Price</span>
                    <span className="font-semibold text-foreground">${price.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-foreground/70">Free Trial (7 days)</span>
                    <span className="font-semibold text-green-600 dark:text-green-400">$0.00</span>
                  </div>
                  <div className="border-t border-border/50 pt-2 mt-4 flex justify-between items-center">
                    <span className="font-semibold text-foreground">Due Today</span>
                    <span className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                      $0.00
                    </span>
                  </div>
                </div>

                <div className="text-xs text-foreground/60 text-center">
                  <p className="mb-2">Your 7-day free trial starts today. You won't be charged until it expires.</p>
                </div>
              </div>
            </div>

            {/* Payment Form */}
            <div className="md:col-span-2 animate-slideInRight">
              <div className="bg-card rounded-2xl border border-border/50 shadow-lg p-8 hover-lift">
                <h2 className="text-2xl font-bold text-foreground mb-8">Payment Details</h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Card Information Header */}
                  <div className="flex items-center gap-2 text-foreground/70 font-medium">
                    <CreditCard className="w-5 h-5" />
                    Card Information
                  </div>

                  {/* Card Number */}
                  <div>
                    <label htmlFor="cardNumber" className="block text-sm font-medium text-foreground mb-2">
                      Card Number
                    </label>
                    <Input
                      id="cardNumber"
                      type="text"
                      name="cardNumber"
                      placeholder="1234 5678 9012 3456"
                      value={formData.cardNumber}
                      onChange={handleChange}
                      className="bg-background/50 border-border/50 font-mono"
                      disabled={isProcessing}
                      maxLength={19}
                    />
                    {errors.cardNumber && (
                      <p className="mt-1 text-sm text-destructive">{errors.cardNumber}</p>
                    )}
                  </div>

                  {/* Card Name */}
                  <div>
                    <label htmlFor="cardName" className="block text-sm font-medium text-foreground mb-2">
                      Cardholder Name
                    </label>
                    <Input
                      id="cardName"
                      type="text"
                      name="cardName"
                      placeholder="John Doe"
                      value={formData.cardName}
                      onChange={handleChange}
                      className="bg-background/50 border-border/50"
                      disabled={isProcessing}
                    />
                    {errors.cardName && (
                      <p className="mt-1 text-sm text-destructive">{errors.cardName}</p>
                    )}
                  </div>

                  {/* Expiry and CVV */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="expiryDate" className="block text-sm font-medium text-foreground mb-2">
                        Expiry Date
                      </label>
                      <Input
                        id="expiryDate"
                        type="text"
                        name="expiryDate"
                        placeholder="MM/YY"
                        value={formData.expiryDate}
                        onChange={handleChange}
                        className="bg-background/50 border-border/50 font-mono"
                        disabled={isProcessing}
                        maxLength={5}
                      />
                      {errors.expiryDate && (
                        <p className="mt-1 text-sm text-destructive">{errors.expiryDate}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="cvv" className="block text-sm font-medium text-foreground mb-2">
                        CVV
                      </label>
                      <Input
                        id="cvv"
                        type="text"
                        name="cvv"
                        placeholder="123"
                        value={formData.cvv}
                        onChange={handleChange}
                        className="bg-background/50 border-border/50 font-mono"
                        disabled={isProcessing}
                        maxLength={4}
                      />
                      {errors.cvv && (
                        <p className="mt-1 text-sm text-destructive">{errors.cvv}</p>
                      )}
                    </div>
                  </div>

                  {/* Terms */}
                  <div className="flex items-start gap-2 py-4 px-4 rounded-lg bg-background/30">
                    <input
                      type="checkbox"
                      id="terms"
                      className="mt-1 w-4 h-4 rounded border-border/50 cursor-pointer"
                      disabled={isProcessing}
                      defaultChecked
                    />
                    <label htmlFor="terms" className="text-sm text-foreground/70 cursor-pointer">
                      I agree to the subscription terms. I understand that after my 7-day free trial, I will be charged
                      ${price.toFixed(2)} per month, and I can cancel anytime.
                    </label>
                  </div>

                  {/* Security Info */}
                  <div className="flex items-center gap-2 text-sm text-foreground/60">
                    <Lock className="w-4 h-4" />
                    <span>Your payment information is secure and encrypted</span>
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    disabled={isProcessing}
                    className="w-full h-12 bg-gradient-to-r from-primary to-secondary hover:shadow-lg transition-all font-semibold text-white"
                  >
                    {isProcessing ? "Processing Payment..." : "Start Free Trial"}
                  </Button>
                </form>

                {/* Demo Info */}
                <div className="mt-8 pt-6 border-t border-border/30">
                  <p className="text-xs text-foreground/50 text-center">
                    Demo: Use any 16-digit card number (e.g., 4242 4242 4242 4242), any expiry date, and any 3-digit CVV
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
