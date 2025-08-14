import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useNavigate, useLocation } from "react-router-dom";
import { supabase } from "@/lib/supabase";
import { 
  Menu, 
  X, 
  User, 
  LogOut, 
  BarChart3, 
  Settings,
  ArrowRight, 
  Play, 
  Star, 
  Users, 
  Shield,
  Zap,
  FileText,
  TrendingUp,
  CheckCircle,
  DollarSign
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import heroImage from "@/assets/hero-bg.jpg";

const Home = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState("");
  const [userType, setUserType] = useState<string>("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);
  const [profileCache, setProfileCache] = useState<any>(null);

  useEffect(() => {
    // Remove delay and start auth check immediately
    checkAuth();
    
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    
    // Handle scroll to section if coming from another page
    const state = location.state as { scrollTo?: string };
    if (state?.scrollTo) {
      setTimeout(() => {
        const element = document.getElementById(state.scrollTo);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
    
    // Listen for auth state changes with better error handling
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        
        
        if (event === 'SIGNED_IN' && session) {
          setIsLoggedIn(true);
          // Only fetch profile if not cached
          if (!profileCache) {
            await fetchUserProfile(session.user.id);
          } else {
            setUserName(profileCache.name);
            setUserType(profileCache.user_type);
          }
        } else if (event === 'SIGNED_OUT') {
          setIsLoggedIn(false);
          setUserName("");
          setUserType("");
          setProfileCache(null);
        } else if (event === 'TOKEN_REFRESHED' && session) {
          // Don't refetch profile on token refresh if we have it cached
          setIsLoggedIn(true);
          if (profileCache) {
            setUserName(profileCache.name);
            setUserType(profileCache.user_type);
          }
        }
        setAuthLoading(false);
      }
    );

    return () => {
      window.removeEventListener('scroll', handleScroll);
      subscription.unsubscribe();
    };
  }, [location, profileCache]);

  // Optimized auth check without delay
  const checkAuth = async () => {
    try {
      
      
      const { data: { session }, error: sessionError } = await supabase.auth.getSession();
      
      if (sessionError) {
        console.error('Session error:', sessionError);
        setIsLoggedIn(false);
        setAuthLoading(false);
        return;
      }
      
      if (session && session.user) {
        
        setIsLoggedIn(true);
        
        // Check if profile is cached first
        if (profileCache) {
          setUserName(profileCache.name);
          setUserType(profileCache.user_type);
          setAuthLoading(false);
        } else {
          await fetchUserProfile(session.user.id);
        }
      } else {
        
        setIsLoggedIn(false);
        setUserName("");
        setUserType("");
        setAuthLoading(false);
      }
    } catch (error) {
      console.error('Error checking auth:', error);
      setIsLoggedIn(false);
      setAuthLoading(false);
    }
  };

  // Cache profile data to avoid redundant fetches
  const fetchUserProfile = async (userId: string) => {
    try {
      
      const { data: profile, error } = await supabase
        .from('user_profiles')
        .select('name, user_type')
        .eq('id', userId)
        .single();
      
      if (error) {
        console.error('Profile fetch error:', error);
        setAuthLoading(false);
        return;
      }
      
      if (profile) {
        
        const profileData = {
          name: profile.name || 'User',
          user_type: profile.user_type || ''
        };
        setUserName(profileData.name);
        setUserType(profileData.user_type);
        setProfileCache(profileData); // Cache the profile
      }
    } catch (error) {
      console.error('Error fetching user profile:', error);
    } finally {
      setAuthLoading(false);
    }
  };

  const handleSignOut = async () => {
    try {
      
      
      // Clear state immediately
      setIsLoggedIn(false);
      setUserName("");
      setUserType("");
      setProfileCache(null);
      
      const { error } = await supabase.auth.signOut();
      
      if (error) {
        console.error('Supabase signOut error:', error);
      }
      
      localStorage.clear();
      sessionStorage.clear();
      
      navigate('/', { replace: true });
      
      // Smaller delay for reload
      setTimeout(() => {
        window.location.reload();
      }, 50);
      
    } catch (error) {
      console.error('Error during sign out:', error);
      localStorage.clear();
      setIsLoggedIn(false);
      setUserName("");
      setUserType("");
      setProfileCache(null);
      navigate('/', { replace: true });
      window.location.reload();
    }
  };

  const handleDashboard = () => {
    
    if (userType === 'individual') {
      navigate('/dashboard/personal');
    } else if (userType === 'business') {
      navigate('/dashboard/business');
    } else {
      navigate('/dashboard');
    }
  };

  const handlePricingNavigation = () => {
    
    if (userType === 'individual') {
      navigate('/plans/personal');
    } else if (userType === 'business') {
      navigate('/plans/business');
    } else {
      navigate('/plans');
    }
  };

  const handleGetStarted = () => {
    if (isLoggedIn) {
      handleDashboard();
    } else {
      navigate('/signup');
    }
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  const handleSeeDemo = () => {
    const featuresSection = document.getElementById('features');
    if (featuresSection) {
      featuresSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Improved loading state - only show for very short time
  if (authLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
          <p className="text-gray-600 text-sm">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-white/95 backdrop-blur-md border-b border-gray-200/50 shadow-lg' 
          : 'bg-transparent'
      }`}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div 
              className="flex items-center cursor-pointer group"
              onClick={() => navigate('/')}
            >
              <div className="relative">
                <span className={`text-2xl font-bold transition-colors duration-300 ${
                  scrolled ? 'text-blue-600' : 'text-white'
                } group-hover:scale-105 transform transition-transform`}>
                  FinFriend
                </span>
                <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 group-hover:w-full transition-all duration-300" />
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <button
                onClick={() => scrollToSection('features')}
                className={`relative px-3 py-2 transition-colors duration-300 group ${
                  scrolled ? 'text-gray-600 hover:text-gray-900' : 'text-white/90 hover:text-white'
                }`}
              >
                Features
                <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 group-hover:w-full transition-all duration-300" />
              </button>
              <button
                onClick={handlePricingNavigation}
                className={`relative px-3 py-2 transition-colors duration-300 group ${
                  scrolled ? 'text-gray-600 hover:text-gray-900' : 'text-white/90 hover:text-white'
                }`}
              >
                Pricing
                <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 group-hover:w-full transition-all duration-300" />
              </button>
              {isLoggedIn && (
                <button
                  onClick={handleDashboard}
                  className={`relative px-3 py-2 transition-colors duration-300 group ${
                    scrolled ? 'text-gray-600 hover:text-gray-900' : 'text-white/90 hover:text-white'
                  }`}
                >
                  <BarChart3 className="inline w-4 h-4 mr-1" />
                  Dashboard
                  <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 group-hover:w-full transition-all duration-300" />
                </button>
              )}
            </nav>

            {/* Auth Buttons - Desktop */}
            <div className="hidden md:flex items-center space-x-4">
              {isLoggedIn ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button 
                      variant="ghost" 
                      className={`group flex items-center gap-2 ${
                        scrolled ? 'hover:bg-gray-100' : 'hover:bg-white/10 text-white'
                      }`}
                    >
                      <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center">
                        <User className="w-4 h-4 text-white" />
                      </div>
                      <span className="hidden sm:inline font-medium">
                        {userName}
                      </span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <div className="px-3 py-2 text-sm text-gray-500">
                      {userType === 'business' ? 'Business Account' : 'Personal Account'}
                    </div>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => navigate('/dashboard')}>
                      <User className="w-4 h-4 mr-2" />
                      My Profile
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={handleDashboard}>
                      <BarChart3 className="w-4 h-4 mr-2" />
                      Financial Dashboard
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={handlePricingNavigation}>
                      <span className="w-4 h-4 mr-2">💳</span>
                      Pricing Plans
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleSignOut} className="text-red-600">
                      <LogOut className="w-4 h-4 mr-2" />
                      Sign Out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <>
                  <Button
                    onClick={() => navigate('/login')}
                    variant="ghost"
                    className={`transition-colors duration-300 ${
                      scrolled 
                        ? 'text-gray-600 hover:text-gray-900 hover:bg-gray-100' 
                        : 'text-white hover:bg-white/10'
                    }`}
                  >
                    Sign In
                  </Button>
                  <Button
                    onClick={() => navigate('/signup')}
                    className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white border-0 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300"
                  >
                    Get Started
                  </Button>
                </>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`md:hidden p-2 rounded-lg transition-colors duration-300 ${
                scrolled ? 'text-gray-600 hover:bg-gray-100' : 'text-white hover:bg-white/10'
              }`}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden absolute top-full left-0 right-0 bg-white/95 backdrop-blur-md border-b border-gray-200/50 shadow-lg">
              <div className="px-4 py-6 space-y-4">
                <button
                  onClick={() => scrollToSection('features')}
                  className="block w-full text-left px-3 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors"
                >
                  Features
                </button>
                <button
                  onClick={() => {
                    handlePricingNavigation();
                    setMobileMenuOpen(false);
                  }}
                  className="block w-full text-left px-3 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors"
                >
                  Pricing
                </button>
                {isLoggedIn && (
                  <>
                    <button
                      onClick={() => {
                        navigate('/dashboard');
                        setMobileMenuOpen(false);
                      }}
                      className="block w-full text-left px-3 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors"
                    >
                      My Profile
                    </button>
                    <button
                      onClick={() => {
                        handleDashboard();
                        setMobileMenuOpen(false);
                      }}
                      className="block w-full text-left px-3 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors"
                    >
                      Financial Dashboard
                    </button>
                  </>
                )}
                <div className="border-t border-gray-200 pt-4">
                  {isLoggedIn ? (
                    <>
                      <div className="px-3 py-2 text-sm text-gray-500 mb-2">
                        Welcome, {userName}
                      </div>
                      <Button
                        onClick={() => {
                          handleSignOut();
                          setMobileMenuOpen(false);
                        }}
                        variant="outline"
                        className="w-full text-red-600 border-red-200 hover:bg-red-50"
                      >
                        Sign Out
                      </Button>
                    </>
                  ) : (
                    <div className="space-y-2">
                      <Button
                        onClick={() => {
                          navigate('/login');
                          setMobileMenuOpen(false);
                        }}
                        variant="outline"
                        className="w-full"
                      >
                        Sign In
                      </Button>
                      <Button
                        onClick={() => {
                          navigate('/signup');
                          setMobileMenuOpen(false);
                        }}
                        className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                      >
                        Get Started
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* ... rest of your existing JSX remains the same ... */}
        {/* I'm keeping the existing hero, features and footer sections unchanged */}
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-20000 ease-linear hover:scale-105"
            style={{ 
              backgroundImage: `url(${heroImage})`,
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/70 via-purple-900/60 to-black/80" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        </div>
        
        {/* Content */}
        <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-blue-500/20 backdrop-blur-sm border border-blue-400/30 rounded-full px-4 py-2 mb-8 animate-fade-in">
            <Star className="w-4 h-4 text-blue-400" />
            <span className="text-blue-100 text-sm font-medium">Trusted by 10,000+ users</span>
          </div>

          {/* Dynamic Heading based on auth state */}
          {isLoggedIn ? (
            <>
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight animate-slide-up">
                Welcome back,
                <br />
                <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-green-400 bg-clip-text text-transparent animate-gradient">
                  {userName}!
                </span>
              </h1>
              
              <p className="text-xl sm:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto leading-relaxed animate-slide-up animation-delay-200">
                Ready to check your {userType === 'business' ? 'business' : 'personal'} finances?
                <br />
                <br />
                Your dashboard is waiting for you.
              </p>
            </>
          ) : (
            <>
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight animate-slide-up">
                Money Made
                <br />
                <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-green-400 bg-clip-text text-transparent animate-gradient">
                  Simple
                </span>
              </h1>
              
              <p className="text-xl sm:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto leading-relaxed animate-slide-up animation-delay-200">
                No confusing accounting terms. No complicated dashboards.
                <br />
                <br />
                Just see where your money comes from, where it goes, and what you have left.
                <br />
                <br />
                <span className="text-blue-300 font-medium">That's it.</span>
              </p>
            </>
          )}
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 animate-slide-up animation-delay-400">
            <Button
              onClick={handleGetStarted}
              size="lg"
              className="group text-lg px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white border-0 shadow-2xl hover:shadow-blue-500/25 transition-all duration-300 transform hover:-translate-y-1"
            >
              {isLoggedIn ? 'Go to Dashboard' : 'Start Tracking Your Money'}
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              onClick={handleSeeDemo}
              variant="outline"
              size="lg"
              className="group text-lg px-8 py-4 border-2 border-white/30 text-white hover:bg-white/10 backdrop-blur-sm transition-all duration-300 transform hover:-translate-y-1"
            >
              <Play className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
              See How Easy It Is
            </Button>
          </div>
          
          {/* Feature Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center animate-slide-up animation-delay-600">
            <div className="group p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all duration-300 transform hover:-translate-y-1">
              <div className="text-3xl mb-3 group-hover:scale-110 transition-transform">📝</div>
              <div className="font-semibold text-white mb-2">No confusing jargon</div>
              <div className="text-sm text-gray-300">Simple language only</div>
            </div>
            <div className="group p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all duration-300 transform hover:-translate-y-1">
              <div className="text-3xl mb-3 group-hover:scale-110 transition-transform">👥</div>
              <div className="font-semibold text-white mb-2">Anyone can understand</div>
              <div className="text-sm text-gray-300">Made for real people</div>
            </div>
            <div className="group p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all duration-300 transform hover:-translate-y-1">
              <div className="text-3xl mb-3 group-hover:scale-110 transition-transform">⚡</div>
              <div className="font-semibold text-white mb-2">Works instantly</div>
              <div className="text-sm text-gray-300">Start in 2 minutes</div>
            </div>
          </div>

          {/* Trust Indicators - Only show for non-logged in users */}
          {!isLoggedIn && (
            <div className="mt-12 animate-slide-up animation-delay-800">
              <div className="flex flex-wrap items-center justify-center gap-8 text-gray-400 text-sm mb-6">
                <div className="flex items-center gap-2 bg-green-500/20 px-3 py-1 rounded-full">
                  <span className="text-green-400">✓</span>
                  14-day free trial
                </div>
                <div className="flex items-center gap-2 bg-green-500/20 px-3 py-1 rounded-full">
                  <span className="text-green-400">✓</span>
                  No credit card required
                </div>
                <div className="flex items-center gap-2 bg-green-500/20 px-3 py-1 rounded-full">
                  <span className="text-green-400">✓</span>
                  Cancel anytime
                </div>
              </div>
              <div className="flex items-center justify-center gap-6 text-gray-500 text-xs">
                <div className="flex items-center gap-1">
                  <Shield className="w-4 h-4" />
                  Bank-level security
                </div>
                <div className="flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  10,000+ happy users
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Everything you need to understand your money
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We take the complexity out of personal finance and make it simple for everyone
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <Card className="group border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <FileText className="w-8 h-8 text-blue-600" />
                </div>
                <CardTitle className="text-xl font-bold">Upload Your Receipts</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-center">
                  Just take a photo of your receipts. We'll automatically figure out what it is and where your money went.
                </p>
              </CardContent>
            </Card>

            <Card className="group border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <TrendingUp className="w-8 h-8 text-green-600" />
                </div>
                <CardTitle className="text-xl font-bold">See Your Money Flow</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-center">
                  Simple charts show you where your money comes from and where it goes. No complicated graphs.
                </p>
              </CardContent>
            </Card>

            <Card className="group border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <CheckCircle className="w-8 h-8 text-purple-600" />
                </div>
                <CardTitle className="text-xl font-bold">Get Email Updates</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-center">
                  Every week or month, we'll email you a simple summary. No confusing financial terms.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="text-center">
            <Button 
              onClick={handleGetStarted}
              size="lg" 
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
            >
              {isLoggedIn ? 'Go to Dashboard' : 'Try It Free for 14 Days'}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">FinFriend</h3>
              <p className="text-gray-400">
                Making personal finance simple for everyone.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-gray-400">
                <li><button onClick={() => scrollToSection('features')} className="hover:text-white transition-colors">Features</button></li>
                <li><button onClick={handlePricingNavigation} className="hover:text-white transition-colors">Pricing</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 FinFriend. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
