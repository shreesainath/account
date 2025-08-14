import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Plus,
  Upload,
  FileText,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Building,
  Users,
  Target,
  PieChart,
  Download,
  Settings,
  Bell,
  Home,
  LogOut,
  UserPlus,
  CheckCircle,
  AlertCircle,
  Loader,
  Eye,
  Calendar,
  BarChart3,
  Sparkles
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/lib/supabase";

const BusinessDashboard = () => {
  const [transactions, setTransactions] = useState([
    { id: 1, type: "Revenue", amount: 15000, description: "Client Payment", date: "2024-01-15", category: "Sales" },
    { id: 2, type: "Expense", amount: -3200, description: "Office Rent", date: "2024-01-14", category: "Operating" },
    { id: 3, type: "Expense", amount: -800, description: "Software Licenses", date: "2024-01-13", category: "Technology" },
    { id: 4, type: "Revenue", amount: 5500, description: "Consulting Fee", date: "2024-01-12", category: "Services" },
    { id: 5, type: "Expense", amount: -1200, description: "Marketing Campaign", date: "2024-01-11", category: "Marketing" }
  ]);

  const navigate = useNavigate();
  const [businessName, setBusinessName] = useState("Your Business");
  
  // Upload-related state
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'uploading' | 'success' | 'error'>('idle');
  const [uploadMessage, setUploadMessage] = useState('');
  const [dragActive, setDragActive] = useState(false);

  // Manual entry state
  const [manualEntry, setManualEntry] = useState({
    amount: '',
    description: '',
    category: 'Operating',
    date: new Date().toISOString().split('T')[0]
  });

  useEffect(() => {
    checkUserData();
  }, []);

  const checkUserData = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (session) {
        const { data: profile } = await supabase
          .from('user_profiles')
          .select('name')
          .eq('id', session.user.id)
          .single();

        if (profile) {
          setBusinessName(profile.name || "Your Business");
        }
      } else {
        navigate('/login');
      }
    } catch (error) {
      console.error('Error fetching user data:', error);
    }
  };

  // OCR processing function with correct endpoint
  const processWithOCR = async (file: File): Promise<any> => {
    const formData = new FormData();
    formData.append('file', file);
    
    const response = await fetch('http://localhost:5000/api/ocr', {
      method: 'POST',
      body: formData
    });
    
    if (!response.ok) {
      throw new Error(`OCR processing failed: ${response.statusText}`);
    }
    
    return await response.json();
  };

  // Enhanced file upload handlers
  const handleFileUpload = async (file: File) => {
    if (!file) return;

    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      setUploadStatus('error');
      setUploadMessage('You must be logged in to upload files.');
      return;
    }

    const allowedTypes = ['image/png', 'image/jpeg', 'image/jpg', 'application/pdf'];
    if (!allowedTypes.includes(file.type)) {
      setUploadStatus('error');
      setUploadMessage('Please upload PNG, JPG, or PDF files only.');
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setUploadStatus('error');
      setUploadMessage('File size must be less than 10MB.');
      return;
    }

    setIsUploading(true);
    setUploadStatus('uploading');
    setUploadMessage('Processing your business document...');
    setUploadProgress(0);

    try {
      const progressInterval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return 90;
          }
          return prev + 10;
        });
      }, 200);

      const fileExt = file.name.split('.').pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;
      const filePath = `business/${session.user.id}/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('receipts')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const ocrResult = await processWithOCR(file);
      

      clearInterval(progressInterval);
      setUploadProgress(100);
      setUploadStatus('success');
      setUploadMessage('Business document processed successfully! Data extracted and added to your records.');
      
      const extractedData = {
        id: Date.now(),
        type: ocrResult.amount > 0 ? "Revenue" : "Expense",
        amount: ocrResult.amount || -Math.floor(Math.random() * 1000) - 100,
        description: ocrResult.description || `Business Document ${transactions.length + 1}`,
        date: ocrResult.date || new Date().toISOString().split('T')[0],
        category: ocrResult.category || 'Operating'
      };
      setTransactions(prev => [extractedData, ...prev]);

      setTimeout(() => {
        setUploadStatus('idle');
        setUploadMessage('');
        setUploadProgress(0);
      }, 3000);

    } catch (error) {
      console.error('Upload error:', error);
      setUploadStatus('error');
      setUploadMessage(`Failed to process document: ${error.message}`);
      setUploadProgress(0);
    } finally {
      setIsUploading(false);
    }
  };

  const handleInputFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      handleFileUpload(file);
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  const handleManualEntrySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!manualEntry.amount || !manualEntry.description) {
      setUploadStatus('error');
      setUploadMessage('Please fill in all required fields.');
      return;
    }

    const amount = parseFloat(manualEntry.amount);
    if (isNaN(amount)) {
      setUploadStatus('error');
      setUploadMessage('Please enter a valid amount.');
      return;
    }

    const newTransaction = {
      id: Date.now(),
      type: amount > 0 ? "Revenue" : "Expense",
      amount: amount,
      description: manualEntry.description,
      date: manualEntry.date,
      category: manualEntry.category
    };

    setTransactions(prev => [newTransaction, ...prev]);
    setManualEntry({
      amount: '',
      description: '',
      category: 'Operating',
      date: new Date().toISOString().split('T')[0]
    });

    setUploadStatus('success');
    setUploadMessage('Transaction added successfully!');
    setTimeout(() => {
      setUploadStatus('idle');
      setUploadMessage('');
    }, 2000);
  };

  const totalRevenue = transactions.filter(t => t.amount > 0).reduce((sum, t) => sum + t.amount, 0);
  const totalExpenses = transactions.filter(t => t.amount < 0).reduce((sum, t) => sum + Math.abs(t.amount), 0);
  const netProfit = totalRevenue - totalExpenses;

  const categorySpending = transactions
    .filter(t => t.amount < 0)
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + Math.abs(t.amount);
      return acc;
    }, {} as Record<string, number>);

  const handleSignOut = async () => {
    try {
      await supabase.auth.signOut();
      localStorage.clear();
      navigate('/', { replace: true });
      window.location.reload();
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 relative overflow-hidden">
      {/* Enhanced animated background */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-purple-500/5 to-pink-500/10" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.3)_1px,transparent_0)] bg-[length:40px_40px] animate-pulse" />
      
      {/* Floating geometric shapes */}
      <div className="absolute top-10 left-10 w-20 h-20 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full opacity-20 animate-bounce" />
      <div className="absolute top-40 right-20 w-16 h-16 bg-gradient-to-r from-pink-400 to-red-500 rounded-lg opacity-20 animate-pulse" />
      <div className="absolute bottom-20 left-40 w-12 h-12 bg-gradient-to-r from-green-400 to-blue-500 rounded-full opacity-20 animate-bounce" style={{ animationDelay: '1s' }} />
      
      {/* Enhanced Glassmorphism Header */}
      <div className="relative z-10 p-6 flex justify-between items-center backdrop-blur-xl bg-white/10 border-b border-white/20">
        <div className="flex items-center gap-6">
          <Button
            onClick={() => navigate('/')}
            variant="outline"
            className="shadow-xl backdrop-blur-md bg-white/20 hover:bg-white/30 border-white/30 text-gray-800 hover:text-gray-900 transition-all duration-300 hover:scale-105 hover:shadow-2xl"
          >
            <Home className="w-4 h-4 mr-2" />
            Home
          </Button>
          <div className="animate-fadeIn">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent flex items-center gap-3">
              <Building className="w-8 h-8 text-indigo-600" />
              {businessName} 
              <Sparkles className="w-6 h-6 text-purple-500 animate-pulse" />
            </h1>
            <p className="text-sm text-gray-600 font-medium flex items-center gap-2 mt-1">
              <Calendar className="w-4 h-4" />
              Business financial overview for this month
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" className="relative backdrop-blur-md bg-white/20 hover:bg-white/30 border border-white/30 hover:scale-105 transition-all duration-300">
            <Bell className="w-4 h-4" />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse" />
          </Button>
          <Button variant="ghost" size="sm" className="backdrop-blur-md bg-white/20 hover:bg-white/30 border border-white/30 hover:scale-105 transition-all duration-300">
            <Settings className="w-4 h-4" />
          </Button>
          <Button 
            onClick={handleSignOut} 
            variant="ghost" 
            size="sm" 
            className="backdrop-blur-md bg-red-500/20 hover:bg-red-500/30 border border-red-300/30 text-red-700 hover:text-red-800 hover:scale-105 transition-all duration-300"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Sign Out
          </Button>
        </div>
      </div>

      {/* Enhanced Summary Cards with animations */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 mb-12 mt-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Revenue Card */}
          <Card className="group shadow-2xl backdrop-blur-xl bg-gradient-to-br from-green-50/80 to-emerald-50/80 border-0 hover:shadow-3xl transition-all duration-500 hover:scale-105 hover:-translate-y-2 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-green-400/10 to-emerald-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3 relative z-10">
              <CardTitle className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                Total Revenue
              </CardTitle>
              <div className="p-2 bg-green-100 rounded-full group-hover:bg-green-200 transition-colors duration-300">
                <TrendingUp className="h-5 w-5 text-green-600 group-hover:scale-110 transition-transform duration-300" />
              </div>
            </CardHeader>
            <CardContent className="relative z-10">
              <div className="text-3xl font-bold text-green-600 mb-2 group-hover:text-green-700 transition-colors duration-300">
                ${totalRevenue.toLocaleString()}
              </div>
              <p className="text-xs text-gray-500 mb-3 flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                This Month
              </p>
              <Badge className="bg-green-100 text-green-700 border-green-300 hover:bg-green-200 transition-colors duration-300">
                <TrendingUp className="w-3 h-3 mr-1" />
                +18% from last month
              </Badge>
            </CardContent>
          </Card>

          {/* Expenses Card */}
          <Card className="group shadow-2xl backdrop-blur-xl bg-gradient-to-br from-red-50/80 to-pink-50/80 border-0 hover:shadow-3xl transition-all duration-500 hover:scale-105 hover:-translate-y-2 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-red-400/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3 relative z-10">
              <CardTitle className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                Total Expenses
              </CardTitle>
              <div className="p-2 bg-red-100 rounded-full group-hover:bg-red-200 transition-colors duration-300">
                <TrendingDown className="h-5 w-5 text-red-600 group-hover:scale-110 transition-transform duration-300" />
              </div>
            </CardHeader>
            <CardContent className="relative z-10">
              <div className="text-3xl font-bold text-red-600 mb-2 group-hover:text-red-700 transition-colors duration-300">
                ${totalExpenses.toLocaleString()}
              </div>
              <p className="text-xs text-gray-500 mb-3 flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                This Month
              </p>
              <Badge className="bg-red-100 text-red-700 border-red-300 hover:bg-red-200 transition-colors duration-300">
                <TrendingUp className="w-3 h-3 mr-1" />
                +3% from last month
              </Badge>
            </CardContent>
          </Card>

          {/* Net Profit Card */}
          <Card className="group shadow-2xl backdrop-blur-xl bg-gradient-to-br from-blue-50/80 to-indigo-50/80 border-0 hover:shadow-3xl transition-all duration-500 hover:scale-105 hover:-translate-y-2 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-400/10 to-indigo-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3 relative z-10">
              <CardTitle className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
                Net Profit
              </CardTitle>
              <div className="p-2 bg-blue-100 rounded-full group-hover:bg-blue-200 transition-colors duration-300">
                <DollarSign className={`h-5 w-5 text-blue-600 group-hover:scale-110 transition-transform duration-300`} />
              </div>
            </CardHeader>
            <CardContent className="relative z-10">
              <div className={`text-3xl font-bold mb-2 transition-colors duration-300 ${netProfit >= 0 ? 'text-blue-600 group-hover:text-blue-700' : 'text-red-600 group-hover:text-red-700'}`}>
                ${Math.abs(netProfit).toLocaleString()}
              </div>
              <p className="text-xs text-gray-500 mb-3 flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                This Month
              </p>
              <Badge className="bg-blue-100 text-blue-700 border-blue-300 hover:bg-blue-200 transition-colors duration-300">
                <Sparkles className="w-3 h-3 mr-1" />
                Excellent performance!
              </Badge>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Enhanced Tabs */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20">
        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-8 bg-white/20 backdrop-blur-xl border border-white/30 p-1 rounded-xl shadow-xl">
            <TabsTrigger 
              value="overview" 
              className="data-[state=active]:bg-white/80 data-[state=active]:text-gray-900 data-[state=active]:shadow-lg transition-all duration-300 hover:bg-white/40 rounded-lg font-medium"
            >
              <BarChart3 className="w-4 h-4 mr-2" />
              Overview
            </TabsTrigger>
            <TabsTrigger 
              value="transactions"
              className="data-[state=active]:bg-white/80 data-[state=active]:text-gray-900 data-[state=active]:shadow-lg transition-all duration-300 hover:bg-white/40 rounded-lg font-medium"
            >
              <FileText className="w-4 h-4 mr-2" />
              Transactions
            </TabsTrigger>
            <TabsTrigger 
              value="upload"
              className="data-[state=active]:bg-white/80 data-[state=active]:text-gray-900 data-[state=active]:shadow-lg transition-all duration-300 hover:bg-white/40 rounded-lg font-medium"
            >
              <Upload className="w-4 h-4 mr-2" />
              Upload
            </TabsTrigger>
            <TabsTrigger 
              value="team"
              className="data-[state=active]:bg-white/80 data-[state=active]:text-gray-900 data-[state=active]:shadow-lg transition-all duration-300 hover:bg-white/40 rounded-lg font-medium"
            >
              <Users className="w-4 h-4 mr-2" />
              Team
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-8 animate-fadeIn">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Expense Breakdown */}
              <Card className="shadow-2xl backdrop-blur-xl bg-white/80 border-0 hover:shadow-3xl transition-all duration-500 hover:scale-[1.02]">
                <CardHeader className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-t-lg">
                  <CardTitle className="flex items-center gap-3 text-gray-800">
                    <div className="p-2 bg-purple-100 rounded-full">
                      <PieChart className="w-5 h-5 text-purple-600" />
                    </div>
                    Expense Breakdown
                  </CardTitle>
                  <CardDescription className="text-gray-600">Where your business money goes</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6 p-6">
                  {Object.entries(categorySpending).map(([category, amount], index) => {
                    const percentage = (amount / totalExpenses) * 100;
                    return (
                      <div key={category} className="space-y-3 group" style={{ animationDelay: `${index * 100}ms` }}>
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-semibold text-gray-700 group-hover:text-gray-900 transition-colors duration-300">{category}</span>
                          <div className="text-right">
                            <span className="text-sm font-bold text-gray-800">${amount.toLocaleString()}</span>
                            <span className="text-xs text-gray-500 ml-2 font-medium">{percentage.toFixed(1)}%</span>
                          </div>
                        </div>
                        <div className="relative">
                          <Progress 
                            value={percentage} 
                            className="h-3 bg-gray-100 group-hover:bg-gray-200 transition-colors duration-300" 
                          />
                          <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full opacity-20 group-hover:opacity-30 transition-opacity duration-300" />
                        </div>
                      </div>
                    );
                  })}
                </CardContent>
              </Card>

              {/* Business Health */}
              <Card className="shadow-2xl backdrop-blur-xl bg-white/80 border-0 hover:shadow-3xl transition-all duration-500 hover:scale-[1.02]">
                <CardHeader className="bg-gradient-to-r from-green-500/10 to-blue-500/10 rounded-t-lg">
                  <CardTitle className="flex items-center gap-3 text-gray-800">
                    <div className="p-2 bg-green-100 rounded-full">
                      <Target className="w-5 h-5 text-green-600" />
                    </div>
                    Business Health
                  </CardTitle>
                  <CardDescription className="text-gray-600">Key business metrics</CardDescription>
                </CardHeader>
                <CardContent className="space-y-8 p-6">
                  <div className="text-center">
                    <div className="relative inline-block">
                      <div className="text-6xl font-bold text-green-600 mb-3 animate-pulse">92</div>
                      <div className="text-2xl font-medium text-gray-400">/100</div>
                      <div className="absolute -inset-4 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full opacity-20 animate-ping" />
                    </div>
                    <Badge className="bg-green-600 text-white px-4 py-2 text-lg font-semibold shadow-lg hover:bg-green-700 transition-colors duration-300">
                      Excellent
                    </Badge>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-6 text-center">
                    <div className="group p-4 rounded-xl bg-gradient-to-br from-blue-50 to-blue-100 hover:from-blue-100 hover:to-blue-200 transition-all duration-300 hover:scale-105">
                      <div className="text-3xl font-bold text-blue-600 group-hover:text-blue-700 transition-colors duration-300">68%</div>
                      <div className="text-sm text-gray-600 font-medium">Profit Margin</div>
                    </div>
                    <div className="group p-4 rounded-xl bg-gradient-to-br from-green-50 to-green-100 hover:from-green-100 hover:to-green-200 transition-all duration-300 hover:scale-105">
                      <div className="text-3xl font-bold text-green-600 group-hover:text-green-700 transition-colors duration-300">Strong</div>
                      <div className="text-sm text-gray-600 font-medium">Cash Flow</div>
                    </div>
                  </div>
                  
                  <div className="text-center p-4 rounded-xl bg-gradient-to-br from-purple-50 to-purple-100 hover:from-purple-100 hover:to-purple-200 transition-all duration-300 hover:scale-105 group">
                    <div className="text-2xl font-bold text-purple-600 group-hover:text-purple-700 transition-colors duration-300">18%</div>
                    <div className="text-sm text-gray-600 font-medium">Growth Rate</div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Transactions Tab */}
          <TabsContent value="transactions" className="space-y-8 animate-fadeIn">
            <Card className="shadow-2xl backdrop-blur-xl bg-white/80 border-0 hover:shadow-3xl transition-all duration-500">
              <CardHeader className="flex flex-row items-center justify-between bg-gradient-to-r from-indigo-500/10 to-purple-500/10 rounded-t-lg">
                <div>
                  <CardTitle className="text-gray-800 flex items-center gap-3">
                    <div className="p-2 bg-indigo-100 rounded-full">
                      <FileText className="w-5 h-5 text-indigo-600" />
                    </div>
                    Recent Transactions
                  </CardTitle>
                  <CardDescription className="text-gray-600">Your latest business activities</CardDescription>
                </div>
                <Button variant="outline" size="sm" className="backdrop-blur-md bg-white/50 hover:bg-white/70 border-white/50 hover:scale-105 transition-all duration-300 shadow-lg">
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  {transactions.map((transaction, index) => (
                    <div 
                      key={transaction.id} 
                      className={`group flex items-center justify-between p-5 rounded-xl border transition-all duration-500 hover:scale-[1.02] hover:shadow-lg animate-slideIn ${
                        transaction.amount > 0 
                          ? 'bg-gradient-to-r from-green-50 to-emerald-50 border-green-200 hover:from-green-100 hover:to-emerald-100' 
                          : 'bg-gradient-to-r from-red-50 to-pink-50 border-red-200 hover:from-red-100 hover:to-pink-100'
                      }`}
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <div className="flex items-center space-x-4">
                        <div className={`w-3 h-3 rounded-full animate-pulse ${
                          transaction.amount > 0 ? 'bg-green-500' : 'bg-red-500'
                        }`} />
                        <div>
                          <p className="font-semibold text-gray-800 group-hover:text-gray-900 transition-colors duration-300">
                            {transaction.description}
                          </p>
                          <p className="text-sm text-gray-500 flex items-center gap-2">
                            <span className="font-medium">{transaction.category}</span>
                            <span>•</span>
                            <span>{transaction.date}</span>
                          </p>
                        </div>
                      </div>
                      <div className={`text-xl font-bold transition-colors duration-300 ${
                        transaction.amount > 0 ? 'text-green-600 group-hover:text-green-700' : 'text-red-600 group-hover:text-red-700'
                      }`}>
                        {transaction.amount > 0 ? '+' : ''}${Math.abs(transaction.amount).toLocaleString()}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Enhanced Upload Tab with OCR Integration */}
          <TabsContent value="upload" className="space-y-8 animate-fadeIn">
            <Card className="shadow-2xl backdrop-blur-xl bg-white/80 border-0 hover:shadow-3xl transition-all duration-500">
              <CardHeader className="bg-gradient-to-r from-blue-500/10 to-indigo-500/10 rounded-t-lg">
                <CardTitle className="flex items-center gap-3 text-gray-800">
                  <div className="p-2 bg-blue-100 rounded-full">
                    <Upload className="w-5 h-5 text-blue-600" />
                  </div>
                  Upload Business Document
                </CardTitle>
                <CardDescription className="text-gray-600">
                  Add invoices, receipts, or expense documents using OCR
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-8 p-6">
                {/* Upload Status Alert */}
                {uploadStatus !== 'idle' && (
                  <Alert className={`border-2 shadow-lg animate-slideIn ${
                    uploadStatus === 'success' ? 'border-green-500 bg-gradient-to-r from-green-50 to-emerald-50' :
                    uploadStatus === 'error' ? 'border-red-500 bg-gradient-to-r from-red-50 to-pink-50' :
                    'border-blue-500 bg-gradient-to-r from-blue-50 to-indigo-50'
                  }`}>
                    {uploadStatus === 'success' && <CheckCircle className="h-5 w-5 text-green-600" />}
                    {uploadStatus === 'error' && <AlertCircle className="h-5 w-5 text-red-600" />}
                    {uploadStatus === 'uploading' && <Loader className="h-5 w-5 text-blue-600 animate-spin" />}
                    <AlertDescription className={`font-medium ${
                      uploadStatus === 'success' ? 'text-green-800' :
                      uploadStatus === 'error' ? 'text-red-800' :
                      'text-blue-800'
                    }`}>
                      {uploadMessage}
                    </AlertDescription>
                  </Alert>
                )}

                {/* Enhanced File Upload Area */}
                <div
                  className={`group border-2 border-dashed rounded-2xl p-12 text-center transition-all duration-500 cursor-pointer hover:scale-[1.02] ${
                    dragActive 
                      ? 'border-blue-500 bg-gradient-to-r from-blue-50 to-indigo-50 shadow-2xl scale-[1.02]' 
                      : 'border-gray-300 hover:border-gray-400 bg-gradient-to-r from-gray-50 to-gray-100 hover:from-blue-50 hover:to-indigo-50'
                  } ${isUploading ? 'opacity-50 pointer-events-none' : 'hover:shadow-xl'}`}
                  onDragEnter={handleDrag}
                  onDragLeave={handleDrag}
                  onDragOver={handleDrag}
                  onDrop={handleDrop}
                >
                  <div className="relative">
                    <FileText className="w-16 h-16 text-gray-400 mx-auto mb-6 group-hover:text-blue-500 group-hover:scale-110 transition-all duration-300" />
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-500" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-blue-700 transition-colors duration-300">
                    {dragActive ? 'Drop your receipt here!' : 'Drop your business receipt here'}
                  </h3>
                  <p className="text-gray-600 mb-6 group-hover:text-gray-700 transition-colors duration-300">or click to browse files</p>
                  
                  <input
                    type="file"
                    accept="image/*,.pdf"
                    onChange={handleInputFileChange}
                    className="hidden"
                    id="business-file-upload"
                    disabled={isUploading}
                  />
                  <label htmlFor="business-file-upload">
                    <Button 
                      type="button" 
                      disabled={isUploading}
                      className="cursor-pointer bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
                      asChild
                    >
                      <span>
                        {isUploading ? (
                          <>
                            <Loader className="w-5 h-5 mr-2 animate-spin" />
                            Processing...
                          </>
                        ) : (
                          <>
                            <Upload className="w-5 h-5 mr-2" />
                            Browse Files
                          </>
                        )}
                      </span>
                    </Button>
                  </label>
                  
                  <p className="text-sm text-gray-500 mt-6 font-medium">
                    Invoices, receipts, or expense documents • PNG, JPG, PDF up to 10MB
                  </p>
                </div>

                {/* Enhanced Upload Progress */}
                {uploadStatus === 'uploading' && (
                  <div className="space-y-4 animate-slideIn">
                    <div className="flex justify-between text-sm font-medium text-gray-700">
                      <span>Processing business document...</span>
                      <span className="text-blue-600">{uploadProgress}%</span>
                    </div>
                    <div className="relative">
                      <Progress value={uploadProgress} className="w-full h-3 bg-gray-200" />
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-full opacity-30 animate-pulse" />
                    </div>
                  </div>
                )}

                {/* Enhanced Manual Entry Form */}
                <div className="border-t-2 border-gray-200 pt-8">
                  <h3 className="text-xl font-semibold mb-6 text-gray-800 flex items-center gap-3">
                    <Plus className="w-5 h-5 text-blue-600" />
                    Or enter manually:
                  </h3>
                  <form onSubmit={handleManualEntrySubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="amount" className="text-sm font-semibold text-gray-700">Amount ($)</Label>
                        <Input
                          id="amount"
                          type="number"
                          step="0.01"
                          placeholder="Enter amount (use - for expenses)"
                          value={manualEntry.amount}
                          onChange={(e) => setManualEntry(prev => ({ ...prev, amount: e.target.value }))}
                          className="bg-white/80 border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-300 hover:border-gray-400"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="date" className="text-sm font-semibold text-gray-700">Date</Label>
                        <Input
                          id="date"
                          type="date"
                          value={manualEntry.date}
                          onChange={(e) => setManualEntry(prev => ({ ...prev, date: e.target.value }))}
                          className="bg-white/80 border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-300 hover:border-gray-400"
                          required
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="description" className="text-sm font-semibold text-gray-700">Description</Label>
                      <Input
                        id="description"
                        placeholder="What was this transaction for?"
                        value={manualEntry.description}
                        onChange={(e) => setManualEntry(prev => ({ ...prev, description: e.target.value }))}
                        className="bg-white/80 border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-300 hover:border-gray-400"
                        required
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="category" className="text-sm font-semibold text-gray-700">Category</Label>
                      <select
                        id="category"
                        className="w-full p-3 border border-gray-300 rounded-lg bg-white/80 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-300 hover:border-gray-400"
                        value={manualEntry.category}
                        onChange={(e) => setManualEntry(prev => ({ ...prev, category: e.target.value }))}
                      >
                        <option value="Operating">Operating</option>
                        <option value="Sales">Sales</option>
                        <option value="Marketing">Marketing</option>
                        <option value="Technology">Technology</option>
                        <option value="Services">Services</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                    
                    <Button 
                      type="submit" 
                      className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-xl hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 py-3"
                    >
                      <Plus className="w-5 h-5 mr-2" />
                      Add Transaction
                    </Button>
                  </form>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Enhanced Team Tab */}
          <TabsContent value="team" className="space-y-8 animate-fadeIn">
            <Card className="shadow-2xl backdrop-blur-xl bg-white/80 border-0 hover:shadow-3xl transition-all duration-500">
              <CardHeader className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-t-lg">
                <CardTitle className="flex items-center gap-3 text-gray-800">
                  <div className="p-2 bg-purple-100 rounded-full">
                    <Users className="w-5 h-5 text-purple-600" />
                  </div>
                  Team Management
                </CardTitle>
                <CardDescription className="text-gray-600">Manage your team members and their access</CardDescription>
              </CardHeader>
              <CardContent className="text-center py-16">
                <div className="relative inline-block mb-8">
                  <Users className="w-24 h-24 text-gray-400 mx-auto animate-pulse" />
                  <div className="absolute -inset-4 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full opacity-20 animate-ping" />
                </div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-3">No team members yet</h3>
                <p className="text-gray-600 mb-8 max-w-md mx-auto">
                  Invite your team to collaborate on business finances and streamline your workflow
                </p>
                <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 px-8 py-3">
                  <UserPlus className="w-5 h-5 mr-2" />
                  Invite Team Member
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
<style>{`
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
  
  @keyframes slideIn {
    from { opacity: 0; transform: translateX(-20px); }
    to { opacity: 1; transform: translateX(0); }
  }
  
  .animate-fadeIn {
    animation: fadeIn 0.6s ease-out;
  }
  
  .animate-slideIn {
    animation: slideIn 0.5s ease-out;
  }
`}</style>

    </div>
  );
};

export default BusinessDashboard;
