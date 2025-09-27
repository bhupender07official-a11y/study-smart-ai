import { MetricCard } from "@/components/MetricCard";
import { StudySessionCard } from "@/components/StudySessionCard";
import { PerformanceChart } from "@/components/PerformanceChart";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Clock, Target, TrendingUp, Plus, Calendar } from "lucide-react";

export default function Dashboard() {
  // Mock data - todo: remove mock functionality
  const upcomingSessions = [
    {
      id: "1",
      title: "Linear Algebra Review",
      courseName: "MATH 201",
      courseColor: "#3b82f6",
      scheduledStart: new Date(Date.now() + 2 * 60 * 60 * 1000),
      scheduledEnd: new Date(Date.now() + 3.5 * 60 * 60 * 1000),
      completed: false,
    },
    {
      id: "2",
      title: "Algorithm Practice",
      courseName: "CS 101",
      courseColor: "#10b981",
      scheduledStart: new Date(Date.now() + 4 * 60 * 60 * 1000),
      scheduledEnd: new Date(Date.now() + 6 * 60 * 60 * 1000),
      completed: false,
    },
  ];

  const performanceData = [
    { date: "Week 1", "MATH 201": 82, "CS 101": 90, "HIST 310": 75 },
    { date: "Week 2", "MATH 201": 85, "CS 101": 88, "HIST 310": 78 },
    { date: "Week 3", "MATH 201": 87, "CS 101": 92, "HIST 310": 82 },
    { date: "Week 4", "MATH 201": 89, "CS 101": 94, "HIST 310": 79 },
  ];

  const courses = [
    { name: "MATH 201", color: "#3b82f6" },
    { name: "CS 101", color: "#10b981" },
    { name: "HIST 310", color: "#f59e0b" },
  ];

  return (
    <div className="space-y-6" data-testid="dashboard-page">
      {/* Welcome Section */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Welcome back! 👋</h1>
          <p className="text-muted-foreground">
            Here's your study progress and upcoming sessions
          </p>
        </div>
        <div className="flex space-x-2">
          <Button data-testid="button-add-session">
            <Plus className="h-4 w-4 mr-2" />
            Add Session
          </Button>
          <Button variant="outline" data-testid="button-view-schedule">
            <Calendar className="h-4 w-4 mr-2" />
            View Schedule
          </Button>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Study Hours This Week"
          value="24.5h"
          description="2.5 hours above target"
          icon={Clock}
          trend={{ value: 12, label: "from last week" }}
        />
        <MetricCard
          title="Course Average"
          value="87.2%"
          description="Across 3 active courses"
          icon={Target}
          trend={{ value: 3, label: "improvement" }}
        />
        <MetricCard
          title="Sessions Completed"
          value={18}
          description="This week"
          icon={BookOpen}
          trend={{ value: -5, label: "from last week" }}
        />
        <MetricCard
          title="Retention Rate"
          value="94%"
          description="Knowledge retention score"
          icon={TrendingUp}
          trend={{ value: 8, label: "from last month" }}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Upcoming Sessions */}
        <div className="lg:col-span-2 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Upcoming Study Sessions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {upcomingSessions.map((session) => (
                <StudySessionCard
                  key={session.id}
                  {...session}
                  onStart={() => console.log("Starting session:", session.title)}
                  onEdit={() => console.log("Editing session:", session.title)}
                />
              ))}
              {upcomingSessions.length === 0 && (
                <div className="text-center py-8 text-muted-foreground">
                  <Calendar className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>No upcoming sessions scheduled</p>
                  <Button className="mt-2" size="sm">
                    Schedule Your First Session
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* AI Recommendations */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>AI Recommendations</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-3 bg-primary/10 rounded-lg border border-primary/20">
                <h4 className="font-semibold text-primary">Focus on MATH 201</h4>
                <p className="text-sm text-muted-foreground mt-1">
                  Your performance has dipped 5% this week. Consider scheduling
                  extra practice sessions.
                </p>
              </div>
              <div className="p-3 bg-chart-2/10 rounded-lg border border-chart-2/20">
                <h4 className="font-semibold text-chart-2">Great Progress!</h4>
                <p className="text-sm text-muted-foreground mt-1">
                  CS 101 performance is excellent. You're on track for an A+.
                </p>
              </div>
              <div className="p-3 bg-chart-3/10 rounded-lg border border-chart-3/20">
                <h4 className="font-semibold text-chart-3">Schedule Break</h4>
                <p className="text-sm text-muted-foreground mt-1">
                  You've been studying 25+ hours this week. Consider taking a
                  rest day to prevent burnout.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Performance Chart */}
      <PerformanceChart
        data={performanceData}
        courses={courses}
        title="Recent Performance Trends"
        height={300}
      />
    </div>
  );
}