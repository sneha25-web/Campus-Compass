import { Sidebar } from "@/components/dashboard/sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Bell, Menu, TrendingUp, TrendingDown, BookOpen } from "lucide-react";
import backgroundPattern from "@assets/generated_images/subtle_minimalist_geometric_background_pattern.png";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useState } from "react";

const academicData = [
  { name: "Python", score: 92, grade: "A+", credits: 4, trend: "up" },
  { name: "DSTL", score: 78, grade: "B+", credits: 3, trend: "down" },
  { name: "UHV", score: 88, grade: "A", credits: 2, trend: "up" },
  { name: "Data Structures", score: 85, grade: "A", credits: 4, trend: "up" },
  { name: "Digital Electronics", score: 75, grade: "B", credits: 3, trend: "stable" },
  { name: "COA", score: 82, grade: "A-", credits: 3, trend: "up" },
];

export default function AcademicsPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const name = localStorage.getItem("user_name") || "Alex";

  const calculateGPA = () => {
    // Simplified GPA calculation
    return "3.8";
  };

  return (
    <div className="min-h-screen bg-background flex font-sans">
      <Sidebar className="hidden md:flex" />
      
      <main className="flex-1 flex flex-col relative overflow-hidden">
        <div 
          className="absolute inset-0 opacity-40 z-0 pointer-events-none mix-blend-multiply"
          style={{ backgroundImage: `url(${backgroundPattern})`, backgroundSize: 'cover' }}
        />

        <header className="h-16 border-b bg-background/80 backdrop-blur-sm sticky top-0 z-10 px-6 flex items-center justify-between">
          <div className="flex items-center gap-4 md:hidden">
            <Sheet open={isSidebarOpen} onOpenChange={setIsSidebarOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="p-0 w-64 border-r">
                <Sidebar className="h-full" />
              </SheetContent>
            </Sheet>
            <span className="font-bold text-xl font-heading">UniDesk</span>
          </div>
          
          <div className="ml-auto flex items-center gap-4">
            <Button variant="outline" size="icon" className="rounded-full relative">
              <Bell className="h-4 w-4 text-muted-foreground" />
              <span className="absolute top-0 right-0 h-2.5 w-2.5 bg-destructive rounded-full border-2 border-background" />
            </Button>
          </div>
        </header>

        <div className="flex-1 p-6 md:p-8 z-0 overflow-y-auto">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <h1 className="text-3xl font-bold font-heading tracking-tight text-foreground">
                  Academics
                </h1>
                <p className="text-muted-foreground mt-1">Detailed breakdown of your current semester performance.</p>
              </div>
              <div className="flex items-center gap-4">
                 <Card className="px-4 py-2 border-primary/20 bg-primary/5">
                    <div className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Current GPA</div>
                    <div className="text-2xl font-bold font-heading text-primary">{calculateGPA()}</div>
                 </Card>
              </div>
            </div>

            <div className="grid gap-4">
              {academicData.map((subject, index) => (
                <Card key={index} className="border-none shadow-sm hover:shadow-md transition-all duration-300">
                  <CardContent className="p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-full bg-secondary flex items-center justify-center text-primary">
                        <BookOpen className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold">{subject.name}</h3>
                        <p className="text-sm text-muted-foreground">{subject.credits} Credits</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-6 w-full sm:w-auto justify-between sm:justify-end">
                      <div className="text-center">
                        <div className="text-xs text-muted-foreground uppercase font-bold">Grade</div>
                        <div className="font-bold font-heading text-lg">{subject.grade}</div>
                      </div>
                      
                      <div className="text-center min-w-[60px]">
                        <div className="text-xs text-muted-foreground uppercase font-bold">Score</div>
                        <div className="font-bold font-heading text-lg text-primary">{subject.score}%</div>
                      </div>

                      <div className="w-8 flex justify-center">
                         {subject.trend === 'up' && <TrendingUp className="h-5 w-5 text-green-500" />}
                         {subject.trend === 'down' && <TrendingDown className="h-5 w-5 text-red-500" />}
                         {subject.trend === 'stable' && <div className="h-1 w-4 bg-gray-300 rounded-full" />}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
