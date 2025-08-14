import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Check, Home, ArrowRight, UserPlus, Star, Zap } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/lib/supabase";

const INDIVIDUAL_PLANS = [
  {
    id: 'personal-basic',
    name: 'Personal Basic',
    description: 'Perfect for starting personal finance tracking',
    price_monthly: 5,
    price_yearly: 50,
    features: [
      'Upload up to 25 receipts per month',
      'Monthly summary reports',
      'Basic expense tracking',
      'Email support',
      'Mobile app access'
    ],
    popular: false
  },
  {
    id: 'personal-plus',
    name: 'Personal Plus',
    description: 'Most popular plan for personal use',
    price_monthly: 12,
    price_yearly: 120,
    features: [
      'Upload up to 100 receipts per month',
      'Weekly & monthly reports',
      'Advanced insights & analytics',
      'Priority support',
      'Smart categorization',
      'Export data anytime'
    ],
    popular: true
  },
  {
    id: 'personal-pro',
    name: 'Personal Pro',
    description: 'Complete personal finance management',
    price_monthly: 20,
    price_yearly: 200,
    features: [
      'Unlimited receipts upload',
      'Daily, weekly & monthly reports',
      'AI-powered insights',
      'Phone & email support',
      'Custom categories',
      'Advanced analytics',
      'Goal tracking'
    ],
    popular: false
  }
];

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

const Pricing = () => {
  const navigate = useNavigate();
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("monthly");
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userType, setUserType] = useState<string>("");

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (session) {
        setIsLoggedIn(true);
        const { data: profile } = await supabase
          .from('user_profiles')
          .select('user_type')
          .eq('id', session.user.id)
          .single();
        
        if (profile) {
          setUserType(profile.user_type);
        }
      }
    } catch (error) {
      console.error('Error checking auth:', error);
    }
  };

  const handlePlanSelect = async (plan: any, type: string) => {
    setSelectedPlan(plan.id);
    
    // Store selected plan info
    localStorage.setItem('selectedPlan', JSON.stringify({
      planId: plan.id,
      planName: plan.name,
      planType: type,
      price: billingCycle === "monthly" ? plan.price_monthly : plan.price_yearly,
      billingCycle
    }));
    
    if (!isLoggedIn) {
      // If not logged in, redirect to signup
      navigate('/signup');
      return;
    }

    // If logged in, create subscription and redirect to dashboard
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (session) {
        const { error } = await supabase
          .from('user_subscriptions')
          .insert({
            user_id: session.user.id,
            plan_name: plan.name,
            plan_type: type,
            monthly_price: billingCycle === "monthly" ? plan.price_monthly : plan.price_yearly,
            status: 'active',
            start_date: new Date().toISOString(),
            end_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()
          });

        if (error) {
          console.error('Error creating subscription:', error);
          alert('Error selecting plan. Please try again.');
          setSelectedPlan(null);
          return;
        }

        // Navigate to appropriate dashboard
        if (type === 'individual') {
          navigate('/individual-dashboard');
        } else {
          navigate('/business-dashboard');
        }
      }
    } catch (error) {
      console.error('Error handling plan selection:', error);
      setSelectedPlan(null);
    }
  };

  const PlanCard = ({ plan, type }: { plan: any, type: string }) => (
    <Card className={`group relative border-0 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 bg-white/80 backdrop-blur-lg rounded-3xl overflow-hidden h-full ${
      plan.popular ? 'ring-2 ring-purple-500 scale-[1.02]' : ''
    }`}>
      {plan.popular && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 z-10">
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-1 rounded-full text-xs font-bold shadow-lg flex items-center gap-1">
            <Star className="w-3 h-3" />
            MOST POPULAR
          </div>
        </div>
      )}
      
      <CardHeader className="text-center py-6 relative z-10">
        <CardTitle className="text-xl font-bold text-gray-900 mb-2">{plan.name}</CardTitle>
        <CardDescription className="text-gray-600 text-sm mb-4">{plan.description}</CardDescription>
        <div className="mb-4">
          <div className="text-4xl font-extrabold text-gray-900">
            ${billingCycle === "monthly" ? plan.price_monthly : plan.price_yearly}
          </div>
          <div className="text-base text-gray-600">/{billingCycle}</div>
          {billingCycle === "yearly" && (
            <div className="text-xs text-green-600 font-medium mt-1">
              Save ${(plan.price_monthly * 12) - plan.price_yearly}/year
            </div>
          )}
        </div>
      </CardHeader>
      
      <CardContent className="px-6 py-4 relative z-10 flex-grow">
        <ul className="space-y-2">
          {plan.features.map((feature: string, idx: number) => (
            <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
              <div className="flex-shrink-0 w-4 h-4 rounded-full bg-green-100 flex items-center justify-center mt-0.5">
                <Check className="text-green-600" size={12} />
              </div>
              <span className="leading-relaxed">{feature}</span>
            </li>
          ))}
        </ul>
      </CardContent>
      
      <CardFooter className="p-6 pt-2 relative z-10">
        <Button 
          className={`w-full py-3 text-sm font-semibold rounded-xl transition-all duration-300 transform hover:scale-[1.02] ${
            plan.popular 
              ? 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white' 
              : 'bg-gradient-to-r from-gray-800 to-gray-900 hover:from-gray-900 hover:to-black text-white'
          } ${selectedPlan === plan.id ? 'opacity-75 cursor-not-allowed' : ''}`}
          onClick={() => handlePlanSelect(plan, type)}
          disabled={selectedPlan === plan.id}
        >
          {selectedPlan === plan.id ? (
            <div className="flex items-center justify-center">
              <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2" />
              Processing...
            </div>
          ) : (
            <div className="flex items-center justify-center">
              Select Plan
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
            </div>
          )}
        </Button>
      </CardFooter>
    </Card>
  );

  return (
    <div className="relative min-h-screen py-8 px-4 overflow-hidden">
      {/* Enhanced Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50" />
      <div className="absolute top-20 left-10 w-80 h-80 bg-gradient-to-br from-blue-300 to-purple-400 rounded-full blur-3xl opacity-20 animate-pulse" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-br from-pink-300 to-orange-400 rounded-full blur-3xl opacity-20 animate-pulse animation-delay-1000" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Top Navigation */}
        <div className="flex justify-between items-center mb-8">
          <Button 
            onClick={() => navigate('/')} 
            variant="outline" 
            className="shadow-lg backdrop-blur-sm bg-white/80 hover:bg-white/90 border-white/20"
          >
            <Home className="mr-2 w-4 h-4" /> Home
          </Button>
          <Button 
            onClick={() => navigate('/signup')} 
            className="shadow-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white border-0"
          >
            <UserPlus size={18} className="mr-2" /> Sign Up
          </Button>
        </div>

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-gray-900 via-purple-800 to-blue-800 bg-clip-text text-transparent">
            Choose Your Plan
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Simple, transparent pricing for everyone. No hidden fees, no surprises.
          </p>
        </div>

        {/* Billing Toggle */}
        <div className="flex justify-center mb-12">
          <div className="bg-white/80 backdrop-blur-lg rounded-full shadow-lg p-1 flex border border-white/20">
            <button
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                billingCycle === "monthly" 
                  ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md" 
                  : "text-gray-700 hover:text-gray-900"
              }`}
              onClick={() => setBillingCycle("monthly")}
            >
              Monthly
            </button>
            <button
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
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

        {/* Personal Plans */}
        <div className="mb-16">
          <h2 className="text-center text-3xl font-bold mb-3 text-gray-900">Personal Plans</h2>
          <p className="text-center text-gray-600 mb-8 max-w-2xl mx-auto">
            Perfect for individuals who want to take control of their personal finances
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {INDIVIDUAL_PLANS.map(plan => (
              <PlanCard key={plan.id} plan={plan} type="individual" />
            ))}
          </div>
        </div>

        {/* Business Plans */}
        <div className="mb-16">
          <h2 className="text-center text-3xl font-bold mb-3 text-gray-900">Business Plans</h2>
          <p className="text-center text-gray-600 mb-8 max-w-2xl mx-auto">
            Designed for businesses of all sizes to manage their finances efficiently
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {BUSINESS_PLANS.map(plan => (
              <PlanCard key={plan.id} plan={plan} type="business" />
            ))}
          </div>
        </div>

        {/* Trust Section */}
        <div className="text-center">
          <div className="bg-white/70 backdrop-blur-lg rounded-3xl p-8 shadow-2xl max-w-4xl mx-auto border border-white/20">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Why Choose EasyMoney?</h3>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-2xl flex items-center justify-center mb-3 shadow-lg">
                  <Check className="w-6 h-6 text-white" />
                </div>
                <span className="font-bold text-gray-900">14-day free trial</span>
                <span className="text-sm text-gray-600 mt-1">No commitment required</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-2xl flex items-center justify-center mb-3 shadow-lg">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <span className="font-bold text-gray-900">No credit card needed</span>
                <span className="text-sm text-gray-600 mt-1">Start immediately</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-500 rounded-2xl flex items-center justify-center mb-3 shadow-lg">
                  <Star className="w-6 h-6 text-white" />
                </div>
                <span className="font-bold text-gray-900">Cancel anytime</span>
                <span className="text-sm text-gray-600 mt-1">Full flexibility</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-red-500 rounded-2xl flex items-center justify-center mb-3 shadow-lg">
                  <UserPlus className="w-6 h-6 text-white" />
                </div>
                <span className="font-bold text-gray-900">24/7 support</span>
                <span className="text-sm text-gray-600 mt-1">Always here to help</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
