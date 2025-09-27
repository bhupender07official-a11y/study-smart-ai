import { useState } from "react";
import { ScheduleCalendar } from "@/components/ScheduleCalendar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Calendar, Plus } from "lucide-react";
import { addWeeks, subWeeks } from "date-fns";

export default function Schedule() {
  const [currentWeek, setCurrentWeek] = useState(new Date());

  // Mock study sessions - todo: remove mock functionality
  const sessions = [
    {
      id: "1",
      title: "Linear Algebra Review",
      courseId: "math-201",
      courseName: "MATH 201",
      courseColor: "#3b82f6",
      start: new Date(2025, 8, 29, 10, 0),
      end: new Date(2025, 8, 29, 11, 30),
      completed: true,
    },
    {
      id: "2",
      title: "Data Structures Lab",
      courseId: "cs-101",
      courseName: "CS 101",
      courseColor: "#10b981",
      start: new Date(2025, 8, 29, 14, 0),
      end: new Date(2025, 8, 29, 16, 0),
      completed: false,
    },
    {
      id: "3",
      title: "History Essay Writing",
      courseId: "hist-310",
      courseName: "HIST 310",
      courseColor: "#f59e0b",
      start: new Date(2025, 8, 30, 9, 0),
      end: new Date(2025, 8, 30, 10, 0),
      completed: false,
    },
    {
      id: "4",
      title: "Algorithm Practice",
      courseId: "cs-101",
      courseName: "CS 101",
      courseColor: "#10b981",
      start: new Date(2025, 9, 1, 11, 0),
      end: new Date(2025, 9, 1, 12, 30),
      completed: false,
    },
  ];

  const handleGenerateSchedule = () => {
    console.log("Generating AI-optimized schedule...");
    // TODO: Implement AI schedule generation
  };

  return (
    <div className="space-y-6" data-testid="schedule-page">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Study Schedule</h1>
          <p className="text-muted-foreground">
            Manage your study sessions and optimize your learning
          </p>
        </div>
        <div className="flex space-x-2">
          <Button
            onClick={handleGenerateSchedule}
            data-testid="button-generate-schedule"
          >
            <Sparkles className="h-4 w-4 mr-2" />
            Generate AI Schedule
          </Button>
          <Button variant="outline" data-testid="button-add-session">
            <Plus className="h-4 w-4 mr-2" />
            Add Session
          </Button>
        </div>
      </div>

      {/* AI Insights */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Sparkles className="h-5 w-5 mr-2 text-primary" />
            AI Schedule Insights
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="p-3 bg-primary/10 rounded-lg border border-primary/20">
              <Badge variant="secondary" className="mb-2">
                Optimal Time
              </Badge>
              <p className="text-sm">
                Your peak focus hours are 10 AM - 12 PM. Schedule difficult
                subjects during this time.
              </p>
            </div>
            <div className="p-3 bg-chart-2/10 rounded-lg border border-chart-2/20">
              <Badge variant="secondary" className="mb-2">
                Workload Balance
              </Badge>
              <p className="text-sm">
                Good distribution this week! CS 101 has 8 hours, MATH 201 has 6
                hours.
              </p>
            </div>
            <div className="p-3 bg-chart-3/10 rounded-lg border border-chart-3/20">
              <Badge variant="secondary" className="mb-2">
                Break Reminder
              </Badge>
              <p className="text-sm">
                Schedule 15-minute breaks between study sessions to maintain
                focus.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Calendar */}
      <ScheduleCalendar
        sessions={sessions}
        currentWeek={currentWeek}
        onSessionClick={(session) =>
          console.log("Session clicked:", session.title)
        }
        onAddSession={(date, hour) =>
          console.log("Add session at:", date, hour)
        }
        onPreviousWeek={() => setCurrentWeek(subWeeks(currentWeek, 1))}
        onNextWeek={() => setCurrentWeek(addWeeks(currentWeek, 1))}
      />

      {/* Schedule Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-primary">24</div>
            <p className="text-sm text-muted-foreground">Total Hours</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-chart-2">12</div>
            <p className="text-sm text-muted-foreground">Sessions</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-chart-3">3</div>
            <p className="text-sm text-muted-foreground">Courses</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-destructive">2</div>
            <p className="text-sm text-muted-foreground">Conflicts</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}