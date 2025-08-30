"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar, MapPin, DollarSign, Clock } from "lucide-react"
import { mockBookings } from "@/lib/mock-data"
import type { User } from "@/lib/types"

interface StatsOverviewProps {
  user: User
}

export function StatsOverview({ user }: StatsOverviewProps) {
  const userBookings = mockBookings.filter((booking) => booking.userId === user.id)

  const stats = {
    totalBookings: userBookings.length,
    upcomingBookings: userBookings.filter((booking) => {
      const bookingDate = new Date(booking.date)
      return bookingDate > new Date() && booking.status === "confirmed"
    }).length,
    totalSpent: userBookings.reduce((sum, booking) => sum + booking.totalPrice, 0),
    completedJourneys: userBookings.filter((booking) => {
      const bookingDate = new Date(booking.date)
      return bookingDate < new Date() && booking.status === "confirmed"
    }).length,
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Bookings</CardTitle>
          <Calendar className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.totalBookings}</div>
          <p className="text-xs text-muted-foreground">All time bookings</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Upcoming Trips</CardTitle>
          <Clock className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.upcomingBookings}</div>
          <p className="text-xs text-muted-foreground">Confirmed bookings</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
          <DollarSign className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">${stats.totalSpent.toFixed(2)}</div>
          <p className="text-xs text-muted-foreground">Lifetime spending</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Completed Journeys</CardTitle>
          <MapPin className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.completedJourneys}</div>
          <p className="text-xs text-muted-foreground">Successfully traveled</p>
        </CardContent>
      </Card>
    </div>
  )
}
