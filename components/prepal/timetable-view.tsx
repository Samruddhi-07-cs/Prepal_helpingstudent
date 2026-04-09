"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import type { Subject } from "./dashboard"

interface TimetableViewProps {
  subjects: Subject[]
  semester: number
  year: number
}

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"]
const timeSlots = [
  { start: "09:00", end: "10:00" },
  { start: "10:00", end: "11:00" },
  { start: "11:00", end: "12:00" },
  { start: "14:00", end: "15:00" },
  { start: "15:00", end: "16:00" },
  { start: "16:00", end: "17:00" },
]

// Generate a consistent timetable based on subjects
function generateTimetable(subjects: Subject[]) {
  const schedule: { [key: string]: { subject: Subject; type: "lecture" | "lab" | "tutorial" }[] } = {}
  
  days.forEach(day => {
    schedule[day] = []
  })
  
  subjects.forEach((subject, index) => {
    // Assign 2-3 slots per subject across the week
    const dayIndex = index % 5
    const slotIndex = (index * 2) % 6
    
    schedule[days[dayIndex]].push({
      subject,
      type: "lecture"
    })
    
    // Add a lab or tutorial on another day
    const secondDayIndex = (dayIndex + 2) % 5
    schedule[days[secondDayIndex]].push({
      subject,
      type: index % 2 === 0 ? "lab" : "tutorial"
    })
  })
  
  return schedule
}

export function TimetableView({ subjects, semester, year }: TimetableViewProps) {
  const timetable = generateTimetable(subjects)
  
  const getTypeColor = (type: "lecture" | "lab" | "tutorial") => {
    switch (type) {
      case "lecture":
        return "bg-primary/20 text-primary border-primary/30"
      case "lab":
        return "bg-chart-2/20 text-chart-2 border-chart-2/30"
      case "tutorial":
        return "bg-warning/20 text-warning border-warning/30"
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Timetable</h1>
        <p className="text-muted-foreground">
          Year {year}, Semester {semester} - Weekly Schedule
        </p>
      </div>
      
      <div className="flex gap-2 flex-wrap">
        <Badge className="bg-primary/20 text-primary border-primary/30">Lecture</Badge>
        <Badge className="bg-chart-2/20 text-chart-2 border-chart-2/30">Lab</Badge>
        <Badge className="bg-warning/20 text-warning border-warning/30">Tutorial</Badge>
      </div>
      
      {/* Desktop View */}
      <Card className="bg-card border-border hidden lg:block overflow-hidden">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="p-4 text-left text-sm font-medium text-muted-foreground w-24">Time</th>
                  {days.map(day => (
                    <th key={day} className="p-4 text-left text-sm font-medium text-muted-foreground">
                      {day}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {timeSlots.map((slot, slotIndex) => (
                  <tr key={slot.start} className="border-b border-border last:border-0">
                    <td className="p-4 text-sm text-muted-foreground whitespace-nowrap">
                      {slot.start} - {slot.end}
                    </td>
                    {days.map(day => {
                      const daySchedule = timetable[day]
                      const classItem = daySchedule[slotIndex % daySchedule.length]
                      const hasClass = slotIndex < 3 ? slotIndex < daySchedule.length : (slotIndex - 3) < daySchedule.length
                      
                      if (!hasClass || !classItem) {
                        return (
                          <td key={`${day}-${slot.start}`} className="p-2">
                            <div className="h-16 rounded-lg border border-dashed border-border/50" />
                          </td>
                        )
                      }
                      
                      return (
                        <td key={`${day}-${slot.start}`} className="p-2">
                          <div className={cn(
                            "h-16 rounded-lg border p-2 flex flex-col justify-between",
                            getTypeColor(classItem.type)
                          )}>
                            <p className="text-xs font-medium truncate">{classItem.subject.code}</p>
                            <p className="text-xs capitalize opacity-80">{classItem.type}</p>
                          </div>
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
      
      {/* Mobile View */}
      <div className="space-y-4 lg:hidden">
        {days.map(day => (
          <Card key={day} className="bg-card border-border">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">{day}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {timetable[day].length > 0 ? (
                timetable[day].map((item, index) => (
                  <div
                    key={`${day}-${index}`}
                    className={cn(
                      "p-3 rounded-lg border",
                      getTypeColor(item.type)
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-sm">{item.subject.name}</p>
                        <p className="text-xs opacity-80">{item.subject.code}</p>
                      </div>
                      <Badge className={cn("capitalize text-xs", getTypeColor(item.type))}>
                        {item.type}
                      </Badge>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground text-center py-4">No classes</p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
