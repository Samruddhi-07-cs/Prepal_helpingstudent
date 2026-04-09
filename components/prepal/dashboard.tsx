"use client"

import { useState } from "react"
import { Header } from "./header"
import { Sidebar } from "./sidebar"
import { StatsOverview } from "./stats-overview"
import { SubjectList } from "./subject-list"
import { TimetableView } from "./timetable-view"
import { RemindersPanel } from "./reminders-panel"
import { RoadmapView } from "./roadmap-view"

export type ViewType = "dashboard" | "timetable" | "roadmap" | "subjects"

export interface Subject {
  id: string
  name: string
  code: string
  semester: number
  year: number
  status: "completed" | "in-progress" | "pending"
  progress: number
  credits: number
}

export interface Reminder {
  id: string
  title: string
  subject: string
  dueDate: string
  type: "exam" | "assignment" | "study"
  completed: boolean
}

const initialSubjects: Subject[] = [
  { id: "1", name: "Engineering Mathematics I", code: "MA101", semester: 1, year: 1, status: "completed", progress: 100, credits: 4 },
  { id: "2", name: "Physics for Engineers", code: "PH101", semester: 1, year: 1, status: "completed", progress: 100, credits: 4 },
  { id: "3", name: "Programming Fundamentals", code: "CS101", semester: 1, year: 1, status: "completed", progress: 100, credits: 3 },
  { id: "4", name: "Engineering Mathematics II", code: "MA102", semester: 2, year: 1, status: "completed", progress: 100, credits: 4 },
  { id: "5", name: "Data Structures", code: "CS201", semester: 3, year: 2, status: "in-progress", progress: 65, credits: 4 },
  { id: "6", name: "Object Oriented Programming", code: "CS202", semester: 3, year: 2, status: "in-progress", progress: 45, credits: 3 },
  { id: "7", name: "Database Management", code: "CS203", semester: 3, year: 2, status: "in-progress", progress: 30, credits: 4 },
  { id: "8", name: "Discrete Mathematics", code: "MA201", semester: 3, year: 2, status: "in-progress", progress: 55, credits: 3 },
  { id: "9", name: "Computer Networks", code: "CS301", semester: 5, year: 3, status: "pending", progress: 0, credits: 4 },
  { id: "10", name: "Operating Systems", code: "CS302", semester: 5, year: 3, status: "pending", progress: 0, credits: 4 },
  { id: "11", name: "Machine Learning", code: "CS401", semester: 7, year: 4, status: "pending", progress: 0, credits: 4 },
  { id: "12", name: "Cloud Computing", code: "CS402", semester: 7, year: 4, status: "pending", progress: 0, credits: 3 },
]

const initialReminders: Reminder[] = [
  { id: "1", title: "Complete Chapter 5 - Trees", subject: "Data Structures", dueDate: "2026-04-11", type: "study", completed: false },
  { id: "2", title: "Lab Assignment 3", subject: "Database Management", dueDate: "2026-04-12", type: "assignment", completed: false },
  { id: "3", title: "Mid-term Preparation", subject: "OOP", dueDate: "2026-04-15", type: "exam", completed: false },
  { id: "4", title: "Practice Problems Set 4", subject: "Discrete Mathematics", dueDate: "2026-04-10", type: "study", completed: false },
  { id: "5", title: "Project Proposal", subject: "Database Management", dueDate: "2026-04-18", type: "assignment", completed: false },
]

export function Dashboard() {
  const [currentView, setCurrentView] = useState<ViewType>("dashboard")
  const [selectedYear, setSelectedYear] = useState(2)
  const [selectedSemester, setSelectedSemester] = useState(3)
  const [subjects, setSubjects] = useState<Subject[]>(initialSubjects)
  const [reminders, setReminders] = useState<Reminder[]>(initialReminders)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const filteredSubjects = subjects.filter(
    (s) => currentView === "dashboard" || (s.year === selectedYear && s.semester === selectedSemester)
  )

  const currentSemesterSubjects = subjects.filter(
    (s) => s.year === selectedYear && s.semester === selectedSemester
  )

  const updateSubjectProgress = (id: string, progress: number) => {
    setSubjects(subjects.map(s => {
      if (s.id === id) {
        const newStatus = progress === 100 ? "completed" : progress > 0 ? "in-progress" : "pending"
        return { ...s, progress, status: newStatus }
      }
      return s
    }))
  }

  const toggleReminder = (id: string) => {
    setReminders(reminders.map(r => 
      r.id === id ? { ...r, completed: !r.completed } : r
    ))
  }

  const stats = {
    totalSubjects: subjects.length,
    completed: subjects.filter(s => s.status === "completed").length,
    inProgress: subjects.filter(s => s.status === "in-progress").length,
    pending: subjects.filter(s => s.status === "pending").length,
    overallProgress: Math.round(
      subjects.reduce((acc, s) => acc + s.progress, 0) / subjects.length
    ),
    currentSemesterProgress: currentSemesterSubjects.length > 0 
      ? Math.round(currentSemesterSubjects.reduce((acc, s) => acc + s.progress, 0) / currentSemesterSubjects.length)
      : 0,
  }

  return (
    <div className="min-h-screen bg-background">
      <Header 
        onMenuClick={() => setSidebarOpen(!sidebarOpen)}
        selectedYear={selectedYear}
        selectedSemester={selectedSemester}
        onYearChange={setSelectedYear}
        onSemesterChange={setSelectedSemester}
      />
      
      <div className="flex">
        <Sidebar 
          currentView={currentView} 
          onViewChange={setCurrentView}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />
        
        <main className="flex-1 p-4 md:p-6 lg:p-8 md:ml-64">
          {currentView === "dashboard" && (
            <div className="space-y-6">
              <StatsOverview stats={stats} />
              
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <SubjectList 
                    subjects={currentSemesterSubjects}
                    onProgressUpdate={updateSubjectProgress}
                    title={`Semester ${selectedSemester} Subjects`}
                  />
                </div>
                <div>
                  <RemindersPanel 
                    reminders={reminders}
                    onToggle={toggleReminder}
                  />
                </div>
              </div>
            </div>
          )}
          
          {currentView === "timetable" && (
            <TimetableView 
              subjects={currentSemesterSubjects}
              semester={selectedSemester}
              year={selectedYear}
            />
          )}
          
          {currentView === "roadmap" && (
            <RoadmapView 
              subjects={subjects}
              selectedYear={selectedYear}
              onYearSelect={setSelectedYear}
            />
          )}
          
          {currentView === "subjects" && (
            <SubjectList 
              subjects={filteredSubjects}
              onProgressUpdate={updateSubjectProgress}
              title="All Subjects"
              showFilters
            />
          )}
        </main>
      </div>
    </div>
  )
}
