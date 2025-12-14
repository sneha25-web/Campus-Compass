import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer, Label } from "recharts";

interface AttendanceCardProps {
  percentage: number;
}

export function AttendanceCard({ percentage }: AttendanceCardProps) {
  const data = [
    { name: "Present", value: percentage },
    { name: "Absent", value: 100 - percentage },
  ];

  const COLORS = ["hsl(var(--primary))", "hsl(var(--muted))"];

  return (
    <Card className="h-full border-none shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden relative">
      <div className="absolute top-0 right-0 p-4 opacity-10">
        <svg
          width="100"
          height="100"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M8 2v4" />
          <path d="M16 2v4" />
          <rect width="18" height="18" x="3" y="4" rx="2" />
          <path d="M3 10h18" />
        </svg>
      </div>
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-medium text-muted-foreground">Overall Attendance</CardTitle>
      </CardHeader>
      <CardContent className="flex items-center justify-center h-[200px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              fill="#8884d8"
              paddingAngle={5}
              dataKey="value"
              stroke="none"
              cornerRadius={10}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
              <Label
                value={`${percentage}%`}
                position="center"
                className="fill-foreground text-3xl font-bold font-heading"
              />
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
      <div className="px-6 pb-6 text-center text-sm text-muted-foreground">
        <span className="text-green-600 font-medium">Good standing</span>. Keep it up!
      </div>
    </Card>
  );
}
