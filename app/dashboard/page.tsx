"use client"

import { useState } from "react"
import { Header } from "@/components/layout/header"
import { BookingCard } from "@/components/dashboard/booking-card"
import { StatsOverview } from "@/components/dashboard/stats-overview"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Plus, Filter } from "lucide-react"
import { useAuth } from "@/lib/auth-context"
import { mockBookings } from "@/lib/mock-data"
import type { Booking } from "@/lib/types"
import Link from "next/link"

export default function DashboardPage() {
  const { user } = useAuth()
  const [selectedFilter, setSelectedFilter] = useState<"all" | "upcoming" | "completed" | "cancelled">("all")

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <p className="text-gray-600">Please log in to view your dashboard</p>
          </div>
        </main>
      </div>
    )
  }

  const userBookings = mockBookings.filter((booking) => booking.userId === user.id)

  const filterBookings = (bookings: Booking[]) => {
    const now = new Date()
    switch (selectedFilter) {
      case "upcoming":
        return bookings.filter((booking) => {
          const bookingDate = new Date(booking.date)
          return bookingDate > now && booking.status === "confirmed"
        })
      case "completed":
        return bookings.filter((booking) => {
          const bookingDate = new Date(booking.date)
          return bookingDate < now && booking.status === "confirmed"
        })
      case "cancelled":
        return bookings.filter((booking) => booking.status === "cancelled")
      default:
        return bookings
    }
  }

  const filteredBookings = filterBookings(userBookings)

  const handleCancelBooking = (bookingId: string) => {
    // In a real app, this would make an API call
    const booking = mockBookings.find((b) => b.id === bookingId)
    if (booking) {
      booking.status = "cancelled"
    }
    // Force re-render (in a real app, you'd use proper state management)
    window.location.reload()
  }

  const handleModifyBooking = (bookingId: string) => {
    // Navigate to booking details or modification page
    console.log("Modify booking:", bookingId)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome back, {user.name}!</h1>
          <p className="text-gray-600">Manage your bookings and track your journeys</p>
        </div>

        {/* Stats Overview */}
        <div className="mb-8">
          <StatsOverview user={user} />
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Get started with your next journey</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-4">
                <Link href="/booking">
                  <Button className="bg-blue-600 hover:bg-blue-700">
                    <Plus className="mr-2 h-4 w-4" />
                    New Booking
                  </Button>
                </Link>
                <Button variant="outline">
                  <Filter className="mr-2 h-4 w-4" />
                  Filter Bookings
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Bookings Section */}
        <Card>
          <CardHeader>
            <CardTitle>My Bookings</CardTitle>
            <CardDescription>View and manage your van bookings</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs value={selectedFilter} onValueChange={(value) => setSelectedFilter(value as any)}>
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
                <TabsTrigger value="completed">Completed</TabsTrigger>
                <TabsTrigger value="cancelled">Cancelled</TabsTrigger>
              </TabsList>

              <TabsContent value={selectedFilter} className="mt-6">
                {filteredBookings.length === 0 ? (
                  <div className="text-center py-12">
                    <div className="text-gray-400 mb-4">
                      <svg
                        className="mx-auto h-12 w-12"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                        />
                      </svg>
                    </div>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No bookings found</h3>
                    <p className="text-gray-500 mb-4">
                      {selectedFilter === "all"
                        ? "You haven't made any bookings yet."
                        : `No ${selectedFilter} bookings found.`}
                    </p>
                    <Link href="/booking">
                      <Button className="bg-blue-600 hover:bg-blue-700">
                        <Plus className="mr-2 h-4 w-4" />
                        Book Your First Journey
                      </Button>
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {filteredBookings.map((booking) => (
                      <BookingCard
                        key={booking.id}
                        booking={booking}
                        onCancel={handleCancelBooking}
                        onModify={handleModifyBooking}
                      />
                    ))}
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* Help Section */}
        <div className="mt-8">
          <Alert>
            <AlertDescription>
              Need help with your booking? Contact our support team at support@vanbooking.com or call 1-800-VAN-BOOK
            </AlertDescription>
          </Alert>
        </div>
      </main>
    </div>
  )
}
