"use client"

import { CheckCircle2, Circle, ArrowRight } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"
import type { Subject } from "./dashboard"

interface RoadmapViewProps {
  subjects: Subject[]
  selectedYear: number
  onYearSelect: (year: number) => void
}

export function RoadmapView({ subjects, selectedYear, onYearSelect }: RoadmapViewProps) {
  const years = [1, 2, 3, 4]
  
  const getYearStats = (year: number) => {
    const yearSubjects = subjects.filter(s => s.year === year)
    const completed = yearSubjects.filter(s => s.status === "completed").length
    const total = yearSubjects.length
    const progress = total > 0 ? Math.round((completed / total) * 100) : 0
    const totalCredits = yearSubjects.reduce((acc, s) => acc + s.credits, 0)
    const completedCredits = yearSubjects.filter(s => s.status === "completed").reduce((acc, s) => acc + s.credits, 0)
    
    return { completed, total, progress, totalCredits, completedCredits, subjects: yearSubjects }
  }

  const getSemesterSubjects = (year: number, sem: number) => {
    return subjects.filter(s => s.year === year && s.semester === sem)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">4-Year Roadmap</h1>
        <p className="text-muted-foreground">
          Your complete engineering journey at a glance
        </p>
      </div>
      
      {/* Year Progress Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {years.map((year, index) => {
          const stats = getYearStats(year)
          const isActive = year === selectedYear
          const isPast = stats.progress === 100
          
          return (
            <button
              key={year}
              onClick={() => onYearSelect(year)}
              className={cn(
                "text-left transition-all",
                isActive && "scale-[1.02]"
              )}
            >
              <Card className={cn(
                "bg-card border-border h-full transition-all",
                isActive && "ring-2 ring-primary",
                isPast && "border-success/50"
              )}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-medium text-muted-foreground">Year {year}</span>
                    {isPast ? (
                      <CheckCircle2 className="h-5 w-5 text-success" />
                    ) : (
                      <Circle className={cn(
                        "h-5 w-5",
                        isActive ? "text-primary" : "text-muted-foreground/50"
                      )} />
                    )}
                  </div>
                  <div className="space-y-2">
                    <Progress 
                      value={stats.progress} 
                      className={cn(
                        "h-2",
                        isPast && "[&>div]:bg-success"
                      )} 
                    />
                    <div className="flex justify-between text-xs">
                      <span className="text-muted-foreground">{stats.completed}/{stats.total} subjects</span>
                      <span className={cn(
                        "font-medium",
                        isPast ? "text-success" : isActive ? "text-primary" : "text-muted-foreground"
                      )}>
                        {stats.progress}%
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {stats.completedCredits}/{stats.totalCredits} credits
                    </p>
                  </div>
                </CardContent>
              </Card>
            </button>
          )
        })}
      </div>
      
      {/* Timeline View */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-lg">Year {selectedYear} Details</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-6">
            {[selectedYear * 2 - 1, selectedYear * 2].map((sem, semIndex) => {
              const semSubjects = getSemesterSubjects(selectedYear, sem)
              const completed = semSubjects.filter(s => s.status === "completed").length
              const progress = semSubjects.length > 0 
                ? Math.round((completed / semSubjects.length) * 100) 
                : 0
              
              return (
                <div key={sem} className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold",
                      progress === 100 
                        ? "bg-success text-success-foreground" 
                        : progress > 0 
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-muted-foreground"
                    )}>
                      S{sem}
                    </div>
                    <div>
                      <p className="font-semibold">Semester {sem}</p>
                      <p className="text-xs text-muted-foreground">{completed}/{semSubjects.length} completed</p>
                    </div>
                    {semIndex === 0 && (
                      <ArrowRight className="h-5 w-5 text-muted-foreground ml-auto hidden md:block" />
                    )}
                  </div>
                  
                  <div className="space-y-2 pl-[52px]">
                    {semSubjects.length > 0 ? (
                      semSubjects.map(subject => (
                        <div
                          key={subject.id}
                          className={cn(
                            "flex items-center gap-3 p-3 rounded-lg border border-border",
                            subject.status === "completed" && "bg-success/5 border-success/30",
                            subject.status === "in-progress" && "bg-primary/5 border-primary/30",
                            subject.status === "pending" && "bg-secondary/50"
                          )}
                        >
                          {subject.status === "completed" ? (
                            <CheckCircle2 className="h-4 w-4 text-success flex-shrink-0" />
                          ) : (
                            <Circle className={cn(
                              "h-4 w-4 flex-shrink-0",
                              subject.status === "in-progress" ? "text-primary" : "text-muted-foreground/50"
                            )} />
                          )}
                          <div className="min-w-0 flex-1">
                            <p className={cn(
                              "text-sm font-medium truncate",
                              subject.status === "completed" && "text-success"
                            )}>
                              {subject.name}
                            </p>
                            <p className="text-xs text-muted-foreground">{subject.code}</p>
                          </div>
                          <span className={cn(
                            "text-xs font-medium",
                            subject.status === "completed" ? "text-success" :
                            subject.status === "in-progress" ? "text-primary" :
                            "text-muted-foreground"
                          )}>
                            {subject.progress}%
                          </span>
                        </div>
                      ))
                    ) : (
                      <p className="text-sm text-muted-foreground">No subjects yet</p>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>
      
      {/* Overall Stats */}
      <Card className="bg-card border-border">
        <CardContent className="p-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div>
              <p className="text-3xl font-bold text-primary">
                {subjects.filter(s => s.status === "completed").length}
              </p>
              <p className="text-sm text-muted-foreground">Completed Subjects</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-foreground">
                {subjects.filter(s => s.status === "in-progress").length}
              </p>
              <p className="text-sm text-muted-foreground">In Progress</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-muted-foreground">
                {subjects.filter(s => s.status === "pending").length}
              </p>
              <p className="text-sm text-muted-foreground">Remaining</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-success">
                {subjects.filter(s => s.status === "completed").reduce((acc, s) => acc + s.credits, 0)}
              </p>
              <p className="text-sm text-muted-foreground">Credits Earned</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
