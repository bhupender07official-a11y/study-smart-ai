import { PerformanceChart } from "@/components/PerformanceChart";
import { MetricCard } from "@/components/MetricCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import {
  BarChart3,
  TrendingUp,
  Clock,
  Target,
  BookOpen,
  Brain,
} from "lucide-react";

export default function Analytics() {
  // Mock analytics data - todo: remove mock functionality
  const performanceData = [
    { date: "Week 1", "MATH 201": 82, "CS 101": 90, "HIST 310": 75, "PHYS 201": 78 },
    { date: "Week 2", "MATH 201": 85, "CS 101": 88, "HIST 310": 78, "PHYS 201": 82 },
    { date: "Week 3", "MATH 201": 87, "CS 101": 92, "HIST 310": 82, "PHYS 201": 85 },
    { date: "Week 4", "MATH 201": 89, "CS 101": 94, "HIST 310": 79, "PHYS 201": 88 },
    { date: "Week 5", "MATH 201": 91, "CS 101": 96, "HIST 310": 84, "PHYS 201": 90 },
    { date: "Week 6", "MATH 201": 88, "CS 101": 93, "HIST 310": 86, "PHYS 201": 87 },
  ];

  const courses = [
    { name: "MATH 201", color: "#3b82f6" },
    { name: "CS 101", color: "#10b981" },
    { name: "HIST 310", color: "#f59e0b" },
    { name: "PHYS 201", color: "#8b5cf6" },
  ];

  const studyPatterns = [
    { time: "8-10 AM", efficiency: 95, sessions: 12 },
    { time: "10-12 PM", efficiency: 88, sessions: 18 },
    { time: "2-4 PM", efficiency: 75, sessions: 8 },
    { time: "6-8 PM", efficiency: 82, sessions: 15 },
    { time: "8-10 PM", efficiency: 68, sessions: 6 },
  ];

  const courseInsights = [
    {
      name: "CS 101",
      color: "#10b981",
      trend: "up",
      improvement: "+8%",
      weeklyHours: 12,
      efficiency: 94,
      nextExam: "Oct 15",
    },
    {
      name: "MATH 201",
      color: "#3b82f6",
      trend: "down",
      improvement: "-3%",
      weeklyHours: 8,
      efficiency: 87,
      nextExam: "Oct 20",
    },
    {
      name: "HIST 310",
      color: "#f59e0b",
      trend: "up",
      improvement: "+5%",
      weeklyHours: 5,
      efficiency: 82,
      nextExam: "Nov 1",
    },
    {
      name: "PHYS 201",
      color: "#8b5cf6",
      trend: "up",
      improvement: "+12%",
      weeklyHours: 10,
      efficiency: 89,
      nextExam: "Oct 25",
    },
  ];

  return (
    <div className="space-y-6" data-testid="analytics-page">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Analytics</h1>
        <p className="text-muted-foreground">
          Insights into your study patterns and performance trends
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Overall GPA"
          value="3.72"
          description="Across all courses"
          icon={Target}
          trend={{ value: 5, label: "from last semester" }}
        />
        <MetricCard
          title="Study Efficiency"
          value="87%"
          description="Retention per hour"
          icon={Brain}
          trend={{ value: 12, label: "this month" }}
        />
        <MetricCard
          title="Weekly Hours"
          value="35h"
          description="Average study time"
          icon={Clock}
          trend={{ value: -3, label: "from last week" }}
        />
        <MetricCard
          title="Course Load"
          value={4}
          description="Active courses"
          icon={BookOpen}
        />
      </div>

      {/* Performance Chart */}
      <PerformanceChart
        data={performanceData}
        courses={courses}
        title="Performance Trends (6 Weeks)"
        height={400}
      />

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Course Insights */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <BarChart3 className="h-5 w-5 mr-2" />
              Course Performance
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {courseInsights.map((course) => (
              <div
                key={course.name}
                className="flex items-center justify-between p-3 bg-card rounded-lg border"
              >
                <div className="flex items-center space-x-3">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: course.color }}
                  />
                  <div>
                    <div className="flex items-center space-x-2">
                      <p className="font-medium">{course.name}</p>
                      <Badge
                        variant={course.trend === "up" ? "default" : "destructive"}
                      >
                        {course.improvement}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {course.weeklyHours}h/week • {course.efficiency}% efficiency
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium">Next Exam</p>
                  <p className="text-sm text-muted-foreground">{course.nextExam}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Study Time Patterns */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Clock className="h-5 w-5 mr-2" />
              Optimal Study Times
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {studyPatterns.map((pattern) => (
              <div key={pattern.time} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-medium">{pattern.time}</span>
                  <span className="text-muted-foreground">
                    {pattern.efficiency}% efficiency • {pattern.sessions} sessions
                  </span>
                </div>
                <Progress value={pattern.efficiency} className="h-2" />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* AI Insights */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Brain className="h-5 w-5 mr-2 text-primary" />
            AI-Powered Insights
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <div className="p-4 bg-primary/10 rounded-lg border border-primary/20">
              <h4 className="font-semibold text-primary mb-2">Peak Performance</h4>
              <p className="text-sm text-muted-foreground">
                Your focus is highest between 8-10 AM. Schedule challenging
                topics like MATH 201 during this window.
              </p>
            </div>
            <div className="p-4 bg-chart-2/10 rounded-lg border border-chart-2/20">
              <h4 className="font-semibold text-chart-2 mb-2">Burnout Warning</h4>
              <p className="text-sm text-muted-foreground">
                Study efficiency drops after 8 PM. Consider shorter evening
                sessions or review instead of new material.
              </p>
            </div>
            <div className="p-4 bg-chart-3/10 rounded-lg border border-chart-3/20">
              <h4 className="font-semibold text-chart-3 mb-2">Study Recommendation</h4>
              <p className="text-sm text-muted-foreground">
                HIST 310 shows improvement with 2-hour sessions. Consider
                increasing session length for this course.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}