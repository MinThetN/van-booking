"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Users, Wifi, Zap, Car, Star } from "lucide-react"
import { mockVans } from "@/lib/mock-data"
import type { Van, Route } from "@/lib/types"
import Image from "next/image"

interface VanSelectorProps {
  selectedVan: Van | null
  onVanSelect: (van: Van) => void
  selectedRoute: Route | null
}

export function VanSelector({ selectedVan, onVanSelect, selectedRoute }: VanSelectorProps) {
  const calculatePrice = (van: Van, route: Route | null) => {
    if (!route) return 0
    return van.pricePerKm * route.distance
  }

  const getVanTypeColor = (type: Van["type"]) => {
    switch (type) {
      case "luxury":
        return "bg-purple-100 text-purple-800"
      case "standard":
        return "bg-blue-100 text-blue-800"
      case "mini":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getAmenityIcon = (amenity: string) => {
    switch (amenity.toLowerCase()) {
      case "wifi":
        return <Wifi className="h-4 w-4" />
      case "usb charging":
        return <Zap className="h-4 w-4" />
      case "ac":
        return <Car className="h-4 w-4" />
      default:
        return <Star className="h-4 w-4" />
    }
  }

  if (!selectedRoute) {
    return (
      <div className="text-center py-12">
        <Car className="h-16 w-16 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">Select a Route First</h3>
        <p className="text-gray-500">Choose your departure and destination to see available vans</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Choose Your Van</h2>
        <p className="text-gray-600">
          Select from our fleet of comfortable vans for your journey from {selectedRoute.from} to {selectedRoute.to}
        </p>
      </div>

      <div className="grid gap-6">
        {mockVans.map((van) => (
          <Card
            key={van.id}
            className={`cursor-pointer transition-all hover:shadow-lg ${
              selectedVan?.id === van.id ? "ring-2 ring-blue-500 bg-blue-50" : ""
            }`}
            onClick={() => onVanSelect(van)}
          >
            <div className="md:flex">
              <div className="md:w-1/3">
                <div className="relative h-48 md:h-full">
                  <Image
                    src={van.image || "/placeholder.svg"}
                    alt={van.name}
                    fill
                    className="object-cover rounded-t-lg md:rounded-l-lg md:rounded-t-none"
                  />
                </div>
              </div>
              <div className="md:w-2/3">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xl">{van.name}</CardTitle>
                    <Badge className={getVanTypeColor(van.type)}>{van.type}</Badge>
                  </div>
                  <CardDescription className="flex items-center space-x-4">
                    <span className="flex items-center space-x-1">
                      <Users className="h-4 w-4" />
                      <span>{van.capacity} seats</span>
                    </span>
                    <span className="text-lg font-semibold text-blue-600">
                      ${calculatePrice(van, selectedRoute).toFixed(2)}
                    </span>
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Amenities</h4>
                      <div className="flex flex-wrap gap-2">
                        {van.amenities.map((amenity, index) => (
                          <Badge key={index} variant="outline" className="flex items-center space-x-1">
                            {getAmenityIcon(amenity)}
                            <span>{amenity}</span>
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-2">
                      <span className="text-sm text-gray-600">Price per km: ${van.pricePerKm}</span>
                      <Button
                        variant={selectedVan?.id === van.id ? "default" : "outline"}
                        className={selectedVan?.id === van.id ? "bg-blue-600 hover:bg-blue-700" : ""}
                      >
                        {selectedVan?.id === van.id ? "Selected" : "Select Van"}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
