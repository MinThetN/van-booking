"use client"

import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Header } from "@/components/layout/header"
import { SeatMap } from "@/components/booking/seat-map"
import { BookingSummary } from "@/components/booking/booking-summary"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { ChevronLeft, CreditCard } from "lucide-react"
import { mockVans, mockRoutes, mockBookings } from "@/lib/mock-data"
import { useAuth } from "@/lib/auth-context"
import type { Route, Van, Booking } from "@/lib/types"

export default function SeatSelectionPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { user } = useAuth()

  // In a real app, these would come from URL params or state management
  const [selectedRoute, setSelectedRoute] = useState<Route | null>(null)
  const [selectedVan, setSelectedVan] = useState<Van | null>(null)
  const [selectedDate, setSelectedDate] = useState("")
  const [selectedTime, setSelectedTime] = useState("")
  const [passengerCount, setPassengerCount] = useState(1)
  const [selectedSeats, setSelectedSeats] = useState<number[]>([])
  const [isBooking, setIsBooking] = useState(false)
  const [bookingError, setBookingError] = useState("")

  useEffect(() => {
    // In a real app, you'd get this data from URL params or global state
    // For demo purposes, using the first route and van
    setSelectedRoute(mockRoutes[0])
    setSelectedVan(mockVans[0])
    setSelectedDate(new Date().toISOString().split("T")[0])
    setSelectedTime("09:00")
    setPassengerCount(2)
  }, [])

  const handleSeatSelect = (seatNumbers: number[]) => {
    setSelectedSeats(seatNumbers)
  }

  const calculateTotal = () => {
    if (!selectedRoute || !selectedVan) return 0
    return selectedVan.pricePerKm * selectedRoute.distance * passengerCount
  }

  const handleBooking = async () => {
    if (!user || !selectedRoute || !selectedVan || selectedSeats.length !== passengerCount) {
      setBookingError("Please complete all booking requirements")
      return
    }

    setIsBooking(true)
    setBookingError("")

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Create booking object
      const newBooking: Booking = {
        id: Date.now().toString(),
        userId: user.id,
        vanId: selectedVan.id,
        routeId: selectedRoute.id,
        date: new Date(selectedDate),
        time: selectedTime,
        selectedSeats: selectedSeats,
        totalPrice: calculateTotal(),
        status: "confirmed",
        passengerCount: passengerCount,
        createdAt: new Date(),
      }

      // Add to mock bookings
      mockBookings.push(newBooking)

      // Redirect to confirmation page
      router.push(`/booking/confirmation?bookingId=${newBooking.id}`)
    } catch (error) {
      setBookingError("Failed to create booking. Please try again.")
    } finally {
      setIsBooking(false)
    }
  }

  const canCompleteBooking = selectedSeats.length === passengerCount

  if (!selectedRoute || !selectedVan) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <p className="text-gray-600">Loading booking details...</p>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Seat Selection */}
          <div className="lg:col-span-2">
            <Card>
              <CardContent className="p-6">
                <SeatMap
                  selectedVan={selectedVan}
                  passengerCount={passengerCount}
                  selectedSeats={selectedSeats}
                  onSeatSelect={handleSeatSelect}
                />
              </CardContent>
            </Card>

            {/* Error Alert */}
            {bookingError && (
              <Alert variant="destructive" className="mt-4">
                <AlertDescription>{bookingError}</AlertDescription>
              </Alert>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-6">
              <Button variant="outline" onClick={() => router.back()}>
                <ChevronLeft className="mr-2 h-4 w-4" />
                Back to Booking
              </Button>
              <Button
                onClick={handleBooking}
                disabled={!canCompleteBooking || isBooking}
                className="bg-blue-600 hover:bg-blue-700"
              >
                {isBooking ? (
                  <>
                    <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    Processing...
                  </>
                ) : (
                  <>
                    <CreditCard className="mr-2 h-4 w-4" />
                    Complete Booking - ${calculateTotal().toFixed(2)}
                  </>
                )}
              </Button>
            </div>
          </div>

          {/* Booking Summary */}
          <div className="lg:col-span-1">
            <BookingSummary
              selectedRoute={selectedRoute}
              selectedVan={selectedVan}
              selectedDate={selectedDate}
              selectedTime={selectedTime}
              passengerCount={passengerCount}
              selectedSeats={selectedSeats}
            />
          </div>
        </div>
      </main>
    </div>
  )
}
