"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { MapPin, Clock, Users, Calendar, Car } from "lucide-react"
import type { Van, Route } from "@/lib/types"

interface BookingSummaryProps {
  selectedRoute: Route | null
  selectedVan: Van | null
  selectedDate: string
  selectedTime: string
  passengerCount: number
  selectedSeats: number[]
}

export function BookingSummary({
  selectedRoute,
  selectedVan,
  selectedDate,
  selectedTime,
  passengerCount,
  selectedSeats,
}: BookingSummaryProps) {
  const calculateTotal = () => {
    if (!selectedRoute || !selectedVan) return 0
    return selectedVan.pricePerKm * selectedRoute.distance * passengerCount
  }

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    return `${hours}h ${mins}m`
  }

  if (!selectedRoute || !selectedVan) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Booking Summary</CardTitle>
          <CardDescription>Your booking details will appear here</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-gray-500 text-center py-4">Select a route and van to see booking summary</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="sticky top-4">
      <CardHeader>
        <CardTitle>Booking Summary</CardTitle>
        <CardDescription>Review your journey details</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Route Information */}
        <div>
          <h4 className="font-medium text-gray-900 mb-2 flex items-center">
            <MapPin className="h-4 w-4 mr-2" />
            Route
          </h4>
          <div className="text-sm text-gray-600">
            <p>
              {selectedRoute.from} → {selectedRoute.to}
            </p>
            <p className="flex items-center space-x-4 mt-1">
              <span>{selectedRoute.distance} km</span>
              <span className="flex items-center">
                <Clock className="h-3 w-3 mr-1" />
                {formatDuration(selectedRoute.estimatedDuration)}
              </span>
            </p>
          </div>
        </div>

        <Separator />

        {/* Van Information */}
        <div>
          <h4 className="font-medium text-gray-900 mb-2 flex items-center">
            <Car className="h-4 w-4 mr-2" />
            Vehicle
          </h4>
          <div className="text-sm text-gray-600">
            <p className="font-medium">{selectedVan.name}</p>
            <div className="flex items-center space-x-2 mt-1">
              <Badge variant="outline" className="text-xs">
                {selectedVan.type}
              </Badge>
              <span>{selectedVan.capacity} seats</span>
            </div>
          </div>
        </div>

        <Separator />

        {/* Date & Time */}
        {selectedDate && selectedTime && (
          <>
            <div>
              <h4 className="font-medium text-gray-900 mb-2 flex items-center">
                <Calendar className="h-4 w-4 mr-2" />
                Schedule
              </h4>
              <div className="text-sm text-gray-600">
                <p>{new Date(selectedDate).toLocaleDateString()}</p>
                <p>{selectedTime}</p>
              </div>
            </div>
            <Separator />
          </>
        )}

        {/* Passengers & Seats */}
        {passengerCount > 0 && (
          <>
            <div>
              <h4 className="font-medium text-gray-900 mb-2 flex items-center">
                <Users className="h-4 w-4 mr-2" />
                Passengers
              </h4>
              <div className="text-sm text-gray-600">
                <p>
                  {passengerCount} passenger{passengerCount > 1 ? "s" : ""}
                </p>
                {selectedSeats.length > 0 && (
                  <p className="mt-1">Seats: {selectedSeats.sort((a, b) => a - b).join(", ")}</p>
                )}
              </div>
            </div>
            <Separator />
          </>
        )}

        {/* Price Breakdown */}
        <div>
          <h4 className="font-medium text-gray-900 mb-2">Price Breakdown</h4>
          <div className="text-sm space-y-1">
            <div className="flex justify-between">
              <span>Base price per passenger:</span>
              <span>${(selectedVan.pricePerKm * selectedRoute.distance).toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Passengers:</span>
              <span>×{passengerCount}</span>
            </div>
            <Separator />
            <div className="flex justify-between font-semibold text-lg">
              <span>Total:</span>
              <span className="text-blue-600">${calculateTotal().toFixed(2)}</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
