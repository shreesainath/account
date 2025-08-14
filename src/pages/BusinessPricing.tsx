import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Check, Home, ArrowRight, UserPlus, Star, Zap } from "lucide-react";
import { useNavigate } from "react-router-dom";

const BUSINESS_PLANS = [
  {
    id: 'business-starter',
    name: 'Business Starter',
    description: 'For small businesses starting out',
    price_monthly: 15,
    price_yearly: 150,
    features: [
      'Upload up to 75 receipts per month',
      'Auto categorization',
      'Basic reports',
      'Email support',
      '1 team member'
    ],
    popular: false
  },
  {
    id: 'business-growth',
    name: 'Business Growth',
    description: 'For growing businesses',
    price_monthly: 45,
    price_yearly: 450,
    features: [
      'Upload up to 300 receipts',
      'Advanced reports',
      'Multi-user access (5 users)',
      'Priority support',
      'Tax-ready reports',
      'API access'
    ],
    popular: true
  },
  {
    id: 'business-enterprise',
    name: 'Business Enterprise',
    description: 'Complete enterprise solution',
    price_monthly: 120,
    price_yearly: 1200,
    features: [
      'Unlimited receipts',
      'Custom integrations',
      'Dedicated support',
      'Advanced analytics',
      'White-label options',
      'Unlimited users',
      'Custom workflows'
    ],
    popular: false
  }
];

const BusinessPricing = () => {
  const navigate = useNavigate();
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("monthly");
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  const handlePlanSelect = async (plan: any) => {
    setSelectedPlan(plan.id);
    
    localStorage.setItem('selectedPlan', JSON.stringify({
      planId: plan.id,
      planName: plan.name,
      planType: 'business',
      price: billingCycle === "monthly" ? plan.price_monthly : plan.price_yearly,
      billingCycle
    }));
    
    navigate('/signup');
  };

  const PlanCard = ({ plan }: { plan: any }) => (
    <Card className={`group relative border-0 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 bg-white/70 backdrop-blur-lg rounded-3xl overflow-hidden ${
      plan.popular ? 'ring-2 ring-purple-500 scale-105' : ''
    }`}>
      {plan.popular && (
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg flex items-center gap-2">
            <Star className="w-4 h-4" />
            MOST POPULAR
          </div>
        </div>
      )}
      
      <CardHeader className="text-center py-8 relative z-10">
        <CardTitle className="text-2xl font-bold text-gray-900">{plan.name}</CardTitle>
        <CardDescription className="text-gray-600 mt-2">{plan.description}</CardDescription>
        <div className="mt-6">
          <div className="text-5xl font-extrabold text-gray-900">
            ${billingCycle === "monthly" ? plan.price_monthly : plan.price_yearly}
          </div>
          <div className="text-lg text-gray-600">/{billingCycle}</div>
          {billingCycle === "yearly" && (
            <div className="text-sm text-green-600 font-medium mt-1">
              Save ${(plan.price_monthly * 12) - plan.price_yearly}/year
            </div>
          )}
        </div>
      </CardHeader>
      
      <CardContent className="px-6 py-6 relative z-10">
        <ul className="space-y-3">
          {plan.features.map((feature: string, idx: number) => (
            <li key={idx} className="flex items-center gap-3 text-gray-700">
              <div className="flex-shrink-0 w-5 h-5 rounded-full bg-green-100 flex items-center justify-center">
                <Check className="text-green-600" size={14} />
              </div>
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </CardContent>
      
      <CardFooter className="p-6 pt-0 relative z-10">
        <Button 
          className={`w-full py-4 text-base font-semibold rounded-xl transition-all duration-300 transform hover:scale-105 ${
            plan.popular 
              ? 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white' 
              : 'bg-gradient-to-r from-gray-800 to-gray-900 hover:from-gray-900 hover:to-black text-white'
          } ${selectedPlan === plan.id ? 'animate-pulse' : ''}`}
          onClick={() => handlePlanSelect(plan)}
          disabled={selectedPlan === plan.id}
        >
          {selectedPlan === plan.id ? (
            <>Processing... <div className="animate-spin ml-2 h-4 w-4 border-2 border-white border-t-transparent rounded-full" /></>
          ) : (
            <>
              Select Plan
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </>
          )}
        </Button>
      </CardFooter>
    </Card>
  );

  return (
    <div className="relative min-h-screen py-12 px-6 overflow-hidden">
      {/* Enhanced Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50" />
      <div className="absolute top-20 left-10 w-80 h-80 bg-gradient-to-br from-blue-300 to-purple-400 rounded-full blur-3xl opacity-20 animate-pulse" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-br from-pink-300 to-orange-400 rounded-full blur-3xl opacity-20 animate-pulse animation-delay-1000" />

      <div className="relative z-10">
        {/* Top Navigation */}
        <div className="flex justify-between items-center mb-12">
          <Button 
            onClick={() => navigate('/')} 
            variant="outline" 
            className="shadow-lg backdrop-blur-sm bg-white/70 hover:bg-white/90 border-white/20"
          >
            <Home className="mr-2" /> Home
          </Button>
          <Button 
            onClick={() => navigate('/signup')} 
            className="shadow-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white border-0"
          >
            <UserPlus size={20} className="mr-2" /> Sign Up
          </Button>
        </div>

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-gray-900 via-purple-800 to-blue-800 bg-clip-text text-transparent">
            Business Plans
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Powerful financial management tools designed for businesses of all sizes.
          </p>
        </div>

        {/* Billing Toggle */}
        <div className="flex justify-center mb-16">
          <div className="bg-white/70 backdrop-blur-lg rounded-full shadow-lg p-1 flex border border-white/20">
            <button
              className={`px-8 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                billingCycle === "monthly" 
                  ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md" 
                  : "text-gray-700 hover:text-gray-900"
              }`}
              onClick={() => setBillingCycle("monthly")}
            >
              Monthly
            </button>
            <button
              className={`px-8 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                billingCycle === "yearly" 
                  ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md" 
                  : "text-gray-700 hover:text-gray-900"
              }`}
              onClick={() => setBillingCycle("yearly")}
            >
              <div className="flex items-center gap-2">
                Yearly 
                <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-bold">
                  <Zap className="w-3 h-3 inline mr-1" />
                  Save 20%
                </span>
              </div>
            </button>
          </div>
        </div>

        {/* Plans */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {BUSINESS_PLANS.map(plan => (
            <PlanCard key={plan.id} plan={plan} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default BusinessPricing;
