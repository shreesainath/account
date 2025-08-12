import Header from "@/components/Header";
import Hero from "@/components/Hero";
import SimpleTerms from "@/components/SimpleTerms";
import Features from "@/components/Features";
import Dashboard from "@/components/Dashboard";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      <SimpleTerms />
      <Features />
      <Dashboard />
      <Footer />
    </div>
  );
};

export default Index;
