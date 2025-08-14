import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Check, Home, ArrowRight, UserPlus, Star, Zap, User } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/lib/supabase"; // Adjust import path as needed

const INDIVIDUAL_PLANS = [
  {
    id: 'individual-basic',
    name: 'Basic',
    description: 'Perfect for personal use',
    price_monthly: 9,
    price_yearly: 90,
    features: [
      'Upload up to 50 receipts per month',
      'Basic categorization',
      'Monthly reports',
      'Email support',
      'Mobile app access'
    ],
    popular: false
  },
  {
    id: 'individual-pro',
    name: 'Pro',
    description: 'For power users',
    price_monthly: 19,
    price_yearly: 190,
    features: [
      'Upload up to 200 receipts per month',
      'Advanced categorization',
      'Custom categories',
      'Detailed analytics',
      'Export to CSV/PDF',
      'Priority support',
      'Receipt scanning'
    ],
    popular: true
  },
  {
    id: 'individual-premium',
    name: 'Premium',
    description: 'Complete personal solution',
    price_monthly: 29,
    price_yearly: 290,
    features: [
      'Unlimited receipts',
      'AI-powered insights',
      'Tax preparation tools',
      'Multi-account sync',
      'Custom reports',
      'API access',
      'Phone support'
    ],
    popular: false
  }
];

const IndividualPricing = () => {
  const navigate = useNavigate();
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("monthly");
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check authentication state using your existing Supabase setup
  useEffect(() => {
    const checkAuth = async () => {
  try {
    
    
    // Get current session
    const { data: { session }, error: sessionError } = await supabase.auth.getSession();
    
    if (sessionError) {
      console.error('Session error:', sessionError);
      setIsLoggedIn(false);
      setLoading(false);
      return;
    }

    if (session?.user) {
      
      setIsLoggedIn(true);
      
      // ✅ FIXED: Use 'user_profiles' instead of 'profiles'
      const { data: profile, error: profileError } = await supabase
        .from('user_profiles')  // Changed from 'profiles'
        .select('*')
        .eq('id', session.user.id)
        .single();
        
      if (profile) {
        
        setUserProfile(profile);
      } else if (profileError) {
        console.error('Profile error:', profileError);
      }
    } else {
      
      setIsLoggedIn(false);
    }
  } catch (error) {
    console.error('Auth check error:', error);
    setIsLoggedIn(false);
  } finally {
    setLoading(false);
  }
};


    checkAuth();

    // Listen for auth state changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      
      if (session?.user) {
        setIsLoggedIn(true);
      } else {
        setIsLoggedIn(false);
        setUserProfile(null);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const handlePlanSelect = async (plan: any) => {
    setSelectedPlan(plan.id);
    localStorage.setItem('selectedPlan', JSON.stringify({
      planId: plan.id,
      planName: plan.name,
      planType: 'individual',
      price: billingCycle === "monthly" ? plan.price_monthly : plan.price_yearly,
      billingCycle
    }));
    
    // Navigate based on auth state
    if (isLoggedIn) {
      navigate('/dashboard');
    } else {
      navigate('/signup');
    }
  };

  const PlanCard = ({ plan }: { plan: any }) => (
    <Card className={`relative h-full transition-all duration-300 hover:shadow-xl ${
      plan.popular 
        ? 'border-2 border-purple-500 shadow-2xl scale-105 bg-gradient-to-b from-white to-purple-50' 
        : 'border border-gray-200 hover:border-blue-300 bg-white'
    }`}>
      {plan.popular && (
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-20">
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg border-2 border-white flex items-center">
            <Star className="w-4 h-4 mr-1 fill-current" />
            MOST POPULAR
          </div>
        </div>
      )}
      
      <CardHeader className="text-center pb-2 pt-8">
        <CardTitle className="text-2xl font-bold text-gray-900">{plan.name}</CardTitle>
        <CardDescription className="text-gray-600 mt-2">{plan.description}</CardDescription>
      </CardHeader>
      
      <CardContent className="text-center pb-2">
        <div className="mb-6">
          <span className="text-4xl font-bold text-gray-900">
            ${billingCycle === "monthly" ? plan.price_monthly : plan.price_yearly}
          </span>
          <span className="text-gray-600 ml-2">/{billingCycle}</span>
          {billingCycle === "yearly" && (
            <div className="text-green-600 font-semibold mt-2 text-sm flex items-center justify-center">
              <Zap className="w-4 h-4 mr-1" />
              Save ${(plan.price_monthly * 12) - plan.price_yearly}/year
            </div>
          )}
        </div>
        
        <div className="space-y-3 text-left">
          {plan.features.map((feature: string, idx: number) => (
            <div key={idx} className="flex items-start space-x-3">
              <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
              <span className="text-gray-700 text-sm">{feature}</span>
            </div>
          ))}
        </div>
      </CardContent>
      
      <CardFooter className="pt-6">
        <Button
          onClick={() => handlePlanSelect(plan)}
          disabled={selectedPlan === plan.id}
          className={`w-full py-3 transition-all duration-200 ${
            plan.popular
              ? 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-lg'
              : 'bg-gray-900 hover:bg-gray-800 text-white'
          }`}
        >
          {selectedPlan === plan.id ? (
            <>Processing... <ArrowRight className="w-4 h-4 ml-2" /></>
          ) : (
            <>
              Select Plan
              <ArrowRight className="w-4 h-4 ml-2" />
            </>
          )}
        </Button>
      </CardFooter>
    </Card>
  );

  // Show loading while checking auth
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 relative overflow-hidden">
      {/* Enhanced Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 via-purple-600/5 to-pink-600/5" />
      <div className="absolute top-0 left-0 w-full h-full bg-grid-pattern opacity-5" />
      
      {/* Top Navigation */}
      <div className="relative z-20 p-6 flex justify-between items-center">
        <Button
          onClick={() => navigate('/')}
          variant="outline"
          className="shadow-lg backdrop-blur-sm bg-white/70 hover:bg-white/90 border-white/20"
        >
          <Home className="w-4 h-4 mr-2" />
          Home
        </Button>
        
        {/* Show Sign Up button only if NOT logged in */}
        {!isLoggedIn && (
          <Button
            onClick={() => navigate('/signup')}
            className="shadow-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white border-0"
          >
            <UserPlus className="w-4 h-4 mr-2" />
            Sign Up
          </Button>
        )}
        
        {/* Show user info if logged in */}
        {isLoggedIn && (
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-gray-700">
              <User className="w-4 h-4" />
              <span>Welcome, {userProfile?.name || 'User'}</span>
            </div>
            <Button
              onClick={() => navigate('/dashboard')}
              className="shadow-lg bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white border-0"
            >
              Go to Dashboard
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        )}
      </div>
      
      {/* Header */}
      <div className="relative z-10 text-center py-16 px-6">
        <h1 className="text-5xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 bg-clip-text text-transparent mb-6">
          Individual Plans
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Perfect pricing plans for individuals and personal use.
        </p>
      </div>
      
      {/* Billing Toggle */}
      <div className="relative z-10 flex justify-center mb-12">
        <div className="bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-lg border border-white/20">
          <Button
            onClick={() => setBillingCycle("monthly")}
            variant={billingCycle === "monthly" ? "default" : "ghost"}
            className="rounded-full px-6 py-2"
          >
            Monthly
          </Button>
          <Button
            onClick={() => setBillingCycle("yearly")}
            variant={billingCycle === "yearly" ? "default" : "ghost"}
            className="rounded-full px-6 py-2 ml-2"
          >
            Yearly
            <span className="ml-2 text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
              Save 20%
            </span>
          </Button>
        </div>
      </div>
      
      {/* Plans */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20">
        <div className="grid md:grid-cols-3 gap-8 mt-12">
          {INDIVIDUAL_PLANS.map(plan => (
            <div key={plan.id} className="relative pt-6">
              <PlanCard plan={plan} />
            </div>
          ))}
        </div>
      </div>
      
      {/* Debug Info */}
      <div className="fixed bottom-4 left-4 bg-black text-white p-2 rounded text-xs opacity-50 z-50">
        Auth: {isLoggedIn ? 'Logged In' : 'Not Logged In'} | User: {userProfile?.name || 'None'}
      </div>
    </div>
  );
};

export default IndividualPricing;
