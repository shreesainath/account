import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";
import { useNavigate } from "react-router-dom";

const IndividualPricing = () => {
  const navigate = useNavigate();
  
  const plans = [
    {
      name: "Personal Basic",
      description: "Perfect for tracking your personal money",
      price: "$5",
      period: "/month",
      features: [
        "Upload up to 25 receipts per month",
        "Simple monthly money summary in your email",
        "See your money coming in vs going out",
        "Easy charts to understand your spending",
        "Basic support via email"
      ],
      buttonText: "Start Free Trial",
      popular: false
    },
    {
      name: "Personal Plus",
      description: "Great for people with more receipts to track",
      price: "$12",
      period: "/month",
      features: [
        "Upload up to 100 receipts per month",
        "Weekly OR monthly reports sent to your email",
        "Smart sorting (knows if it's income or expense)",
        "Pretty charts and graphs",
        "Choose your own report dates",
        "Priority email support"
      ],
      buttonText: "Get Started",
      popular: true
    },
    {
      name: "Personal Pro",
      description: "For people who want to understand their money deeply",
      price: "$20",
      period: "/month",
      features: [
        "Upload unlimited receipts",
        "Daily, weekly, OR monthly reports",
        "Smart spending insights and tips",
        "Custom report dates (any day you want)",
        "Money predictions and trends",
        "Phone + email support",
        "Export all your data anytime"
      ],
      buttonText: "Go Pro",
      popular: false
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <header className="bg-card/80 backdrop-blur-sm border-b border-border p-4">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold text-foreground">Personal Money Plans</h1>
          <Button variant="outline" onClick={() => navigate("/individual-dashboard")}>
            Back to Dashboard
          </Button>
        </div>
      </header>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Simple Plans for Your Personal Money
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Choose the plan that fits your lifestyle. Track your personal receipts, 
              get simple reports, and understand your money better.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan, index) => (
              <Card 
                key={index} 
                className={`relative transition-all duration-300 hover:shadow-elegant ${
                  plan.popular 
                    ? 'border-primary shadow-elegant scale-105' 
                    : 'border-border hover:border-primary/50'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-hero text-white px-4 py-2 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <CardHeader className="text-center pb-8">
                  <CardTitle className="text-2xl font-bold text-foreground">
                    {plan.name}
                  </CardTitle>
                  <CardDescription className="text-muted-foreground">
                    {plan.description}
                  </CardDescription>
                  <div className="mt-4">
                    <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                    <span className="text-muted-foreground">{plan.period}</span>
                  </div>
                </CardHeader>

                <CardContent>
                  <ul className="space-y-3">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start">
                        <Check className="h-5 w-5 text-primary mr-3 mt-0.5 flex-shrink-0" />
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>

                <CardFooter>
                  <Button 
                    className={`w-full ${
                      plan.popular 
                        ? 'bg-gradient-hero hover:opacity-90' 
                        : 'bg-primary hover:bg-primary/90'
                    } transition-all duration-300`}
                    size="lg"
                  >
                    {plan.buttonText}
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>

          <div className="mt-16 text-center">
            <div className="bg-card/50 backdrop-blur-sm rounded-lg p-8 max-w-4xl mx-auto">
              <h3 className="text-2xl font-bold text-foreground mb-4">
                How Personal Tracking Works
              </h3>
              <div className="grid md:grid-cols-3 gap-6 mt-8">
                <div className="text-center">
                  <div className="w-12 h-12 bg-gradient-hero rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white font-bold">1</span>
                  </div>
                  <h4 className="font-semibold text-foreground mb-2">Take a Photo</h4>
                  <p className="text-muted-foreground">
                    Snap pictures of your receipts, bills, or income documents
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-gradient-hero rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white font-bold">2</span>
                  </div>
                  <h4 className="font-semibold text-foreground mb-2">We Sort It Out</h4>
                  <p className="text-muted-foreground">
                    Our system figures out if it's money coming in or going out of your pocket
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-gradient-hero rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white font-bold">3</span>
                  </div>
                  <h4 className="font-semibold text-foreground mb-2">Get Your Report</h4>
                  <p className="text-muted-foreground">
                    Receive simple summaries of your personal finances in your email
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center">
            <p className="text-muted-foreground">
              All personal plans include a 14-day free trial. No credit card required to start.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default IndividualPricing;