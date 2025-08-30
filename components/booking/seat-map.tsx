"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Car, User, X } from "lucide-react"
import { generateSeats } from "@/lib/mock-data"
import type { Van, Seat } from "@/lib/types"

interface SeatMapProps {
  selectedVan: Van
  passengerCount: number
  selectedSeats: number[]
  onSeatSelect: (seatNumbers: number[]) => void
}

export function SeatMap({ selectedVan, passengerCount, selectedSeats, onSeatSelect }: SeatMapProps) {
  const [seats, setSeats] = useState<Seat[]>([])

  useEffect(() => {
    // Generate seats for the selected van
    const vanSeats = generateSeats(selectedVan.capacity)
    setSeats(vanSeats)
  }, [selectedVan.capacity])

  const handleSeatClick = (seatNumber: number) => {
    const seat = seats.find((s) => s.number === seatNumber)
    if (!seat?.isAvailable) return

    let newSelectedSeats = [...selectedSeats]

    if (selectedSeats.includes(seatNumber)) {
      // Remove seat if already selected
      newSelectedSeats = selectedSeats.filter((s) => s !== seatNumber)
    } else if (selectedSeats.length < passengerCount) {
      // Add seat if under passenger limit
      newSelectedSeats.push(seatNumber)
    }

    onSeatSelect(newSelectedSeats)
  }

  const getSeatStatus = (seat: Seat) => {
    if (!seat.isAvailable) return "occupied"
    if (selectedSeats.includes(seat.number)) return "selected"
    return "available"
  }

  const getSeatColor = (status: string) => {
    switch (status) {
      case "selected":
        return "bg-blue-600 text-white border-blue-600"
      case "occupied":
        return "bg-gray-400 text-gray-600 border-gray-400 cursor-not-allowed"
      case "available":
        return "bg-white text-gray-700 border-gray-300 hover:border-blue-400 hover:bg-blue-50"
      default:
        return "bg-white text-gray-700 border-gray-300"
    }
  }

  // Arrange seats in rows (assuming 4 seats per row for most vans)
  const arrangeSeatsInRows = () => {
    const rows = []
    const seatsPerRow = selectedVan.capacity <= 8 ? 2 : 4

    for (let i = 0; i < seats.length; i += seatsPerRow) {
      rows.push(seats.slice(i, i + seatsPerRow))
    }
    return rows
  }

  const seatRows = arrangeSeatsInRows()

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Select Your Seats</h2>
        <p className="text-gray-600">
          Choose {passengerCount} seat{passengerCount > 1 ? "s" : ""} for your journey in the {selectedVan.name}
        </p>
      </div>

      {/* Legend */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Seat Legend</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4 justify-center">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-white border-2 border-gray-300 rounded flex items-center justify-center">
                <User className="h-4 w-4 text-gray-700" />
              </div>
              <span className="text-sm">Available</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-600 border-2 border-blue-600 rounded flex items-center justify-center">
                <User className="h-4 w-4 text-white" />
              </div>
              <span className="text-sm">Selected</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gray-400 border-2 border-gray-400 rounded flex items-center justify-center">
                <X className="h-4 w-4 text-gray-600" />
              </div>
              <span className="text-sm">Occupied</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Van Layout */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Car className="h-5 w-5 text-blue-600" />
            <span>{selectedVan.name} - Seat Map</span>
          </CardTitle>
          <CardDescription>
            Capacity: {selectedVan.capacity} seats | Selected: {selectedSeats.length}/{passengerCount}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="max-w-md mx-auto">
            {/* Driver Section */}
            <div className="mb-6 p-4 bg-gray-100 rounded-lg">
              <div className="flex justify-between items-center">
                <div className="w-12 h-8 bg-gray-300 rounded flex items-center justify-center">
                  <User className="h-4 w-4 text-gray-600" />
                </div>
                <span className="text-sm text-gray-600">Driver</span>
              </div>
            </div>

            {/* Passenger Seats */}
            <div className="space-y-4">
              {seatRows.map((row, rowIndex) => (
                <div key={rowIndex} className="flex justify-center space-x-2">
                  {row.map((seat, seatIndex) => {
                    const status = getSeatStatus(seat)
                    return (
                      <Button
                        key={seat.id}
                        variant="outline"
                        className={`w-12 h-12 p-0 ${getSeatColor(status)}`}
                        onClick={() => handleSeatClick(seat.number)}
                        disabled={status === "occupied"}
                      >
                        <div className="flex flex-col items-center">
                          {status === "occupied" ? <X className="h-4 w-4" /> : <User className="h-4 w-4" />}
                          <span className="text-xs">{seat.number}</span>
                        </div>
                      </Button>
                    )
                  })}
                  {/* Add aisle space for larger vans */}
                  {row.length === 4 && rowIndex === 1 && (
                    <div className="w-4" /> // Aisle space
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Selection Summary */}
          {selectedSeats.length > 0 && (
            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <h4 className="font-medium text-blue-900 mb-2">Selected Seats</h4>
              <div className="flex flex-wrap gap-2">
                {selectedSeats
                  .sort((a, b) => a - b)
                  .map((seatNumber) => (
                    <Badge key={seatNumber} className="bg-blue-600">
                      Seat {seatNumber}
                    </Badge>
                  ))}
              </div>
            </div>
          )}

          {/* Selection Status */}
          <div className="mt-4 text-center">
            {selectedSeats.length === passengerCount ? (
              <p className="text-green-600 font-medium">
                ✓ All seats selected ({selectedSeats.length}/{passengerCount})
              </p>
            ) : (
              <p className="text-gray-600">
                Select {passengerCount - selectedSeats.length} more seat
                {passengerCount - selectedSeats.length > 1 ? "s" : ""}
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
