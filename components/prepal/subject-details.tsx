"use client"

import { useState } from "react"
import { 
  ArrowLeft, 
  BookOpen, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  Plus,
  Trash2,
  FileText,
  Link as LinkIcon,
  Youtube
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"
import type { Subject } from "./dashboard"

interface Topic {
  id: string
  name: string
  completed: boolean
}

interface Resource {
  id: string
  title: string
  type: "notes" | "video" | "link"
  url: string
}

interface SubjectDetailsProps {
  subject: Subject
  onBack: () => void
  onProgressUpdate: (id: string, progress: number) => void
}

export function SubjectDetails({ subject, onBack, onProgressUpdate }: SubjectDetailsProps) {
  const [topics, setTopics] = useState<Topic[]>([
    { id: "1", name: "Introduction & Fundamentals", completed: true },
    { id: "2", name: "Core Concepts", completed: true },
    { id: "3", name: "Advanced Topics", completed: subject.progress >= 50 },
    { id: "4", name: "Practical Applications", completed: subject.progress >= 75 },
    { id: "5", name: "Revision & Practice", completed: subject.progress === 100 },
  ])
  
  const [resources, setResources] = useState<Resource[]>([
    { id: "1", title: "Lecture Notes - Unit 1", type: "notes", url: "#" },
    { id: "2", title: "Introduction Video", type: "video", url: "#" },
    { id: "3", title: "Official Documentation", type: "link", url: "#" },
  ])
  
  const [newTopic, setNewTopic] = useState("")
  const [newResource, setNewResource] = useState({ title: "", type: "notes" as Resource["type"], url: "" })

  const getStatusIcon = (status: Subject["status"]) => {
    switch (status) {
      case "completed":
        return <CheckCircle2 className="h-5 w-5 text-success" />
      case "in-progress":
        return <Clock className="h-5 w-5 text-primary" />
      case "pending":
        return <AlertCircle className="h-5 w-5 text-warning" />
    }
  }

  const getStatusBadge = (status: Subject["status"]) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-success/20 text-success border-0">Completed</Badge>
      case "in-progress":
        return <Badge className="bg-primary/20 text-primary border-0">In Progress</Badge>
      case "pending":
        return <Badge className="bg-warning/20 text-warning border-0">Pending</Badge>
    }
  }

  const toggleTopic = (id: string) => {
    const newTopics = topics.map(t => 
      t.id === id ? { ...t, completed: !t.completed } : t
    )
    setTopics(newTopics)
    
    // Update overall progress based on completed topics
    const completedCount = newTopics.filter(t => t.completed).length
    const newProgress = Math.round((completedCount / newTopics.length) * 100)
    onProgressUpdate(subject.id, newProgress)
  }

  const addTopic = () => {
    if (newTopic.trim()) {
      setTopics([...topics, { id: Date.now().toString(), name: newTopic, completed: false }])
      setNewTopic("")
    }
  }

  const deleteTopic = (id: string) => {
    setTopics(topics.filter(t => t.id !== id))
  }

  const addResource = () => {
    if (newResource.title.trim() && newResource.url.trim()) {
      setResources([...resources, { ...newResource, id: Date.now().toString() }])
      setNewResource({ title: "", type: "notes", url: "" })
    }
  }

  const deleteResource = (id: string) => {
    setResources(resources.filter(r => r.id !== id))
  }

  const getResourceIcon = (type: Resource["type"]) => {
    switch (type) {
      case "notes":
        return <FileText className="h-4 w-4" />
      case "video":
        return <Youtube className="h-4 w-4" />
      case "link":
        return <LinkIcon className="h-4 w-4" />
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button 
          variant="ghost" 
          size="icon"
          onClick={onBack}
          className="shrink-0"
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 flex-wrap">
            {getStatusIcon(subject.status)}
            <h1 className="text-2xl font-bold tracking-tight truncate">{subject.name}</h1>
            {getStatusBadge(subject.status)}
          </div>
          <p className="text-muted-foreground mt-1">
            {subject.code} | Year {subject.year}, Semester {subject.semester} | {subject.credits} Credits
          </p>
        </div>
      </div>

      {/* Progress Card */}
      <Card className="bg-card border-border">
        <CardContent className="pt-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-primary" />
              <span className="font-medium">Overall Progress</span>
            </div>
            <span className="text-2xl font-bold text-primary">{subject.progress}%</span>
          </div>
          <Progress value={subject.progress} className="h-3" />
          <div className="mt-4">
            <label className="text-sm text-muted-foreground block mb-3">
              Adjust Progress Manually
            </label>
            <Slider
              value={[subject.progress]}
              onValueChange={([value]) => onProgressUpdate(subject.id, value)}
              max={100}
              step={5}
              className="w-full"
            />
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <Tabs defaultValue="topics" className="w-full">
        <TabsList className="w-full grid grid-cols-2 bg-secondary">
          <TabsTrigger value="topics">Topics</TabsTrigger>
          <TabsTrigger value="resources">Resources</TabsTrigger>
        </TabsList>

        <TabsContent value="topics" className="mt-4">
          <Card className="bg-card border-border">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Study Topics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {topics.map((topic, index) => (
                <div 
                  key={topic.id}
                  className={cn(
                    "flex items-center gap-3 p-3 rounded-lg border transition-colors",
                    topic.completed 
                      ? "bg-success/10 border-success/30" 
                      : "bg-secondary/30 border-border"
                  )}
                >
                  <Checkbox
                    checked={topic.completed}
                    onCheckedChange={() => toggleTopic(topic.id)}
                    className="data-[state=checked]:bg-success data-[state=checked]:border-success"
                  />
                  <span className={cn(
                    "flex-1 text-sm",
                    topic.completed && "line-through text-muted-foreground"
                  )}>
                    {index + 1}. {topic.name}
                  </span>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-muted-foreground hover:text-destructive"
                    onClick={() => deleteTopic(topic.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}

              <div className="flex gap-2 pt-2">
                <Input
                  placeholder="Add new topic..."
                  value={newTopic}
                  onChange={(e) => setNewTopic(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && addTopic()}
                  className="bg-secondary border-border"
                />
                <Button onClick={addTopic} className="shrink-0">
                  <Plus className="h-4 w-4 mr-1" />
                  Add
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="resources" className="mt-4">
          <Card className="bg-card border-border">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Study Resources</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {resources.map((resource) => (
                <div 
                  key={resource.id}
                  className="flex items-center gap-3 p-3 rounded-lg bg-secondary/30 border border-border"
                >
                  <div className={cn(
                    "h-8 w-8 rounded-lg flex items-center justify-center",
                    resource.type === "notes" && "bg-primary/20 text-primary",
                    resource.type === "video" && "bg-destructive/20 text-destructive",
                    resource.type === "link" && "bg-chart-2/20 text-chart-2"
                  )}>
                    {getResourceIcon(resource.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{resource.title}</p>
                    <p className="text-xs text-muted-foreground capitalize">{resource.type}</p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-muted-foreground hover:text-destructive shrink-0"
                    onClick={() => deleteResource(resource.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}

              <div className="space-y-2 pt-2">
                <div className="flex gap-2">
                  <Input
                    placeholder="Resource title..."
                    value={newResource.title}
                    onChange={(e) => setNewResource({ ...newResource, title: e.target.value })}
                    className="bg-secondary border-border"
                  />
                  <select
                    value={newResource.type}
                    onChange={(e) => setNewResource({ ...newResource, type: e.target.value as Resource["type"] })}
                    className="px-3 rounded-md bg-secondary border border-border text-sm"
                  >
                    <option value="notes">Notes</option>
                    <option value="video">Video</option>
                    <option value="link">Link</option>
                  </select>
                </div>
                <div className="flex gap-2">
                  <Input
                    placeholder="Resource URL..."
                    value={newResource.url}
                    onChange={(e) => setNewResource({ ...newResource, url: e.target.value })}
                    className="bg-secondary border-border"
                  />
                  <Button onClick={addResource} className="shrink-0">
                    <Plus className="h-4 w-4 mr-1" />
                    Add
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
