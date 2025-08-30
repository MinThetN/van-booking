"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Clock, Navigation } from "lucide-react"
import { mockRoutes } from "@/lib/mock-data"
import type { Route } from "@/lib/types"

interface RouteSelectorProps {
  selectedRoute: Route | null
  onRouteSelect: (route: Route) => void
}

export function RouteSelector({ selectedRoute, onRouteSelect }: RouteSelectorProps) {
  const [searchFrom, setSearchFrom] = useState("")
  const [searchTo, setSearchTo] = useState("")

  const filteredRoutes = mockRoutes.filter((route) => {
    const fromMatch = route.from.toLowerCase().includes(searchFrom.toLowerCase())
    const toMatch = route.to.toLowerCase().includes(searchTo.toLowerCase())
    return fromMatch && toMatch
  })

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    return `${hours}h ${mins}m`
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Select Your Route</h2>
        <p className="text-gray-600">Choose your departure and destination cities</p>
      </div>

      {/* Search Filters */}
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">From</label>
          <input
            type="text"
            placeholder="Search departure city..."
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={searchFrom}
            onChange={(e) => setSearchFrom(e.target.value)}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">To</label>
          <input
            type="text"
            placeholder="Search destination city..."
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={searchTo}
            onChange={(e) => setSearchTo(e.target.value)}
          />
        </div>
      </div>

      {/* Routes Grid */}
      <div className="grid gap-4">
        {filteredRoutes.map((route) => (
          <Card
            key={route.id}
            className={`cursor-pointer transition-all hover:shadow-md ${
              selectedRoute?.id === route.id ? "ring-2 ring-blue-500 bg-blue-50" : ""
            }`}
            onClick={() => onRouteSelect(route)}
          >
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center space-x-2">
                  <MapPin className="h-5 w-5 text-blue-600" />
                  <span>
                    {route.from} → {route.to}
                  </span>
                </CardTitle>
                <Badge variant="secondary">{route.distance} km</Badge>
              </div>
              <CardDescription className="flex items-center space-x-4">
                <span className="flex items-center space-x-1">
                  <Clock className="h-4 w-4" />
                  <span>{formatDuration(route.estimatedDuration)}</span>
                </span>
                <span className="flex items-center space-x-1">
                  <Navigation className="h-4 w-4" />
                  <span>{route.stops.length} stops</span>
                </span>
              </CardDescription>
            </CardHeader>
            {route.stops.length > 0 && (
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  <span className="text-sm text-gray-600">Stops:</span>
                  {route.stops.map((stop, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {stop}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            )}
          </Card>
        ))}
      </div>

      {filteredRoutes.length === 0 && (
        <div className="text-center py-8">
          <MapPin className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500">No routes found matching your search criteria</p>
        </div>
      )}
    </div>
  )
}
