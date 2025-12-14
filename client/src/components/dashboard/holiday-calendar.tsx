import { Calendar } from "@/components/ui/calendar";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { CalendarDays } from "lucide-react";
import { useState } from "react";

const indianHolidays = [
  { date: new Date(2025, 0, 26), name: "Republic Day", type: "National" },
  { date: new Date(2025, 2, 14), name: "Holi", type: "Festival" },
  { date: new Date(2025, 3, 14), name: "Ambedkar Jayanti", type: "Observance" },
  { date: new Date(2025, 7, 15), name: "Independence Day", type: "National" },
  { date: new Date(2025, 9, 2), name: "Gandhi Jayanti", type: "National" },
  { date: new Date(2025, 9, 20), name: "Diwali", type: "Festival" },
  { date: new Date(2025, 11, 25), name: "Christmas", type: "Festival" },
];

export function HolidayCalendarDialog() {
  const [date, setDate] = useState<Date | undefined>(new Date());

  const holidayDates = indianHolidays.map((h) => h.date);
  
  const getHolidayForDate = (d: Date) => {
    return indianHolidays.find(
      (h) =>
        h.date.getDate() === d.getDate() &&
        h.date.getMonth() === d.getMonth() &&
        h.date.getFullYear() === d.getFullYear()
    );
  };

  const selectedHoliday = date ? getHolidayForDate(date) : null;

  return (
    <Dialog>
      <DialogTrigger asChild>
        <button className="hover:bg-accent hover:text-accent-foreground p-1 rounded-md transition-colors">
          <CalendarDays className="h-4 w-4 text-muted-foreground" />
        </button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Academic Calendar 2025</DialogTitle>
          <DialogDescription>
            Holidays and important academic dates.
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col items-center justify-center space-y-4">
          <Calendar
            mode="single"
            selected={date}
            onSelect={setDate}
            className="rounded-md border"
            modifiers={{
              holiday: holidayDates,
            }}
            modifiersStyles={{
              holiday: {
                fontWeight: "bold",
                color: "var(--primary)",
                textDecoration: "underline",
              },
            }}
          />
          
          <div className="w-full bg-secondary/50 p-4 rounded-lg min-h-[80px]">
            {selectedHoliday ? (
              <div className="flex items-center justify-between">
                 <div>
                    <h4 className="font-semibold">{selectedHoliday.name}</h4>
                    <p className="text-sm text-muted-foreground">
                        {selectedHoliday.date.toLocaleDateString("en-IN", {
                            weekday: "long",
                            month: "long",
                            day: "numeric"
                        })}
                    </p>
                 </div>
                 <Badge>{selectedHoliday.type}</Badge>
              </div>
            ) : (
                <div className="flex items-center justify-center h-full text-sm text-muted-foreground">
                    Select a date to view details
                </div>
            )}
          </div>
          
          <div className="w-full grid grid-cols-2 gap-2 text-xs text-muted-foreground">
             <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary"></span>
                <span>Holidays</span>
             </div>
             <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-foreground"></span>
                <span>Today</span>
             </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
