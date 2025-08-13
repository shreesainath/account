import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";
import { useNavigate } from "react-router-dom";

const BusinessPricing = () => {
  const navigate = useNavigate();
  
  const plans = [
    {
      name: "Business Starter",
      description: "Perfect for small businesses just getting started",
      price: "$15",
      period: "/month",
      features: [
        "Upload up to 75 business receipts per month",
        "Auto-detect income vs expenses",
        "Monthly business report sent to your email",
        "Simple profit/loss charts",
        "Basic customer support",
        "1 team member access"
      ],
      buttonText: "Start Free Trial",
      popular: false
    },
    {
      name: "Business Growth",
      description: "Great for growing businesses with more transactions",
      price: "$45",
      period: "/month",
      features: [
        "Upload up to 300 business receipts per month",
        "Smart business receipt sorting by category",
        "Weekly OR monthly business reports",
        "Advanced financial tracking charts",
        "Custom report dates and schedules",
        "Priority customer support",
        "Up to 5 team members",
        "Export your business data anytime"
      ],
      buttonText: "Get Started",
      popular: true
    },
    {
      name: "Business Enterprise",
      description: "For established businesses with complex needs",
      price: "$120",
      period: "/month",
      features: [
        "Upload unlimited business receipts",
        "AI-powered business insights and analysis",
        "Daily, weekly, OR monthly business reports",
        "Custom report templates for your business",
        "Advanced business predictions and forecasting",
        "Unlimited team member access",
        "Phone + email priority support",
        "Custom business integrations",
        "Dedicated account manager"
      ],
      buttonText: "Go Enterprise",
      popular: false
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <header className="bg-card/80 backdrop-blur-sm border-b border-border p-4">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold text-foreground">Business Plans</h1>
          <Button variant="outline" onClick={() => navigate("/business-dashboard")}>
            Back to Dashboard
          </Button>
        </div>
      </header>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Business Plans That Grow With You
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Choose the plan that fits your business size. Track business receipts, 
              get detailed reports, and understand your business finances better.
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
                How Business Tracking Works
              </h3>
              <div className="grid md:grid-cols-3 gap-6 mt-8">
                <div className="text-center">
                  <div className="w-12 h-12 bg-gradient-hero rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white font-bold">1</span>
                  </div>
                  <h4 className="font-semibold text-foreground mb-2">Upload Business Receipts</h4>
                  <p className="text-muted-foreground">
                    Take photos of invoices, receipts, and business expense documents
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-gradient-hero rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white font-bold">2</span>
                  </div>
                  <h4 className="font-semibold text-foreground mb-2">Smart Business Analysis</h4>
                  <p className="text-muted-foreground">
                    Our AI categorizes business income, expenses, and sorts by type automatically
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-gradient-hero rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white font-bold">3</span>
                  </div>
                  <h4 className="font-semibold text-foreground mb-2">Get Business Reports</h4>
                  <p className="text-muted-foreground">
                    Receive detailed profit/loss reports and business insights via email
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center">
            <p className="text-muted-foreground">
              All business plans include a 14-day free trial. No credit card required to start.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BusinessPricing;