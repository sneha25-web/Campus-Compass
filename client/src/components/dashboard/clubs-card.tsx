import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, Code, Palette, Music, BookOpen } from "lucide-react";

const clubs = [
  { name: "Kalakrit", category: "Cultural", icon: Palette, color: "bg-pink-100 text-pink-700 hover:bg-pink-200 border-pink-200" },
  { name: "LevelUp", category: "Dancing", icon: Music, color: "bg-purple-100 text-purple-700 hover:bg-purple-200 border-purple-200" },
  { name: "Minerva", category: "Literature", icon: BookOpen, color: "bg-blue-100 text-blue-700 hover:bg-blue-200 border-blue-200" },
  { name: "CodeChef", category: "Coding", icon: Code, color: "bg-green-100 text-green-700 hover:bg-green-200 border-green-200" },
];

export function ClubsCard() {
  return (
    <Card className="h-full border-none shadow-sm hover:shadow-md transition-shadow duration-300">
      <CardHeader className="pb-3 flex flex-row items-center justify-between">
        <CardTitle className="text-lg font-medium text-muted-foreground">My Clubs</CardTitle>
        <Users className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="grid gap-4">
          {clubs.map((club) => (
            <div
              key={club.name}
              className="flex items-center justify-between p-3 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors group cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-full ${club.color} bg-opacity-50`}>
                  <club.icon className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="font-semibold text-sm">{club.name}</h4>
                  <p className="text-xs text-muted-foreground">{club.category}</p>
                </div>
              </div>
              <Badge variant="outline" className={`border-0 ${club.color}`}>
                Member
              </Badge>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
