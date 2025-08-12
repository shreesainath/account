import { Card, CardContent } from "@/components/ui/card";

const Features = () => {
  const features = [
    {
      icon: "🎯",
      title: "No Learning Curve",
      description: "If you can read, you can use it. No accounting knowledge needed."
    },
    {
      icon: "👀",
      title: "See Everything at Once",
      description: "Your complete financial picture on one simple screen."
    },
    {
      icon: "📱",
      title: "Works Everywhere",
      description: "Phone, tablet, computer - check your money anywhere."
    },
    {
      icon: "🔒",
      title: "Bank-Level Security",
      description: "Your financial data is protected with the same security banks use."
    },
    {
      icon: "⚡",
      title: "Updates Automatically",
      description: "Connect your accounts and watch your numbers update in real-time."
    },
    {
      icon: "🤝",
      title: "Human Support",
      description: "Real people to help you, not confusing help documents."
    }
  ];

  return (
    <section id="features" className="py-20 bg-muted/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Why People Love EasyMoney
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Finally, a way to understand your money without needing a finance degree
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="bg-card border-border/50 hover:shadow-card transition-all duration-300 hover:-translate-y-1 animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-6 text-center">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="font-bold text-lg text-foreground mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;