"use client"

import { useState } from "react"
import { 
  Calendar as CalendarIcon, 
  ChevronLeft, 
  ChevronRight, 
  Clock, 
  User, 
  Plus,
  Video,
  MapPin
} from "lucide-react"
import { format, addDays, startOfWeek, addWeeks, subWeeks } from "date-fns"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Badge } from "@/components/ui/badge"
import { mockAppointments } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

export default function AppointmentsPage() {
  const [date, setDate] = useState<Date | undefined>(new Date())
  const [currentWeek, setCurrentWeek] = useState(startOfWeek(new Date()))

  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(currentWeek, i))

  return (
    <div className="space-y-8 pb-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-headline font-bold tracking-tight">Appointments</h1>
          <p className="text-muted-foreground">Manage your schedule and client meetings.</p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" /> Schedule Meeting
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-1 h-fit">
          <CardHeader>
            <CardTitle className="text-lg">Pick a Date</CardTitle>
          </CardHeader>
          <CardContent>
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              className="rounded-md border shadow-sm w-full"
            />
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Schedule for {date ? format(date, 'MMMM do, yyyy') : 'Selected Date'}</CardTitle>
              <CardDescription>You have {mockAppointments.length} meetings scheduled.</CardDescription>
            </div>
            <div className="flex items-center gap-1">
              <Button variant="outline" size="icon" onClick={() => setCurrentWeek(subWeeks(currentWeek, 1))}>
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon" onClick={() => setCurrentWeek(addWeeks(currentWeek, 1))}>
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex gap-2 overflow-x-auto pb-4 mb-6 border-b">
              {weekDays.map((day, idx) => {
                const isToday = format(day, 'yyyy-MM-dd') === format(new Date(), 'yyyy-MM-dd')
                const isSelected = date && format(day, 'yyyy-MM-dd') === format(date, 'yyyy-MM-dd')
                return (
                  <button
                    key={idx}
                    onClick={() => setDate(day)}
                    className={cn(
                      "flex flex-col items-center justify-center min-w-[60px] p-2 rounded-lg transition-colors",
                      isSelected ? "bg-primary text-primary-foreground" : "hover:bg-muted",
                      isToday && !isSelected && "border border-primary text-primary"
                    )}
                  >
                    <span className="text-[10px] uppercase font-bold opacity-70">{format(day, 'EEE')}</span>
                    <span className="text-lg font-bold">{format(day, 'd')}</span>
                  </button>
                )
              })}
            </div>

            <div className="space-y-4">
              {mockAppointments.map((appt) => (
                <div 
                  key={appt.id} 
                  className="flex gap-4 p-4 rounded-xl border border-transparent hover:border-border hover:bg-muted/30 transition-all group"
                >
                  <div className="flex flex-col items-center justify-start pt-1 min-w-[80px]">
                    <span className="text-sm font-bold text-primary">{appt.startTime.split(' ')[0]}</span>
                    <span className="text-[10px] text-muted-foreground uppercase">{appt.startTime.split(' ')[1]}</span>
                  </div>
                  
                  <div className="flex-1 space-y-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-bold leading-none mb-1 group-hover:text-primary transition-colors">{appt.title}</h4>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <User className="h-3 w-3" /> {appt.clientName}
                        </div>
                      </div>
                      <Badge variant="outline" className="text-[10px] capitalize">{appt.status}</Badge>
                    </div>

                    <div className="flex flex-wrap gap-3">
                      <div className="flex items-center gap-1.5 text-xs bg-muted px-2 py-1 rounded-md">
                        <Clock className="h-3 w-3" /> {appt.startTime} - {appt.endTime}
                      </div>
                      <div className="flex items-center gap-1.5 text-xs bg-primary/5 text-primary px-2 py-1 rounded-md">
                        <Video className="h-3 w-3" /> Zoom Meeting
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              
              <Button variant="ghost" className="w-full border-2 border-dashed border-muted-foreground/10 h-16 hover:border-primary/20 hover:bg-primary/5">
                <Plus className="h-4 w-4 mr-2" /> Add Time Slot
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}