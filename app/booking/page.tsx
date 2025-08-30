"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/layout/header"
import { RouteSelector } from "@/components/booking/route-selector"
import { VanSelector } from "@/components/booking/van-selector"
import { DateTimeSelector } from "@/components/booking/date-time-selector"
import { PassengerSelector } from "@/components/booking/passenger-selector"
import { BookingSummary } from "@/components/booking/booking-summary"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ChevronLeft, ChevronRight } from "lucide-react"
import type { Route, Van } from "@/lib/types"

const STEPS = [
  { id: 1, title: "Select Route", description: "Choose your departure and destination" },
  { id: 2, title: "Choose Van", description: "Pick your preferred vehicle" },
  { id: 3, title: "Date & Time", description: "Select departure date and time" },
  { id: 4, title: "Passengers", description: "Choose number of passengers" },
  { id: 5, title: "Select Seats", description: "Pick your seats" },
]

export default function BookingPage() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(1)
  const [selectedRoute, setSelectedRoute] = useState<Route | null>(null)
  const [selectedVan, setSelectedVan] = useState<Van | null>(null)
  const [selectedDate, setSelectedDate] = useState("")
  const [selectedTime, setSelectedTime] = useState("")
  const [passengerCount, setPassengerCount] = useState(1)
  const [selectedSeats, setSelectedSeats] = useState<number[]>([])

  const canProceedToNext = () => {
    switch (currentStep) {
      case 1:
        return selectedRoute !== null
      case 2:
        return selectedVan !== null
      case 3:
        return selectedDate && selectedTime
      case 4:
        return passengerCount > 0
      case 5:
        return selectedSeats.length === passengerCount
      default:
        return false
    }
  }

  const handleNext = () => {
    if (currentStep < STEPS.length) {
      setCurrentStep(currentStep + 1)
    } else {
      // Navigate to seat selection
      router.push("/booking/seats")
    }
  }

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return <RouteSelector selectedRoute={selectedRoute} onRouteSelect={setSelectedRoute} />
      case 2:
        return <VanSelector selectedVan={selectedVan} onVanSelect={setSelectedVan} selectedRoute={selectedRoute} />
      case 3:
        return (
          <DateTimeSelector
            selectedDate={selectedDate}
            selectedTime={selectedTime}
            onDateSelect={setSelectedDate}
            onTimeSelect={setSelectedTime}
          />
        )
      case 4:
        return (
          <PassengerSelector
            passengerCount={passengerCount}
            onPassengerCountChange={setPassengerCount}
            selectedVan={selectedVan}
          />
        )
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {STEPS.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div
                  className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                    currentStep >= step.id ? "bg-blue-600 border-blue-600 text-white" : "border-gray-300 text-gray-500"
                  }`}
                >
                  {step.id}
                </div>
                <div className="ml-3 hidden md:block">
                  <p className={`text-sm font-medium ${currentStep >= step.id ? "text-blue-600" : "text-gray-500"}`}>
                    {step.title}
                  </p>
                  <p className="text-xs text-gray-500">{step.description}</p>
                </div>
                {index < STEPS.length - 1 && (
                  <div className="flex-1 mx-4 h-0.5 bg-gray-300 hidden md:block">
                    <div
                      className={`h-full transition-all duration-300 ${
                        currentStep > step.id ? "bg-blue-600" : "bg-gray-300"
                      }`}
                      style={{ width: currentStep > step.id ? "100%" : "0%" }}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <Card>
              <CardContent className="p-6">{renderStepContent()}</CardContent>
            </Card>

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-6">
              <Button variant="outline" onClick={handlePrevious} disabled={currentStep === 1}>
                <ChevronLeft className="mr-2 h-4 w-4" />
                Previous
              </Button>
              <Button onClick={handleNext} disabled={!canProceedToNext()} className="bg-blue-600 hover:bg-blue-700">
                {currentStep === STEPS.length - 1 ? "Select Seats" : "Next"}
                <ChevronRight className="ml-2 h-4 w-4" />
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
