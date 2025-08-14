import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Pricing from "./pages/Pricing";
import Onboarding from "./pages/Onboarding";
import IndividualDashboard from "./pages/IndividualDashboard";
import BusinessDashboard from "./pages/BusinessDashboard";
import IndividualPricing from "./pages/IndividualPricing";
import BusinessPricing from "./pages/BusinessPricing";
import UserDashboard from "./pages/UserDashboard";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* Main Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/onboarding" element={<Onboarding />} />
          
          {/* Pricing Routes - New Structure */}
          <Route path="/plans" element={<Pricing />} />
          <Route path="/plans/personal" element={<IndividualPricing />} />
          <Route path="/plans/business" element={<BusinessPricing />} />
          
          {/* Dashboard Routes - Fixed Structure */}
          <Route path="/dashboard" element={<UserDashboard />} />
          <Route path="/dashboard/personal" element={<IndividualDashboard />} />
          <Route path="/dashboard/business" element={<BusinessDashboard />} />
          
          {/* Legacy Routes - Keep for backward compatibility */}
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/individual-pricing" element={<IndividualPricing />} />
          <Route path="/business-pricing" element={<BusinessPricing />} />
          <Route path="/individual-dashboard" element={<IndividualDashboard />} />
          <Route path="/business-dashboard" element={<BusinessDashboard />} />
          <Route path="/user-dashboard" element={<UserDashboard />} />
          
          {/* 404 Catch-all route - Must be LAST */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
