import { Sidebar } from "@/components/dashboard/sidebar";
import { AttendanceCard } from "@/components/dashboard/attendance-card";
import { ClubsCard } from "@/components/dashboard/clubs-card";
import { EventsCard } from "@/components/dashboard/events-card";
import { AcademicChart } from "@/components/dashboard/academic-chart";
import { Button } from "@/components/ui/button";
import { Bell, Menu } from "lucide-react";
import backgroundPattern from "@assets/generated_images/subtle_minimalist_geometric_background_pattern.png";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useState } from "react";

export default function Dashboard() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const name = localStorage.getItem("user_name") || "Alex";

  return (
    <div className="min-h-screen bg-background flex font-sans">
      {/* Desktop Sidebar */}
      <Sidebar className="hidden md:flex" />
      
      <main className="flex-1 flex flex-col relative overflow-hidden">
        {/* Background Pattern Overlay */}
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
          <div className="max-w-6xl mx-auto space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <h1 className="text-3xl font-bold font-heading tracking-tight text-foreground">
                  Good Morning, {name}!
                </h1>
                <p className="text-muted-foreground mt-1">Here's what's happening on campus today.</p>
              </div>
              <div className="text-right hidden md:block">
                <p className="text-sm font-medium text-foreground">Fall Semester 2025</p>
                <p className="text-xs text-muted-foreground">Week 12</p>
              </div>
            </div>

            {/* Bento Grid Layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              
              {/* Row 1 */}
              <div className="lg:col-span-1 h-[340px]">
                <AttendanceCard percentage={85} />
              </div>
              
              <div className="lg:col-span-2 h-[340px]">
                <AcademicChart />
              </div>

              {/* Row 2 */}
              <div className="lg:col-span-1 md:col-span-1 h-full min-h-[300px]">
                 <ClubsCard />
              </div>

              <div className="lg:col-span-2 md:col-span-1 h-full min-h-[300px]">
                <EventsCard />
              </div>
              
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
