"use client"

import { Bell, BookOpen, FileText, GraduationCap, Check } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import type { Reminder } from "./dashboard"

interface RemindersPanelProps {
  reminders: Reminder[]
  onToggle: (id: string) => void
}

export function RemindersPanel({ reminders, onToggle }: RemindersPanelProps) {
  const sortedReminders = [...reminders].sort((a, b) => {
    if (a.completed !== b.completed) return a.completed ? 1 : -1
    return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()
  })

  const getTypeIcon = (type: Reminder["type"]) => {
    switch (type) {
      case "exam":
        return <GraduationCap className="h-4 w-4" />
      case "assignment":
        return <FileText className="h-4 w-4" />
      case "study":
        return <BookOpen className="h-4 w-4" />
    }
  }

  const getTypeBadge = (type: Reminder["type"]) => {
    switch (type) {
      case "exam":
        return <Badge className="bg-destructive/20 text-destructive hover:bg-destructive/30 border-0 text-xs">Exam</Badge>
      case "assignment":
        return <Badge className="bg-chart-2/20 text-chart-2 hover:bg-chart-2/30 border-0 text-xs">Assignment</Badge>
      case "study":
        return <Badge className="bg-primary/20 text-primary hover:bg-primary/30 border-0 text-xs">Study</Badge>
    }
  }

  const formatDueDate = (dateStr: string) => {
    const date = new Date(dateStr)
    const today = new Date()
    const tomorrow = new Date(today)
    tomorrow.setDate(tomorrow.getDate() + 1)
    
    if (date.toDateString() === today.toDateString()) {
      return { text: "Today", urgent: true }
    } else if (date.toDateString() === tomorrow.toDateString()) {
      return { text: "Tomorrow", urgent: true }
    } else {
      const diff = Math.ceil((date.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
      if (diff < 0) {
        return { text: "Overdue", urgent: true }
      }
      return { text: `In ${diff} days`, urgent: diff <= 3 }
    }
  }

  const pendingCount = reminders.filter(r => !r.completed).length

  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center gap-2">
            <Bell className="h-5 w-5 text-primary" />
            Reminders
          </CardTitle>
          {pendingCount > 0 && (
            <Badge className="bg-primary text-primary-foreground">{pendingCount}</Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-2">
        {sortedReminders.length === 0 ? (
          <div className="text-center py-6 text-muted-foreground">
            <Bell className="h-8 w-8 mx-auto mb-2 opacity-50" />
            <p className="text-sm">No reminders yet</p>
          </div>
        ) : (
          sortedReminders.map((reminder) => {
            const dueInfo = formatDueDate(reminder.dueDate)
            return (
              <button
                key={reminder.id}
                onClick={() => onToggle(reminder.id)}
                className={cn(
                  "w-full text-left p-3 rounded-lg border border-border transition-all hover:border-primary/50",
                  reminder.completed 
                    ? "bg-secondary/20 opacity-60" 
                    : "bg-secondary/50"
                )}
              >
                <div className="flex items-start gap-3">
                  <div className={cn(
                    "flex h-5 w-5 items-center justify-center rounded border mt-0.5 transition-colors",
                    reminder.completed 
                      ? "bg-success border-success text-success-foreground" 
                      : "border-border"
                  )}>
                    {reminder.completed && <Check className="h-3 w-3" />}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <p className={cn(
                      "font-medium text-sm truncate",
                      reminder.completed && "line-through text-muted-foreground"
                    )}>
                      {reminder.title}
                    </p>
                    <p className="text-xs text-muted-foreground truncate">
                      {reminder.subject}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      {getTypeBadge(reminder.type)}
                      <span className={cn(
                        "text-xs",
                        dueInfo.urgent && !reminder.completed ? "text-destructive font-medium" : "text-muted-foreground"
                      )}>
                        {dueInfo.text}
                      </span>
                    </div>
                  </div>
                  
                  <div className={cn(
                    "flex h-7 w-7 items-center justify-center rounded-md",
                    reminder.type === "exam" ? "bg-destructive/10 text-destructive" :
                    reminder.type === "assignment" ? "bg-chart-2/10 text-chart-2" :
                    "bg-primary/10 text-primary"
                  )}>
                    {getTypeIcon(reminder.type)}
                  </div>
                </div>
              </button>
            )
          })
        )}
      </CardContent>
    </Card>
  )
}
