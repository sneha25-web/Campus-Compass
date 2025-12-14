import { Home, Calendar, Users, FileText, Settings, LogOut, Search } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import studentProfile from "@assets/generated_images/friendly_college_student_profile_picture.png";
import { Link, useLocation } from "wouter";

import { cn } from "@/lib/utils";

interface SidebarProps {
  className?: string;
}

export function Sidebar({ className }: SidebarProps) {
  const [location] = useLocation();
  const name = localStorage.getItem("user_name") || "Alex Chen";
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .substring(0, 2)
    .toUpperCase();

  return (
    <aside className={cn("w-64 border-r bg-sidebar h-screen sticky top-0 flex flex-col", className)}>
      <div className="p-6">
        <div className="flex items-center gap-2 mb-8">
          <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-primary-foreground font-bold font-heading">U</span>
          </div>
          <span className="font-bold text-xl font-heading tracking-tight">UniDesk</span>
        </div>

        <div className="relative mb-6">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search..."
            className="w-full bg-secondary/50 rounded-md pl-9 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>

        <nav className="space-y-1">
          <Link href="/dashboard">
            <Button 
              variant={location === "/dashboard" ? "secondary" : "ghost"} 
              className={cn("w-full justify-start font-medium", location === "/dashboard" ? "bg-secondary text-foreground" : "text-muted-foreground hover:text-foreground")}
            >
              <Home className="mr-2 h-4 w-4" />
              Dashboard
            </Button>
          </Link>
          <Button variant="ghost" className="w-full justify-start font-medium text-muted-foreground hover:text-foreground">
            <Calendar className="mr-2 h-4 w-4" />
            Schedule
          </Button>
          <Button variant="ghost" className="w-full justify-start font-medium text-muted-foreground hover:text-foreground">
            <Users className="mr-2 h-4 w-4" />
            Clubs
          </Button>
          <Link href="/academics">
            <Button 
              variant={location === "/academics" ? "secondary" : "ghost"} 
              className={cn("w-full justify-start font-medium", location === "/academics" ? "bg-secondary text-foreground" : "text-muted-foreground hover:text-foreground")}
            >
              <FileText className="mr-2 h-4 w-4" />
              Academics
            </Button>
          </Link>
        </nav>
      </div>

      <div className="mt-auto p-6">
        <nav className="space-y-1 mb-4">
          <Button variant="ghost" className="w-full justify-start text-muted-foreground hover:text-foreground">
            <Settings className="mr-2 h-4 w-4" />
            Settings
          </Button>
          <Link href="/">
             <Button variant="ghost" className="w-full justify-start text-destructive hover:text-destructive hover:bg-destructive/10">
               <LogOut className="mr-2 h-4 w-4" />
               Logout
             </Button>
          </Link>
        </nav>
        
        <Separator className="my-4" />
        
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10 border-2 border-primary/10">
            <AvatarImage src={studentProfile} alt="Student" />
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <span className="text-sm font-semibold">{name}</span>
            <span className="text-xs text-muted-foreground">Computer Science</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
