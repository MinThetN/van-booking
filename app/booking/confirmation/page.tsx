"use client"

import { useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import { Header } from "@/components/layout/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { CheckCircle, MapPin, Calendar, Users, Car, Download } from "lucide-react"
import { mockBookings, mockRoutes, mockVans } from "@/lib/mock-data"
import type { Booking } from "@/lib/types"
import Link from "next/link"

export default function BookingConfirmationPage() {
  const searchParams = useSearchParams()
  const bookingId = searchParams.get("bookingId")
  const [booking, setBooking] = useState<Booking | null>(null)

  useEffect(() => {
    if (bookingId) {
      const foundBooking = mockBookings.find((b) => b.id === bookingId)
      setBooking(foundBooking || null)
    }
  }, [bookingId])

  if (!booking) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <p className="text-gray-600">Booking not found</p>
          </div>
        </main>
      </div>
    )
  }

  const route = mockRoutes.find((r) => r.id === booking.routeId)
  const van = mockVans.find((v) => v.id === booking.vanId)

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    return `${hours}h ${mins}m`
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Success Header */}
        <div className="text-center mb-8">
          <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Booking Confirmed!</h1>
          <p className="text-gray-600">Your van journey has been successfully booked</p>
        </div>

        {/* Booking Details */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Booking Details</span>
              <Badge className="bg-green-100 text-green-800">Confirmed</Badge>
            </CardTitle>
            <CardDescription>Booking ID: {booking.id}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Route Information */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                <MapPin className="h-5 w-5 mr-2 text-blue-600" />
                Route Information
              </h3>
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-600">From</p>
                  <p className="font-medium">{route?.from}</p>
                </div>
                <div>
                  <p className="text-gray-600">To</p>
                  <p className="font-medium">{route?.to}</p>
                </div>
                <div>
                  <p className="text-gray-600">Distance</p>
                  <p className="font-medium">{route?.distance} km</p>
                </div>
                <div>
                  <p className="text-gray-600">Estimated Duration</p>
                  <p className="font-medium">{route ? formatDuration(route.estimatedDuration) : "N/A"}</p>
                </div>
              </div>
            </div>

            <Separator />

            {/* Schedule Information */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                <Calendar className="h-5 w-5 mr-2 text-blue-600" />
                Schedule
              </h3>
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-600">Date</p>
                  <p className="font-medium">{booking.date.toLocaleDateString()}</p>
                </div>
                <div>
                  <p className="text-gray-600">Departure Time</p>
                  <p className="font-medium">{booking.time}</p>
                </div>
              </div>
            </div>

            <Separator />

            {/* Vehicle Information */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                <Car className="h-5 w-5 mr-2 text-blue-600" />
                Vehicle
              </h3>
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-600">Van</p>
                  <p className="font-medium">{van?.name}</p>
                </div>
                <div>
                  <p className="text-gray-600">Type</p>
                  <Badge variant="outline">{van?.type}</Badge>
                </div>
              </div>
            </div>

            <Separator />

            {/* Passenger Information */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                <Users className="h-5 w-5 mr-2 text-blue-600" />
                Passengers & Seats
              </h3>
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-600">Passengers</p>
                  <p className="font-medium">{booking.passengerCount}</p>
                </div>
                <div>
                  <p className="text-gray-600">Selected Seats</p>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {booking.selectedSeats.map((seat) => (
                      <Badge key={seat} variant="outline" className="text-xs">
                        {seat}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <Separator />

            {/* Payment Information */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Payment Summary</h3>
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="flex justify-between items-center text-lg font-semibold">
                  <span>Total Paid</span>
                  <span className="text-blue-600">${booking.totalPrice.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button variant="outline" className="flex items-center bg-transparent">
            <Download className="mr-2 h-4 w-4" />
            Download Ticket
          </Button>
          <Link href="/dashboard">
            <Button className="bg-blue-600 hover:bg-blue-700">View My Bookings</Button>
          </Link>
        </div>

        {/* Important Information */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="text-lg">Important Information</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-gray-600 space-y-2">
            <p>• Please arrive at the departure location 15 minutes before scheduled time</p>
            <p>• Bring a valid ID for verification</p>
            <p>• Cancellations must be made at least 24 hours in advance</p>
            <p>• Contact support if you need to make changes to your booking</p>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
