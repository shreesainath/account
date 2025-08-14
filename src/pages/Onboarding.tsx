import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/lib/supabase";
import { Building, User, TrendingUp, Heart, Loader } from "lucide-react";

const Onboarding = () => {
  const [experience, setExperience] = useState("");
  const [userType, setUserType] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleContinue = async () => {
    setLoading(true);
    
    try {
      // ✅ Get current user session
      const { data: { session }, error: sessionError } = await supabase.auth.getSession();
      
      if (sessionError || !session) {
        console.error('No valid session found:', sessionError);
        navigate('/login');
        return;
      }

      // ✅ Extract all required fields from session
      const userEmail = session.user.email;
      const userName = session.user.user_metadata?.name || userEmail?.split('@')[0] || 'User';

      

      // ✅ Complete upsert with all required fields to fix RLS and NOT NULL errors
      const { error: profileError } = await supabase
        .from('user_profiles')
        .upsert({
          id: session.user.id, // ✅ Maps to auth.uid() for RLS policies
          name: userName,
          email: userEmail, // ✅ Fixes NOT NULL constraint error
          user_type: userType, // ✅ From onboarding selection (not signup)
          experience_level: experience, // ✅ From onboarding selection
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        }, {
          onConflict: 'id',
          
        });

      if (profileError) {
        console.error('Error updating profile:', profileError);
        throw profileError;
      }

     

      // ✅ Save to localStorage for quick access
      localStorage.setItem("experienceLevel", experience);
      localStorage.setItem("userType", userType);
      
      // ✅ Navigate based on onboarding user type selection
      navigate(userType === "individual" ? "/individual-dashboard" : "/business-dashboard");
      
    } catch (error) {
      console.error('Error during onboarding:', error);
      alert('Failed to complete onboarding. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 relative overflow-hidden">
      {/* Enhanced Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 via-purple-600/5 to-pink-600/5" />
      <div className="absolute top-0 left-0 w-full h-full bg-grid-pattern opacity-5" />
      
      <div className="relative z-10 flex items-center justify-center min-h-screen p-6">
        <Card className="w-full max-w-2xl shadow-2xl backdrop-blur-xl bg-white/80 border-0">
          <CardHeader className="text-center pb-8">
            <CardTitle className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Welcome! Let's get started
            </CardTitle>
            <CardDescription className="text-lg text-gray-600 mt-4">
              Tell us about yourself so we can create the perfect financial dashboard for you
            </CardDescription>
          </CardHeader>
          
          <CardContent className="space-y-8">
            {/* ✅ User Type Selection - PRIMARY CHOICE (not from signup) */}
            <div className="space-y-6">
              <Label className="text-xl font-bold text-gray-800 flex items-center gap-3">
                <User className="w-6 h-6 text-blue-600" />
                What brings you here today?
              </Label>
              <RadioGroup 
                value={userType} 
                onValueChange={setUserType}
                className="grid grid-cols-1 gap-4"
                disabled={loading}
              >
                {/* Individual Option */}
                <div className={`group flex items-center space-x-4 p-6 border-2 rounded-xl transition-all duration-300 cursor-pointer hover:shadow-lg hover:scale-[1.02] ${
                  userType === "individual" 
                    ? 'border-pink-500 bg-gradient-to-r from-pink-50 to-purple-50 shadow-lg scale-[1.02]' 
                    : 'border-gray-200 hover:border-pink-300 hover:bg-pink-50'
                } ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}>
                  <RadioGroupItem value="individual" id="individual" className="mt-1" disabled={loading} />
                  <div className="flex items-center space-x-4 flex-1">
                    <div className="p-3 bg-pink-100 rounded-full group-hover:bg-pink-200 transition-colors duration-300">
                      <Heart className="w-8 h-8 text-pink-600" />
                    </div>
                    <Label htmlFor="individual" className="flex-1 cursor-pointer">
                      <div className="font-bold text-gray-900 text-xl mb-1">Personal Finances</div>
                      <div className="text-gray-600 text-sm leading-relaxed">
                        Track your personal expenses, income, and savings goals. Perfect for managing household budgets, personal spending, and individual financial planning.
                      </div>
                      <div className="mt-2 flex flex-wrap gap-2">
                        <span className="text-xs bg-pink-100 text-pink-700 px-2 py-1 rounded-full">Personal Budget</span>
                        <span className="text-xs bg-pink-100 text-pink-700 px-2 py-1 rounded-full">Expense Tracking</span>
                        <span className="text-xs bg-pink-100 text-pink-700 px-2 py-1 rounded-full">Savings Goals</span>
                        <span className="text-xs bg-pink-100 text-pink-700 px-2 py-1 rounded-full">OCR Receipt Scanning</span>
                      </div>
                    </Label>
                  </div>
                </div>
                
                {/* Business Option */}
                <div className={`group flex items-center space-x-4 p-6 border-2 rounded-xl transition-all duration-300 cursor-pointer hover:shadow-lg hover:scale-[1.02] ${
                  userType === "business" 
                    ? 'border-indigo-500 bg-gradient-to-r from-indigo-50 to-blue-50 shadow-lg scale-[1.02]' 
                    : 'border-gray-200 hover:border-indigo-300 hover:bg-indigo-50'
                } ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}>
                  <RadioGroupItem value="business" id="business" className="mt-1" disabled={loading} />
                  <div className="flex items-center space-x-4 flex-1">
                    <div className="p-3 bg-indigo-100 rounded-full group-hover:bg-indigo-200 transition-colors duration-300">
                      <Building className="w-8 h-8 text-indigo-600" />
                    </div>
                    <Label htmlFor="business" className="flex-1 cursor-pointer">
                      <div className="font-bold text-gray-900 text-xl mb-1">Business Finances</div>
                      <div className="text-gray-600 text-sm leading-relaxed">
                        Manage your business revenue, expenses, and financial operations. Ideal for small businesses, freelancers, and entrepreneurs tracking business performance.
                      </div>
                      <div className="mt-2 flex flex-wrap gap-2">
                        <span className="text-xs bg-indigo-100 text-indigo-700 px-2 py-1 rounded-full">Revenue Tracking</span>
                        <span className="text-xs bg-indigo-100 text-indigo-700 px-2 py-1 rounded-full">Business Expenses</span>
                        <span className="text-xs bg-indigo-100 text-indigo-700 px-2 py-1 rounded-full">Profit Analysis</span>
                        <span className="text-xs bg-indigo-100 text-indigo-700 px-2 py-1 rounded-full">Invoice OCR</span>
                      </div>
                    </Label>
                  </div>
                </div>
              </RadioGroup>
            </div>

            {/* Experience Level Selection - Only show if userType is selected */}
            {userType && (
              <div className="space-y-6 animate-fadeIn">
                <Label className="text-lg font-semibold text-gray-800 flex items-center gap-3">
                  <TrendingUp className="w-5 h-5 text-purple-600" />
                  What's your experience with {userType === "individual" ? "personal" : "business"} finances?
                </Label>
                <RadioGroup 
                  value={experience} 
                  onValueChange={setExperience}
                  className="grid grid-cols-1 gap-3"
                  disabled={loading}
                >
                  <div className={`flex items-center space-x-4 p-4 border-2 rounded-lg transition-all duration-300 cursor-pointer hover:shadow-md ${
                    experience === "beginner" 
                      ? 'border-green-500 bg-green-50' 
                      : 'border-gray-200 hover:border-green-300'
                  } ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}>
                    <RadioGroupItem value="beginner" id="beginner" disabled={loading} />
                    <Label htmlFor="beginner" className="flex-1 cursor-pointer">
                      <div className="font-semibold text-gray-900">🌱 Beginner</div>
                      <div className="text-sm text-gray-600">
                        {userType === "individual" 
                          ? "I'm just starting to track my personal spending and want simple, clear guidance."
                          : "I'm new to business finance and need help understanding revenue, expenses, and profits."
                        }
                      </div>
                    </Label>
                  </div>
                  
                  <div className={`flex items-center space-x-4 p-4 border-2 rounded-lg transition-all duration-300 cursor-pointer hover:shadow-md ${
                    experience === "intermediate" 
                      ? 'border-yellow-500 bg-yellow-50' 
                      : 'border-gray-200 hover:border-yellow-300'
                  } ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}>
                    <RadioGroupItem value="intermediate" id="intermediate" disabled={loading} />
                    <Label htmlFor="intermediate" className="flex-1 cursor-pointer">
                      <div className="font-semibold text-gray-900">📈 Intermediate</div>
                      <div className="text-sm text-gray-600">
                        {userType === "individual"
                          ? "I understand basic budgeting but want better tools and insights for my money."
                          : "I know the basics of business finance but want more detailed tracking and analysis."
                        }
                      </div>
                    </Label>
                  </div>
                  
                  <div className={`flex items-center space-x-4 p-4 border-2 rounded-lg transition-all duration-300 cursor-pointer hover:shadow-md ${
                    experience === "advanced" 
                      ? 'border-purple-500 bg-purple-50' 
                      : 'border-gray-200 hover:border-purple-300'
                  } ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}>
                    <RadioGroupItem value="advanced" id="advanced" disabled={loading} />
                    <Label htmlFor="advanced" className="flex-1 cursor-pointer">
                      <div className="font-semibold text-gray-900">🎯 Advanced</div>
                      <div className="text-sm text-gray-600">
                        {userType === "individual"
                          ? "I'm comfortable with financial terms and want detailed analytics and reporting."
                          : "I'm experienced with business finance and want professional-grade tools and terminology."
                        }
                      </div>
                    </Label>
                  </div>
                </RadioGroup>
              </div>
            )}

            {/* Enhanced Continue Button */}
            <div className="pt-4">
              <Button
                onClick={handleContinue}
                disabled={!experience || !userType || loading}
                className={`w-full py-4 text-lg font-semibold shadow-xl hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 ${
                  userType === "individual" 
                    ? "bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700" 
                    : "bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700"
                } text-white`}
              >
                {loading ? (
                  <div className="flex items-center gap-2">
                    <Loader className="w-5 h-5 animate-spin" />
                    Setting up your dashboard...
                  </div>
                ) : !userType ? (
                  "Choose your path above to continue"
                ) : !experience ? (
                  "Select your experience level to continue"
                ) : (
                  <>
                    {userType === "individual" ? "🎉 " : "🚀 "}
                    Start My {userType === "individual" ? "Personal" : "Business"} Dashboard
                  </>
                )}
              </Button>

              {userType && experience && !loading && (
                <p className="text-center text-sm text-gray-500 mt-3">
                  You'll be taken to your personalized {userType} dashboard with {experience}-level features and OCR receipt scanning
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.4s ease-out;
        }
      `}</style>
    </div>
  );
};

export default Onboarding;
