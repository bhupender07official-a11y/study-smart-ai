import { useState } from "react";
import { CourseCard } from "@/components/CourseCard";
import { AddCourseForm } from "@/components/AddCourseForm";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search } from "lucide-react";

export default function Courses() {
  const [showAddForm, setShowAddForm] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Mock courses data - todo: remove mock functionality
  const courses = [
    {
      id: "math-201",
      name: "Linear Algebra",
      code: "MATH 201",
      color: "#3b82f6",
      difficulty: 4,
      credits: 3,
      currentGrade: 87,
      weeklyHours: 8,
      nextSession: {
        title: "Matrix Operations Review",
        date: new Date(Date.now() + 24 * 60 * 60 * 1000),
      },
    },
    {
      id: "cs-101",
      name: "Data Structures & Algorithms",
      code: "CS 101",
      color: "#10b981",
      difficulty: 5,
      credits: 4,
      currentGrade: 92,
      weeklyHours: 12,
      nextSession: {
        title: "Binary Trees Implementation",
        date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
      },
    },
    {
      id: "hist-310",
      name: "European History",
      code: "HIST 310",
      color: "#f59e0b",
      difficulty: 2,
      credits: 3,
      currentGrade: 78,
      weeklyHours: 5,
      nextSession: {
        title: "Renaissance Art Analysis",
        date: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
      },
    },
    {
      id: "phys-201",
      name: "Classical Mechanics",
      code: "PHYS 201",
      color: "#8b5cf6",
      difficulty: 4,
      credits: 4,
      currentGrade: 84,
      weeklyHours: 10,
    },
    {
      id: "eng-101",
      name: "Academic Writing",
      code: "ENG 101",
      color: "#ef4444",
      difficulty: 2,
      credits: 3,
      currentGrade: 91,
      weeklyHours: 4,
    },
  ];

  const filteredCourses = courses.filter(
    (course) =>
      course.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddCourse = (courseData: any) => {
    console.log("Adding course:", courseData);
    // TODO: Implement course addition
  };

  return (
    <div className="space-y-6" data-testid="courses-page">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">My Courses</h1>
          <p className="text-muted-foreground">
            Manage your courses and track your progress
          </p>
        </div>
        <Button onClick={() => setShowAddForm(true)} data-testid="button-add-course">
          <Plus className="h-4 w-4 mr-2" />
          Add Course
        </Button>
      </div>

      {/* Search and Filters */}
      <div className="flex items-center space-x-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search courses..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
            data-testid="input-search-courses"
          />
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-sm text-muted-foreground">
            {filteredCourses.length} of {courses.length} courses
          </span>
        </div>
      </div>

      {/* Courses Grid */}
      {filteredCourses.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredCourses.map((course) => (
            <CourseCard
              key={course.id}
              {...course}
              onEdit={() => console.log("Edit course:", course.id)}
              onDelete={() => console.log("Delete course:", course.id)}
              onViewDetails={() => console.log("View details:", course.id)}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">📚</div>
          <h3 className="text-lg font-semibold mb-2">No courses found</h3>
          <p className="text-muted-foreground mb-4">
            {searchQuery
              ? `No courses match "${searchQuery}"`
              : "Start by adding your first course"}
          </p>
          <Button onClick={() => setShowAddForm(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Add Your First Course
          </Button>
        </div>
      )}

      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <div className="text-center p-4 bg-card rounded-lg border">
          <div className="text-2xl font-bold text-primary">{courses.length}</div>
          <p className="text-sm text-muted-foreground">Total Courses</p>
        </div>
        <div className="text-center p-4 bg-card rounded-lg border">
          <div className="text-2xl font-bold text-chart-2">
            {Math.round(
              courses.reduce((acc, course) => acc + (course.currentGrade || 0), 0) /
                courses.filter((c) => c.currentGrade).length
            )}%
          </div>
          <p className="text-sm text-muted-foreground">Average Grade</p>
        </div>
        <div className="text-center p-4 bg-card rounded-lg border">
          <div className="text-2xl font-bold text-chart-3">
            {courses.reduce((acc, course) => acc + course.credits, 0)}
          </div>
          <p className="text-sm text-muted-foreground">Total Credits</p>
        </div>
        <div className="text-center p-4 bg-card rounded-lg border">
          <div className="text-2xl font-bold text-chart-4">
            {courses.reduce((acc, course) => acc + (course.weeklyHours || 0), 0)}h
          </div>
          <p className="text-sm text-muted-foreground">Weekly Hours</p>
        </div>
      </div>

      {/* Add Course Form */}
      <AddCourseForm
        open={showAddForm}
        onOpenChange={setShowAddForm}
        onSubmit={handleAddCourse}
      />
    </div>
  );
}