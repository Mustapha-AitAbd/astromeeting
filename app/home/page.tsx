"use client"

import { Button } from "@/components/ui/button"
import { MessageCircle, User, Settings, Star, X, Heart } from "lucide-react"
import { useState } from "react"

const CancerZodiacIcon = () => (
  <svg viewBox="0 0 100 100" className="w-8 h-8 text-primary fill-current">
    <path d="M25 35c-8 0-15 7-15 15s7 15 15 15c5 0 9-2 12-5 3 3 7 5 12 5 8 0 15-7 15-15s-7-15-15-15c-5 0-9 2-12 5-3-3-7-5-12-5zm0 6c5 0 9 4 9 9s-4 9-9 9-9-4-9-9 4-9 9-9zm24 0c5 0 9 4 9 9s-4 9-9 9-9-4-9-9 4-9 9-9z" />
  </svg>
)

export default function HomePage() {
  const [currentUser] = useState({
    name: "Sarah",
    age: 25,
    distance: "2 km",
    bio: "Passionate about travel and photography. I love discovering new places and meeting interesting people.",
    images: ["/young-woman-portrait.png"],
  })

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Status bar mockup */}
      <div className="absolute top-0 left-0 right-0 h-12 flex items-center justify-between px-6 text-gray-900 text-sm font-medium bg-white z-10">
        <span>17:16</span>
        <div className="flex items-center gap-1">
          <div className="w-4 h-4 bg-gray-300 rounded-sm"></div>
          <div className="w-4 h-4 bg-gray-400 rounded-sm"></div>
          <span className="bg-gray-200 px-2 py-1 rounded text-xs">75</span>
        </div>
      </div>

      {/* Header */}
      <div className="flex items-center justify-between pt-16 pb-4 px-6 bg-white shadow-sm">
        <Button variant="ghost" size="icon" className="rounded-full">
          <User className="w-6 h-6 text-gray-600" />
        </Button>
        <div className="flex items-center gap-2">
          <CancerZodiacIcon />
          <h1 className="text-2xl font-bold text-gray-900">astromeeting</h1>
        </div>
        <Button variant="ghost" size="icon" className="rounded-full">
          <MessageCircle className="w-6 h-6 text-gray-600" />
        </Button>
      </div>

      {/* Main card area */}
      <div className="flex-1 flex items-center justify-center px-6 py-8">
        <div className="relative w-full max-w-sm">
          {/* Card */}
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
            {/* Image */}
            <div className="relative h-96 bg-gradient-to-b from-transparent to-black/50">
              <img
                src={currentUser.images[0] || "/placeholder.svg"}
                alt={currentUser.name}
                className="w-full h-full object-cover"
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>

              {/* User info overlay */}
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <div className="flex items-center gap-2 mb-2">
                  <h2 className="text-2xl font-bold">{currentUser.name}</h2>
                  <span className="text-xl">{currentUser.age}</span>
                </div>
                <div className="flex items-center gap-1 mb-3">
                  <span className="text-sm opacity-90">{currentUser.distance}</span>
                </div>
                <p className="text-sm opacity-90 line-clamp-3">{currentUser.bio}</p>
              </div>

              {/* Info button */}
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-4 right-4 bg-black/20 hover:bg-black/30 text-white rounded-full"
              >
                <Settings className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center justify-center gap-6 mt-8">
            {/* Pass button */}
            <Button
              size="icon"
              className="w-16 h-16 rounded-full bg-white shadow-lg hover:shadow-xl border border-gray-200 hover:bg-gray-50"
            >
              <X className="w-8 h-8 text-gray-500" />
            </Button>

            {/* Super like button */}
            <Button
              size="icon"
              className="w-12 h-12 rounded-full bg-blue-500 hover:bg-blue-600 shadow-lg hover:shadow-xl"
            >
              <Star className="w-6 h-6 text-white fill-current" />
            </Button>

            {/* Like button */}
            <Button
              size="icon"
              className="w-16 h-16 rounded-full bg-white shadow-lg hover:shadow-xl border border-gray-200 hover:bg-gray-50"
            >
              <Heart className="w-8 h-8 text-green-500 fill-current" />
            </Button>
          </div>
        </div>
      </div>

      {/* Bottom navigation */}
      <div className="bg-white border-t border-gray-200 px-6 py-4">
        <div className="flex items-center justify-around">
          <Button variant="ghost" size="icon" className="rounded-full">
            <CancerZodiacIcon />
          </Button>
          <Button variant="ghost" size="icon" className="rounded-full">
            <Star className="w-6 h-6 text-gray-400" />
          </Button>
          <Button variant="ghost" size="icon" className="rounded-full">
            <MessageCircle className="w-6 h-6 text-gray-400" />
          </Button>
          <Button variant="ghost" size="icon" className="rounded-full">
            <User className="w-6 h-6 text-gray-400" />
          </Button>
        </div>
      </div>
    </div>
  )
}
