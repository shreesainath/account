import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";

const Pricing = () => {
  const plans = [
    {
      name: "Starter",
      description: "Perfect for small businesses just getting started",
      price: "$9",
      period: "/month",
      features: [
        "Upload up to 50 receipts per month",
        "Auto-detect if it's Money Coming In or Money Going Out",
        "Simple monthly money report sent to your email",
        "Easy-to-understand charts and graphs",
        "Basic customer support"
      ],
      buttonText: "Start Free Trial",
      popular: false
    },
    {
      name: "Business",
      description: "Great for growing businesses with more receipts",
      price: "$29",
      period: "/month",
      features: [
        "Upload up to 200 receipts per month",
        "Smart receipt sorting (automatically knows what type)",
        "Weekly OR monthly reports sent to your email",
        "Advanced money tracking charts",
        "Choose your own report dates",
        "Priority customer support",
        "Export your data anytime"
      ],
      buttonText: "Get Started",
      popular: true
    },
    {
      name: "Professional",
      description: "For busy businesses with lots of transactions",
      price: "$79",
      period: "/month",
      features: [
        "Upload unlimited receipts",
        "Super-smart receipt analysis",
        "Daily, weekly, OR monthly reports",
        "Custom report dates (pick any day you want)",
        "Advanced money insights and predictions",
        "Multi-user access (share with your team)",
        "Phone + email support",
        "Custom report templates"
      ],
      buttonText: "Go Professional",
      popular: false
    }
  ];

  return (
    <section className="py-20 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Simple Plans for Everyone
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Choose the plan that fits your business size. Upload receipts, get smart reports, 
            and understand your money better - all explained in simple terms.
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
              How It Works - Super Simple!
            </h3>
            <div className="grid md:grid-cols-3 gap-6 mt-8">
              <div className="text-center">
                <div className="w-12 h-12 bg-gradient-hero rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold">1</span>
                </div>
                <h4 className="font-semibold text-foreground mb-2">Take a Photo</h4>
                <p className="text-muted-foreground">
                  Just snap a picture of your receipt with your phone
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-gradient-hero rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold">2</span>
                </div>
                <h4 className="font-semibold text-foreground mb-2">We Sort It Out</h4>
                <p className="text-muted-foreground">
                  Our smart system figures out if it's money coming in or going out
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-gradient-hero rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold">3</span>
                </div>
                <h4 className="font-semibold text-foreground mb-2">Get Your Report</h4>
                <p className="text-muted-foreground">
                  Receive easy-to-understand reports in your email
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <p className="text-muted-foreground">
            All plans include a 14-day free trial. No credit card required to start.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Pricing;