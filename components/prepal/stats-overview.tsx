"use client"

import { CheckCircle2, Clock, AlertCircle, TrendingUp } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

interface StatsOverviewProps {
  stats: {
    totalSubjects: number
    completed: number
    inProgress: number
    pending: number
    overallProgress: number
    currentSemesterProgress: number
  }
}

export function StatsOverview({ stats }: StatsOverviewProps) {
  const cards = [
    {
      title: "Completed",
      value: stats.completed,
      total: stats.totalSubjects,
      icon: CheckCircle2,
      color: "text-success",
      bgColor: "bg-success/10",
    },
    {
      title: "In Progress",
      value: stats.inProgress,
      total: stats.totalSubjects,
      icon: Clock,
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      title: "Pending",
      value: stats.pending,
      total: stats.totalSubjects,
      icon: AlertCircle,
      color: "text-warning",
      bgColor: "bg-warning/10",
    },
    {
      title: "Overall Progress",
      value: stats.overallProgress,
      suffix: "%",
      icon: TrendingUp,
      color: "text-chart-2",
      bgColor: "bg-chart-2/10",
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-balance">Welcome back, Student!</h1>
        <p className="text-muted-foreground">Track your academic progress and stay on top of your studies.</p>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {cards.map((card) => (
          <Card key={card.title} className="bg-card border-border">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${card.bgColor}`}>
                  <card.icon className={`h-5 w-5 ${card.color}`} />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">{card.title}</p>
                  <p className="text-xl font-bold">
                    {card.value}
                    {card.suffix && <span className="text-sm">{card.suffix}</span>}
                    {card.total && <span className="text-sm text-muted-foreground">/{card.total}</span>}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      
      <Card className="bg-card border-border">
        <CardContent className="p-4 md:p-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="font-semibold">Current Semester Progress</h3>
              <p className="text-sm text-muted-foreground">Keep up the great work!</p>
            </div>
            <div className="flex-1 max-w-md">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">Progress</span>
                <span className="text-sm font-semibold text-primary">{stats.currentSemesterProgress}%</span>
              </div>
              <Progress value={stats.currentSemesterProgress} className="h-3" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
