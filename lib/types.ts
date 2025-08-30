export interface User {
  id: string
  email: string
  name: string
  phone: string
  createdAt: Date
}

export interface Van {
  id: string
  name: string
  capacity: number
  type: "standard" | "luxury" | "mini"
  amenities: string[]
  pricePerKm: number
  image: string
}

export interface Route {
  id: string
  from: string
  to: string
  distance: number
  estimatedDuration: number // in minutes
  stops: string[]
}

export interface Seat {
  id: string
  number: number
  isAvailable: boolean
  type: "window" | "aisle" | "middle"
}

export interface Booking {
  id: string
  userId: string
  vanId: string
  routeId: string
  date: Date
  time: string
  selectedSeats: number[]
  totalPrice: number
  status: "pending" | "confirmed" | "cancelled"
  passengerCount: number
  createdAt: Date
}

export interface BookingFormData {
  routeId: string
  vanId: string
  date: string
  time: string
  passengerCount: number
  selectedSeats: number[]
}
