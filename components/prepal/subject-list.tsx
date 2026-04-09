"use client"

import { useState } from "react"
import { CheckCircle2, Clock, AlertCircle, ChevronDown, ChevronUp } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { cn } from "@/lib/utils"
import type { Subject } from "./dashboard"

interface SubjectListProps {
  subjects: Subject[]
  onProgressUpdate: (id: string, progress: number) => void
  title: string
  showFilters?: boolean
}

export function SubjectList({ subjects, onProgressUpdate, title }: SubjectListProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null)

  const getStatusIcon = (status: Subject["status"]) => {
    switch (status) {
      case "completed":
        return <CheckCircle2 className="h-4 w-4 text-success" />
      case "in-progress":
        return <Clock className="h-4 w-4 text-primary" />
      case "pending":
        return <AlertCircle className="h-4 w-4 text-warning" />
    }
  }

  const getStatusBadge = (status: Subject["status"]) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-success/20 text-success hover:bg-success/30 border-0">Completed</Badge>
      case "in-progress":
        return <Badge className="bg-primary/20 text-primary hover:bg-primary/30 border-0">In Progress</Badge>
      case "pending":
        return <Badge className="bg-warning/20 text-warning hover:bg-warning/30 border-0">Pending</Badge>
    }
  }

  if (subjects.length === 0) {
    return (
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-lg">{title}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground">
            <p>No subjects found for this semester.</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg">{title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {subjects.map((subject) => (
          <div
            key={subject.id}
            className={cn(
              "rounded-lg border border-border bg-secondary/30 transition-all",
              expandedId === subject.id && "ring-1 ring-primary"
            )}
          >
            <button
              className="w-full p-4 flex items-center justify-between text-left"
              onClick={() => setExpandedId(expandedId === subject.id ? null : subject.id)}
            >
              <div className="flex items-center gap-3 min-w-0">
                {getStatusIcon(subject.status)}
                <div className="min-w-0">
                  <p className="font-medium truncate">{subject.name}</p>
                  <p className="text-xs text-muted-foreground">{subject.code} | {subject.credits} Credits</p>
                </div>
              </div>
              <div className="flex items-center gap-3 ml-3">
                <div className="hidden sm:flex items-center gap-2">
                  {getStatusBadge(subject.status)}
                  <span className="text-sm font-medium w-12 text-right">{subject.progress}%</span>
                </div>
                {expandedId === subject.id ? (
                  <ChevronUp className="h-4 w-4 text-muted-foreground" />
                ) : (
                  <ChevronDown className="h-4 w-4 text-muted-foreground" />
                )}
              </div>
            </button>
            
            {expandedId === subject.id && (
              <div className="px-4 pb-4 space-y-4 border-t border-border pt-4">
                <div className="flex items-center justify-between sm:hidden">
                  {getStatusBadge(subject.status)}
                  <span className="text-sm font-medium">{subject.progress}%</span>
                </div>
                
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Study Progress</span>
                    <span className="text-sm font-semibold text-primary">{subject.progress}%</span>
                  </div>
                  <Progress value={subject.progress} className="h-2" />
                </div>
                
                <div>
                  <label className="text-sm text-muted-foreground block mb-3">
                    Update Progress
                  </label>
                  <Slider
                    value={[subject.progress]}
                    onValueChange={([value]) => onProgressUpdate(subject.id, value)}
                    max={100}
                    step={5}
                    className="w-full"
                  />
                </div>
                
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1"
                    onClick={() => onProgressUpdate(subject.id, Math.min(subject.progress + 10, 100))}
                  >
                    +10%
                  </Button>
                  <Button
                    size="sm"
                    className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
                    onClick={() => onProgressUpdate(subject.id, 100)}
                  >
                    Mark Complete
                  </Button>
                </div>
              </div>
            )}
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
