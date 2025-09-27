import { StudyTimer } from "@/components/StudyTimer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, Play, Pause, TrendingUp } from "lucide-react";

export default function Timer() {
  // Mock session data - todo: remove mock functionality
  const recentSessions = [
    {
      date: "Today",
      course: "MATH 201",
      duration: 45,
      effectiveness: 4,
      color: "#3b82f6",
    },
    {
      date: "Today",
      course: "CS 101", 
      duration: 60,
      effectiveness: 5,
      color: "#10b981",
    },
    {
      date: "Yesterday",
      course: "HIST 310",
      duration: 30,
      effectiveness: 3,
      color: "#f59e0b",
    },
  ];

  const handleSessionComplete = (duration: number) => {
    console.log("Session completed:", duration, "seconds");
    // TODO: Save session data
  };

  return (
    <div className="space-y-6" data-testid="timer-page">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Study Timer</h1>
        <p className="text-muted-foreground">
          Focus with timed study sessions and track your productivity
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Timer Section */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex justify-center">
            <StudyTimer
              initialMinutes={25}
              onSessionComplete={handleSessionComplete}
            />
          </div>

          {/* Timer Presets */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Timer Presets</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <Button variant="outline" className="h-16 flex-col" data-testid="preset-15">
                  <Clock className="h-5 w-5 mb-1" />
                  <span className="text-lg font-semibold">15</span>
                  <span className="text-xs text-muted-foreground">min</span>
                </Button>
                <Button variant="outline" className="h-16 flex-col" data-testid="preset-25">
                  <Clock className="h-5 w-5 mb-1" />
                  <span className="text-lg font-semibold">25</span>
                  <span className="text-xs text-muted-foreground">min</span>
                </Button>
                <Button variant="outline" className="h-16 flex-col" data-testid="preset-45">
                  <Clock className="h-5 w-5 mb-1" />
                  <span className="text-lg font-semibold">45</span>
                  <span className="text-xs text-muted-foreground">min</span>
                </Button>
                <Button variant="outline" className="h-16 flex-col" data-testid="preset-60">
                  <Clock className="h-5 w-5 mb-1" />
                  <span className="text-lg font-semibold">60</span>
                  <span className="text-xs text-muted-foreground">min</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Stats and Recent Sessions */}
        <div className="space-y-6">
          {/* Today's Stats */}
          <Card>
            <CardHeader>
              <CardTitle>Today's Progress</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">2h 15m</div>
                <p className="text-sm text-muted-foreground">Total study time</p>
              </div>
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <div className="text-xl font-semibold">3</div>
                  <p className="text-xs text-muted-foreground">Sessions</p>
                </div>
                <div>
                  <div className="text-xl font-semibold">4.2</div>
                  <p className="text-xs text-muted-foreground">Avg Rating</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Recent Sessions */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Sessions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {recentSessions.map((session, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 bg-card rounded-lg border"
                >
                  <div className="flex items-center space-x-3">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: session.color }}
                    />
                    <div>
                      <p className="font-medium text-sm">{session.course}</p>
                      <p className="text-xs text-muted-foreground">
                        {session.date} • {session.duration}m
                      </p>
                    </div>
                  </div>
                  <Badge variant="outline">
                    {session.effectiveness}/5 ⭐
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Weekly Goal */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <TrendingUp className="h-5 w-5 mr-2" />
                Weekly Goal
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Progress</span>
                  <span>18.5h / 25h</span>
                </div>
                <div className="w-full bg-secondary rounded-full h-2">
                  <div 
                    className="bg-primary h-2 rounded-full transition-all duration-300" 
                    style={{ width: "74%" }}
                  />
                </div>
                <p className="text-xs text-muted-foreground">
                  6.5 hours remaining this week
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}