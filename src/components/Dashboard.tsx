import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const Dashboard = () => {
  return (
    <section id="dashboard" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Your Money Dashboard
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Everything you need to know about your finances in one simple view
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          {/* Summary Cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <Card className="bg-gradient-success text-white border-0 animate-slide-up">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-medium opacity-90">This Month</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">$3,240</div>
                <p className="text-sm opacity-80 mt-1">Money Coming In</p>
              </CardContent>
            </Card>
            
            <Card className="bg-white border-money-out/20 shadow-card animate-slide-up" style={{ animationDelay: '0.1s' }}>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-medium text-money-out">This Month</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-money-out">$2,180</div>
                <p className="text-sm text-muted-foreground mt-1">Money Going Out</p>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-hero text-white border-0 animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-medium opacity-90">Left Over</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">$1,060</div>
                <p className="text-sm opacity-80 mt-1">Monthly Leftover</p>
              </CardContent>
            </Card>
          </div>
          
          {/* Detailed breakdown */}
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="bg-gradient-card border-border/50 shadow-card animate-slide-up" style={{ animationDelay: '0.3s' }}>
              <CardHeader>
                <CardTitle className="text-xl font-bold text-foreground flex items-center gap-2">
                  <span className="text-2xl">🏠</span>
                  What You Own
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center py-2 border-b border-border/30">
                  <span className="text-muted-foreground">House Value</span>
                  <span className="font-semibold text-foreground">$245,000</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-border/30">
                  <span className="text-muted-foreground">Savings Account</span>
                  <span className="font-semibold text-foreground">$12,500</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-border/30">
                  <span className="text-muted-foreground">Car Value</span>
                  <span className="font-semibold text-foreground">$18,000</span>
                </div>
                <div className="flex justify-between items-center py-2 pt-4 font-bold text-lg">
                  <span className="text-foreground">Total You Own</span>
                  <span className="text-success">$275,500</span>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-card border-border/50 shadow-card animate-slide-up" style={{ animationDelay: '0.4s' }}>
              <CardHeader>
                <CardTitle className="text-xl font-bold text-foreground flex items-center gap-2">
                  <span className="text-2xl">📄</span>
                  What You Owe
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center py-2 border-b border-border/30">
                  <span className="text-muted-foreground">House Loan</span>
                  <span className="font-semibold text-foreground">$180,000</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-border/30">
                  <span className="text-muted-foreground">Credit Card</span>
                  <span className="font-semibold text-foreground">$3,200</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-border/30">
                  <span className="text-muted-foreground">Car Loan</span>
                  <span className="font-semibold text-foreground">$12,800</span>
                </div>
                <div className="flex justify-between items-center py-2 pt-4 font-bold text-lg">
                  <span className="text-foreground">Total You Owe</span>
                  <span className="text-warning">$196,000</span>
                </div>
              </CardContent>
            </Card>
          </div>
          
          {/* Net Worth */}
          <Card className="mt-6 bg-gradient-hero text-white border-0 animate-slide-up" style={{ animationDelay: '0.5s' }}>
            <CardHeader>
              <CardTitle className="text-2xl font-bold flex items-center gap-3">
                <span className="text-3xl">💎</span>
                Your Total Worth
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold mb-2">$79,500</div>
              <p className="text-lg opacity-90">
                This is what you own ($275,500) minus what you owe ($196,000)
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Dashboard;