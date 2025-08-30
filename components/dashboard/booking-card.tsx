"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { MapPin, Calendar, Clock, Users, Car, MoreHorizontal } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { mockRoutes, mockVans } from "@/lib/mock-data"
import type { Booking } from "@/lib/types"

interface BookingCardProps {
  booking: Booking
  onCancel?: (bookingId: string) => void
  onModify?: (bookingId: string) => void
}

export function BookingCard({ booking, onCancel, onModify }: BookingCardProps) {
  const route = mockRoutes.find((r) => r.id === booking.routeId)
  const van = mockVans.find((v) => v.id === booking.vanId)

  const getStatusColor = (status: Booking["status"]) => {
    switch (status) {
      case "confirmed":
        return "bg-green-100 text-green-800"
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "cancelled":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const isUpcoming = () => {
    const bookingDateTime = new Date(booking.date)
    bookingDateTime.setHours(Number.parseInt(booking.time.split(":")[0]), Number.parseInt(booking.time.split(":")[1]))
    return bookingDateTime > new Date()
  }

  const canCancel = booking.status === "confirmed" && isUpcoming()

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-lg flex items-center space-x-2">
              <MapPin className="h-5 w-5 text-blue-600" />
              <span>
                {route?.from} → {route?.to}
              </span>
            </CardTitle>
            <CardDescription>Booking ID: {booking.id}</CardDescription>
          </div>
          <div className="flex items-center space-x-2">
            <Badge className={getStatusColor(booking.status)}>{booking.status}</Badge>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => onModify?.(booking.id)}>View Details</DropdownMenuItem>
                {canCancel && (
                  <DropdownMenuItem onClick={() => onCancel?.(booking.id)} className="text-red-600">
                    Cancel Booking
                  </DropdownMenuItem>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Schedule & Vehicle Info */}
        <div className="grid md:grid-cols-2 gap-4 text-sm">
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <Calendar className="h-4 w-4 text-gray-500" />
              <span>{booking.date.toLocaleDateString()}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="h-4 w-4 text-gray-500" />
              <span>{booking.time}</span>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <Car className="h-4 w-4 text-gray-500" />
              <span>{van?.name}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Users className="h-4 w-4 text-gray-500" />
              <span>
                {booking.passengerCount} passenger{booking.passengerCount > 1 ? "s" : ""}
              </span>
            </div>
          </div>
        </div>

        <Separator />

        {/* Seats & Price */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600">Seats:</p>
            <div className="flex flex-wrap gap-1 mt-1">
              {booking.selectedSeats.map((seat) => (
                <Badge key={seat} variant="outline" className="text-xs">
                  {seat}
                </Badge>
              ))}
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-600">Total Paid</p>
            <p className="text-lg font-semibold text-blue-600">${booking.totalPrice.toFixed(2)}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
