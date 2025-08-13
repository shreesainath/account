import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Plus, Upload, FileText, TrendingUp, TrendingDown } from "lucide-react";
import { useNavigate } from "react-router-dom";

const IndividualDashboard = () => {
  const [receipts, setReceipts] = useState([
    { id: 1, type: "Money Coming In", amount: 2500, description: "Salary", date: "2024-01-15" },
    { id: 2, type: "Money Going Out", amount: -800, description: "Rent", date: "2024-01-14" },
    { id: 3, type: "Money Going Out", amount: -150, description: "Groceries", date: "2024-01-13" }
  ]);
  
  const navigate = useNavigate();
  const userName = localStorage.getItem("userName") || "Friend";
  const experienceLevel = localStorage.getItem("experienceLevel") || "beginner";

  const totalMoneyIn = receipts.filter(r => r.amount > 0).reduce((sum, r) => sum + r.amount, 0);
  const totalMoneyOut = receipts.filter(r => r.amount < 0).reduce((sum, r) => sum + Math.abs(r.amount), 0);
  const leftover = totalMoneyIn - totalMoneyOut;

  const getSimpleTerms = () => {
    if (experienceLevel === "advanced") {
      return {
        moneyIn: "Revenue",
        moneyOut: "Expenses", 
        leftover: "Net Income"
      };
    }
    return {
      moneyIn: "Money Coming In",
      moneyOut: "Money Going Out",
      leftover: "Money Left Over"
    };
  };

  const terms = getSimpleTerms();

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <header className="bg-card/80 backdrop-blur-sm border-b border-border p-4">
        <div className="container mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-foreground">
              Hi {userName}! 👋
            </h1>
            <p className="text-muted-foreground">Your personal money tracker</p>
          </div>
          <div className="flex gap-2">
            <Button onClick={() => navigate("/individual-pricing")}>
              Upgrade Plan
            </Button>
            <Button variant="outline" onClick={() => navigate("/")}>
              Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto p-4 space-y-6">
        {/* Quick Overview */}
        <div className="grid md:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{terms.moneyIn}</CardTitle>
              <TrendingUp className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">${totalMoneyIn}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{terms.moneyOut}</CardTitle>
              <TrendingDown className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">${totalMoneyOut}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{terms.leftover}</CardTitle>
              <FileText className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${leftover >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                ${Math.abs(leftover)}
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="receipts" className="space-y-4">
          <TabsList>
            <TabsTrigger value="receipts">My Receipts</TabsTrigger>
            <TabsTrigger value="upload">Add New Receipt</TabsTrigger>
            <TabsTrigger value="reports">My Reports</TabsTrigger>
          </TabsList>

          <TabsContent value="receipts" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Recent Receipts</CardTitle>
                <CardDescription>Your latest money movements</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {receipts.map((receipt) => (
                    <div key={receipt.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <Badge variant={receipt.amount > 0 ? "default" : "secondary"}>
                          {receipt.type}
                        </Badge>
                        <div>
                          <p className="font-medium">{receipt.description}</p>
                          <p className="text-sm text-muted-foreground">{receipt.date}</p>
                        </div>
                      </div>
                      <div className={`font-bold ${receipt.amount > 0 ? 'text-green-600' : 'text-red-600'}`}>
                        ${Math.abs(receipt.amount)}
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
                <CardTitle>Upload a Receipt</CardTitle>
                <CardDescription>Take a photo or upload an image of your receipt</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                  <Upload className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                  <p className="text-lg font-medium mb-2">Drop your receipt here</p>
                  <p className="text-muted-foreground mb-4">or click to browse files</p>
                  <Button>Choose File</Button>
                </div>
                
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="amount">Amount</Label>
                    <Input id="amount" placeholder="$0.00" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="description">What was this for?</Label>
                    <Input id="description" placeholder="Describe what you bought or earned" />
                  </div>
                  <Button className="w-full">Add Receipt</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reports" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Your Money Reports</CardTitle>
                <CardDescription>Simple summaries sent to your email</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <p className="font-medium">Monthly Summary Report</p>
                      <p className="text-sm text-muted-foreground">Sent every month on the 1st</p>
                    </div>
                    <Button variant="outline" size="sm">View Sample</Button>
                  </div>
                  <Button className="w-full">
                    <Plus className="w-4 h-4 mr-2" />
                    Set Up Custom Report
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default IndividualDashboard;