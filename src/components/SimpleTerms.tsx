import { Card, CardContent } from "@/components/ui/card";

const SimpleTerms = () => {
  const terms = [
    {
      simple: "Money Coming In",
      complicated: "Revenue / Income",
      description: "All the money you receive - from your job, business, or anywhere else",
      color: "money-in",
      icon: "↗️"
    },
    {
      simple: "Money Going Out",
      complicated: "Expenses / Costs",
      description: "Everything you spend money on - rent, food, bills, shopping",
      color: "money-out",
      icon: "↘️"
    },
    {
      simple: "What You Own",
      complicated: "Assets",
      description: "Your house, car, savings, investments - things that have value",
      color: "success",
      icon: "🏠"
    },
    {
      simple: "What You Owe",
      complicated: "Liabilities / Debt",
      description: "Credit cards, loans, mortgages - money you need to pay back",
      color: "warning",
      icon: "📄"
    },
    {
      simple: "Your Total Worth",
      complicated: "Net Worth",
      description: "What you own minus what you owe - your financial score",
      color: "primary",
      icon: "💎"
    },
    {
      simple: "Monthly Leftover",
      complicated: "Cash Flow / Profit",
      description: "Money coming in minus money going out each month",
      color: "accent",
      icon: "💰"
    }
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            We Speak Your Language
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Forget confusing accounting terms. We use words that actually make sense.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {terms.map((term, index) => (
            <Card 
              key={index} 
              className="bg-gradient-card border-border/50 hover:shadow-card transition-all duration-300 hover:-translate-y-1 animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="text-2xl">{term.icon}</div>
                  <div className="flex-1">
                    <h3 className="font-bold text-lg text-foreground mb-1">
                      {term.simple}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-3 line-through opacity-60">
                      {term.complicated}
                    </p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {term.description}
                    </p>
                    <div 
                      className={`w-full h-1 bg-${term.color} rounded-full mt-4 opacity-60`}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SimpleTerms;