"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Users, Minus, Plus } from "lucide-react"
import type { Van } from "@/lib/types"

interface PassengerSelectorProps {
  passengerCount: number
  onPassengerCountChange: (count: number) => void
  selectedVan: Van | null
}

export function PassengerSelector({ passengerCount, onPassengerCountChange, selectedVan }: PassengerSelectorProps) {
  const maxPassengers = selectedVan?.capacity || 1

  const handleDecrease = () => {
    if (passengerCount > 1) {
      onPassengerCountChange(passengerCount - 1)
    }
  }

  const handleIncrease = () => {
    if (passengerCount < maxPassengers) {
      onPassengerCountChange(passengerCount + 1)
    }
  }

  if (!selectedVan) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Users className="h-5 w-5 text-blue-600" />
            <span>Passengers</span>
          </CardTitle>
          <CardDescription>Select a van first to choose passenger count</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-gray-500 text-center py-4">Van selection required</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Users className="h-5 w-5 text-blue-600" />
          <span>Passengers</span>
        </CardTitle>
        <CardDescription>How many passengers will be traveling?</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-center space-x-4">
          <Button
            variant="outline"
            size="icon"
            onClick={handleDecrease}
            disabled={passengerCount <= 1}
            className="h-10 w-10 bg-transparent"
          >
            <Minus className="h-4 w-4" />
          </Button>
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600">{passengerCount}</div>
            <div className="text-sm text-gray-600">passenger{passengerCount > 1 ? "s" : ""}</div>
          </div>
          <Button
            variant="outline"
            size="icon"
            onClick={handleIncrease}
            disabled={passengerCount >= maxPassengers}
            className="h-10 w-10"
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>
        <p className="text-center text-sm text-gray-500 mt-4">
          Maximum {maxPassengers} passengers for {selectedVan.name}
        </p>
      </CardContent>
    </Card>
  )
}
