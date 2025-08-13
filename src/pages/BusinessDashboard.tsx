import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Plus, Upload, FileText, TrendingUp, TrendingDown, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";

const BusinessDashboard = () => {
  const [transactions, setTransactions] = useState([
    { id: 1, type: "Business Income", amount: 15000, description: "Client Payment", date: "2024-01-15", category: "Sales" },
    { id: 2, type: "Business Expense", amount: -3000, description: "Office Rent", date: "2024-01-14", category: "Rent" },
    { id: 3, type: "Business Expense", amount: -1200, description: "Equipment Purchase", date: "2024-01-13", category: "Equipment" }
  ]);
  
  const navigate = useNavigate();
  const userName = localStorage.getItem("userName") || "Business Owner";
  const experienceLevel = localStorage.getItem("experienceLevel") || "beginner";

  const totalIncome = transactions.filter(t => t.amount > 0).reduce((sum, t) => sum + t.amount, 0);
  const totalExpenses = transactions.filter(t => t.amount < 0).reduce((sum, t) => sum + Math.abs(t.amount), 0);
  const profit = totalIncome - totalExpenses;

  const getBusinessTerms = () => {
    if (experienceLevel === "advanced") {
      return {
        income: "Revenue",
        expenses: "Operating Expenses", 
        profit: "Net Profit"
      };
    }
    return {
      income: "Money Coming In",
      expenses: "Money Going Out",
      profit: "Business Profit"
    };
  };

  const terms = getBusinessTerms();

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <header className="bg-card/80 backdrop-blur-sm border-b border-border p-4">
        <div className="container mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-foreground">
              Welcome back, {userName}! 💼
            </h1>
            <p className="text-muted-foreground">Your business financial dashboard</p>
          </div>
          <div className="flex gap-2">
            <Button onClick={() => navigate("/business-pricing")}>
              Upgrade Plan
            </Button>
            <Button variant="outline" onClick={() => navigate("/")}>
              Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto p-4 space-y-6">
        {/* Business Overview */}
        <div className="grid md:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{terms.income}</CardTitle>
              <TrendingUp className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">${totalIncome.toLocaleString()}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{terms.expenses}</CardTitle>
              <TrendingDown className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">${totalExpenses.toLocaleString()}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{terms.profit}</CardTitle>
              <FileText className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${profit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                ${Math.abs(profit).toLocaleString()}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Receipts This Month</CardTitle>
              <Users className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{transactions.length}</div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="transactions" className="space-y-4">
          <TabsList>
            <TabsTrigger value="transactions">Business Transactions</TabsTrigger>
            <TabsTrigger value="upload">Add New Receipt</TabsTrigger>
            <TabsTrigger value="reports">Business Reports</TabsTrigger>
            <TabsTrigger value="team">Team Access</TabsTrigger>
          </TabsList>

          <TabsContent value="transactions" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Recent Business Transactions</CardTitle>
                <CardDescription>Your latest business financial activities</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {transactions.map((transaction) => (
                    <div key={transaction.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <Badge variant={transaction.amount > 0 ? "default" : "secondary"}>
                          {transaction.type}
                        </Badge>
                        <div>
                          <p className="font-medium">{transaction.description}</p>
                          <p className="text-sm text-muted-foreground">
                            {transaction.category} • {transaction.date}
                          </p>
                        </div>
                      </div>
                      <div className={`font-bold ${transaction.amount > 0 ? 'text-green-600' : 'text-red-600'}`}>
                        ${Math.abs(transaction.amount).toLocaleString()}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="upload" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Upload Business Receipt</CardTitle>
                <CardDescription>Add receipts, invoices, or financial documents</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                  <Upload className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                  <p className="text-lg font-medium mb-2">Drop your business receipt here</p>
                  <p className="text-muted-foreground mb-4">Invoices, receipts, or expense documents</p>
                  <Button>Choose File</Button>
                </div>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="amount">Amount</Label>
                    <Input id="amount" placeholder="$0.00" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="category">Category</Label>
                    <Input id="category" placeholder="e.g., Office Supplies, Travel" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="vendor">Vendor/Client</Label>
                    <Input id="vendor" placeholder="Who was this payment to/from?" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Input id="description" placeholder="What was this for?" />
                  </div>
                </div>
                <Button className="w-full">Add Business Receipt</Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reports" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Business Reports</CardTitle>
                <CardDescription>Financial summaries and insights for your business</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <p className="font-medium">Monthly Profit & Loss Report</p>
                      <p className="text-sm text-muted-foreground">Complete business overview every month</p>
                    </div>
                    <Button variant="outline" size="sm">View Sample</Button>
                  </div>
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <p className="font-medium">Weekly Cash Flow Report</p>
                      <p className="text-sm text-muted-foreground">Track money coming in and going out</p>
                    </div>
                    <Button variant="outline" size="sm">View Sample</Button>
                  </div>
                  <Button className="w-full">
                    <Plus className="w-4 h-4 mr-2" />
                    Set Up Custom Business Report
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="team" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Team Access</CardTitle>
                <CardDescription>Share access with your team members</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-center p-8 border-2 border-dashed border-border rounded-lg">
                    <Users className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                    <p className="text-lg font-medium mb-2">No team members yet</p>
                    <p className="text-muted-foreground mb-4">Invite your team to collaborate on business finances</p>
                    <Button>
                      <Plus className="w-4 h-4 mr-2" />
                      Invite Team Member
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default BusinessDashboard;