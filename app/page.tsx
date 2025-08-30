"use client"

import { useAuth } from "@/lib/auth-context"
import { AuthPage } from "@/components/auth/auth-page"
import { Header } from "@/components/layout/header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Bus, MapPin, Clock, Users } from "lucide-react"
import Link from "next/link"

function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Book Your Van Journey</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comfortable, reliable van transportation between cities. Choose your route, select your seat, and travel in
            style.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <Card>
            <CardHeader className="text-center">
              <Bus className="h-8 w-8 text-blue-600 mx-auto mb-2" />
              <CardTitle className="text-lg">Modern Vans</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-center">
                Comfortable, well-maintained vehicles with modern amenities
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="text-center">
              <MapPin className="h-8 w-8 text-blue-600 mx-auto mb-2" />
              <CardTitle className="text-lg">Multiple Routes</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-center">
                Point-to-point travel between major cities with convenient stops
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="text-center">
              <Clock className="h-8 w-8 text-blue-600 mx-auto mb-2" />
              <CardTitle className="text-lg">Flexible Times</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-center">
                Multiple departure times throughout the day to fit your schedule
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="text-center">
              <Users className="h-8 w-8 text-blue-600 mx-auto mb-2" />
              <CardTitle className="text-lg">Seat Selection</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-center">
                Choose your preferred seat with our interactive seat map
              </CardDescription>
            </CardContent>
          </Card>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <Card className="max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle className="text-2xl">Ready to Book?</CardTitle>
              <CardDescription>Start your journey by selecting a route and van</CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/booking">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                  Start Booking
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}

export default function Page() {
  const { user, isLoading } = useAuth()

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Bus className="h-12 w-12 text-blue-600 mx-auto mb-4 animate-pulse" />
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return <AuthPage />
  }

  return <HomePage />
}
