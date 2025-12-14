import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { useLocation } from "wouter";
import { ArrowRight, BookOpen } from "lucide-react";
import loginImage from "@assets/generated_images/modern_university_campus_architecture_abstract.png";

export default function AuthPage() {
  const [, setLocation] = useLocation();
  const [email, setEmail] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Extract name from email (e.g., "john.doe123@..." -> "John Doe")
    const namePart = email.split('@')[0];
    
    // Only keep alphabetical characters and dots/underscores for separation
    const cleanNamePart = namePart.replace(/[^a-zA-Z._]/g, '');

    const name = cleanNamePart
      .split(/[._]/) // Split by dot or underscore
      .filter(part => part.length > 0) // Remove empty strings
      .map(part => part.charAt(0).toUpperCase() + part.slice(1))
      .join(" ");
      
    localStorage.setItem("user_name", name || "Student");
    localStorage.setItem("user_email", email);
    
    setLocation("/dashboard");
  };

  return (
    <div className="min-h-screen w-full flex bg-background font-sans">
      {/* Left side - Image */}
      <div className="hidden lg:flex w-1/2 relative bg-muted text-white">
        <div className="absolute inset-0 bg-primary/20 mix-blend-multiply z-10" />
        <img
          src={loginImage}
          alt="University Campus"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 p-12 mt-auto">
          <div className="flex items-center gap-2 mb-4">
            <div className="h-10 w-10 bg-white rounded-lg flex items-center justify-center">
              <span className="text-primary font-bold text-xl font-heading">U</span>
            </div>
            <span className="font-bold text-3xl font-heading tracking-tight">UniDesk</span>
          </div>
          <p className="text-lg font-medium opacity-90 max-w-md font-heading">
            Empowering students with a unified platform for academics, events, and campus life.
          </p>
        </div>
      </div>

      {/* Right side - Login Form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-background">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center lg:text-left">
            <h1 className="text-3xl font-bold font-heading tracking-tight text-foreground">
              Welcome back
            </h1>
            <p className="text-muted-foreground mt-2">
              Enter your student credentials to access your dashboard.
            </p>
          </div>

          <Card className="border-none shadow-none bg-transparent">
            <CardContent className="p-0">
              <form onSubmit={handleLogin} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="email">Student Email</Label>
                  <Input
                    id="email"
                    placeholder="student@university.edu"
                    type="email"
                    required
                    className="h-11"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="password">Password</Label>
                    <a
                      href="#"
                      className="text-sm font-medium text-primary hover:underline"
                    >
                      Forgot password?
                    </a>
                  </div>
                  <Input
                    id="password"
                    type="password"
                    required
                    className="h-11"
                  />
                </div>

                <Button type="submit" size="lg" className="w-full font-medium">
                  Sign In <ArrowRight className="ml-2 h-4 w-4" />
                </Button>

                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-background px-2 text-muted-foreground">
                      Or continue with
                    </span>
                  </div>
                </div>

                <Button variant="outline" type="button" className="w-full h-11" disabled>
                  Single Sign-On (SSO)
                </Button>

                <p className="text-center text-sm text-muted-foreground">
                  Don't have an account?{" "}
                  <a
                    href="#"
                    className="font-medium text-primary hover:underline"
                  >
                    Contact Administration
                  </a>
                </p>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
