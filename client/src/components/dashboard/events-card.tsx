import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin } from "lucide-react";
import { HolidayCalendarDialog } from "./holiday-calendar";

const events = [
  {
    title: "Genero",
    date: "Dec 18",
    time: "10:00 AM",
    location: "Main Auditorium",
    type: "Fest",
  },
  {
    title: "Kalakrit Recruitments",
    date: "Dec 20",
    time: "2:00 PM",
    location: "Student Center",
    type: "Recruitment",
  },
  {
    title: "Clash of Coders",
    date: "Dec 22",
    time: "6:00 PM",
    location: "Lab 304",
    type: "Competition",
  },
  {
    title: "Poetry Slam",
    date: "Dec 24",
    time: "5:00 PM",
    location: "Amphitheater",
    type: "Cultural",
  },
  {
    title: "Minerva Debate Slam",
    date: "Dec 26",
    time: "4:00 PM",
    location: "Seminar Hall",
    type: "Debate",
  },
];

export function EventsCard() {
  return (
    <Card className="h-full border-none shadow-sm hover:shadow-md transition-shadow duration-300">
      <CardHeader className="pb-3 flex flex-row items-center justify-between">
        <CardTitle className="text-lg font-medium text-muted-foreground">Upcoming Events</CardTitle>
        <HolidayCalendarDialog />
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {events.map((event, index) => (
            <div key={index} className="flex gap-4 items-start group">
              <div className="flex flex-col items-center justify-center min-w-[3.5rem] bg-primary/10 rounded-lg p-2 text-primary">
                <span className="text-xs font-bold uppercase">{event.date.split(" ")[0]}</span>
                <span className="text-lg font-bold font-heading">{event.date.split(" ")[1]}</span>
              </div>
              <div className="space-y-1">
                <h4 className="font-semibold text-sm group-hover:text-primary transition-colors cursor-pointer">
                  {event.title}
                </h4>
                <div className="flex items-center text-xs text-muted-foreground gap-2">
                  <span>{event.time}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3 w-3" /> {event.location}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
