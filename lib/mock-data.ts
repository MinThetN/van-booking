import type { Van, Route, Booking, User } from "./types"

export const mockVans: Van[] = [
  {
    id: "1",
    name: "Comfort Express",
    capacity: 12,
    type: "standard",
    amenities: ["AC", "WiFi", "USB Charging"],
    pricePerKm: 2.5,
    image: "/modern-white-van.png",
  },
  {
    id: "2",
    name: "Luxury Cruiser",
    capacity: 8,
    type: "luxury",
    amenities: ["AC", "WiFi", "USB Charging", "Leather Seats", "Entertainment System"],
    pricePerKm: 4.0,
    image: "/luxury-black-van-interior.png",
  },
  {
    id: "3",
    name: "City Shuttle",
    capacity: 6,
    type: "mini",
    amenities: ["AC", "USB Charging"],
    pricePerKm: 1.8,
    image: "/compact-city-van.png",
  },
]

export const mockRoutes: Route[] = [
  {
    id: "1",
    from: "New York",
    to: "Boston",
    distance: 215,
    estimatedDuration: 240,
    stops: ["Hartford", "Springfield"],
  },
  {
    id: "2",
    from: "Los Angeles",
    to: "San Francisco",
    distance: 380,
    estimatedDuration: 360,
    stops: ["Bakersfield", "Fresno"],
  },
  {
    id: "3",
    from: "Chicago",
    to: "Detroit",
    distance: 280,
    estimatedDuration: 300,
    stops: ["Kalamazoo"],
  },
  {
    id: "4",
    from: "Miami",
    to: "Orlando",
    distance: 235,
    estimatedDuration: 210,
    stops: ["Fort Lauderdale", "West Palm Beach"],
  },
]

export const mockUsers: User[] = [
  {
    id: "1",
    email: "john.doe@example.com",
    name: "John Doe",
    phone: "+1-555-0123",
    createdAt: new Date("2024-01-15"),
  },
]

export const mockBookings: Booking[] = [
  {
    id: "1",
    userId: "1",
    vanId: "1",
    routeId: "1",
    date: new Date("2024-12-25"),
    time: "09:00",
    selectedSeats: [1, 2],
    totalPrice: 537.5,
    status: "confirmed",
    passengerCount: 2,
    createdAt: new Date("2024-12-20"),
  },
]

// Generate seats for a van based on capacity
export const generateSeats = (capacity: number) => {
  const seats = []
  for (let i = 1; i <= capacity; i++) {
    seats.push({
      id: i.toString(),
      number: i,
      isAvailable: Math.random() > 0.3, // 70% chance of being available
      type: i % 4 === 1 || i % 4 === 0 ? "window" : i % 4 === 2 ? "aisle" : "middle",
    })
  }
  return seats
}

export const timeSlots = [
  "06:00",
  "07:00",
  "08:00",
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
  "18:00",
  "19:00",
  "20:00",
  "21:00",
]
