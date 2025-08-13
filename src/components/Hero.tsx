import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import heroImage from "@/assets/hero-bg.jpg";

const Hero = () => {
  const navigate = useNavigate();
  return (
    <section className="relative min-h-[600px] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-10"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-hero opacity-5" />
      
      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="max-w-4xl mx-auto animate-fade-in">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
            Money Made
            <span className="bg-gradient-hero bg-clip-text text-transparent"> Simple</span>
          </h1>
          
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            No confusing accounting terms. No complicated dashboards. 
            Just see where your money comes from, where it goes, and what you have left. 
            <span className="font-semibold">That's it.</span>
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button 
              size="lg" 
              className="bg-gradient-hero hover:opacity-90 transition-all duration-300 transform hover:scale-105 shadow-soft text-lg px-8 py-6"
            >
              Start Tracking Your Money
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="border-2 border-primary/20 hover:border-primary/40 text-lg px-8 py-6"
            >
              See How Easy It Is
            </Button>
          </div>
          
          <div className="flex flex-wrap justify-center gap-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-money-in rounded-full"></div>
              <span>No confusing jargon</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full"></div>
              <span>Simple language only</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-accent rounded-full"></div>
              <span>Anyone can understand</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;