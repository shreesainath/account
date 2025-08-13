import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { useNavigate } from "react-router-dom";

const Onboarding = () => {
  const [experience, setExperience] = useState("");
  const navigate = useNavigate();
  const userType = localStorage.getItem("userType") || "individual";

  const handleContinue = () => {
    localStorage.setItem("experienceLevel", experience);
    navigate(userType === "individual" ? "/individual-dashboard" : "/business-dashboard");
  };

  return (
    <div className="min-h-screen bg-gradient-subtle flex items-center justify-center p-4">
      <Card className="w-full max-w-lg">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold text-foreground">
            One Quick Question!
          </CardTitle>
          <CardDescription>
            This helps us show you the right information in the right way
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <Label className="text-lg font-medium">
              How much do you know about managing money and accounts?
            </Label>
            <RadioGroup value={experience} onValueChange={setExperience}>
              <div className="space-y-3">
                <div className="flex items-start space-x-3 p-4 rounded-lg border hover:bg-accent/50 transition-colors">
                  <RadioGroupItem value="beginner" id="beginner" className="mt-1" />
                  <div>
                    <Label htmlFor="beginner" className="font-medium">
                      I'm New to This
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      Show me everything in simple words. I want to learn as I go.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 p-4 rounded-lg border hover:bg-accent/50 transition-colors">
                  <RadioGroupItem value="intermediate" id="intermediate" className="mt-1" />
                  <div>
                    <Label htmlFor="intermediate" className="font-medium">
                      I Know Some Basics
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      I understand money in/out, but keep it simple please.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 p-4 rounded-lg border hover:bg-accent/50 transition-colors">
                  <RadioGroupItem value="advanced" id="advanced" className="mt-1" />
                  <div>
                    <Label htmlFor="advanced" className="font-medium">
                      I Know Accounting Well
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      You can use professional terms, I'll understand them.
                    </p>
                  </div>
                </div>
              </div>
            </RadioGroup>
          </div>

          <Button 
            onClick={handleContinue} 
            disabled={!experience}
            className="w-full" 
            size="lg"
          >
            Take Me to My Dashboard
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default Onboarding;