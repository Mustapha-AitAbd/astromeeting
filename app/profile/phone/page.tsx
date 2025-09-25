"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ChevronLeft, ChevronDown } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

export default function ProfilePhonePage() {
  const [countryCode, setCountryCode] = useState("+212")
  const [phoneNumber, setPhoneNumber] = useState("")

  const handleSubmit = () => {
    // Navigate to final verification
    window.location.href = "/profile/verify-final"
  }

  return (
    <div className="min-h-screen bg-white flex flex-col px-6 relative">
      {/* Status bar mockup */}
      <div className="absolute top-0 left-0 right-0 h-12 flex items-center justify-between px-6 text-gray-900 text-sm font-medium">
        <span>17:16</span>
        <div className="flex items-center gap-1">
          <div className="w-4 h-4 bg-gray-300 rounded-sm"></div>
          <div className="w-4 h-4 bg-gray-400 rounded-sm"></div>
          <span className="bg-gray-200 px-2 py-1 rounded text-xs">75</span>
        </div>
      </div>

      {/* Header with back button */}
      <div className="flex items-center pt-16 pb-8">
        <Link href="/profile/complete">
          <ChevronLeft className="w-6 h-6 text-gray-600" />
        </Link>
      </div>

      {/* Main content */}
      <div className="flex flex-col flex-1">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Vérification du numéro</h1>
          <p className="text-gray-600 text-base leading-relaxed">
            Nous devons vérifier votre numéro de téléphone pour finaliser votre profil. Un code de vérification sera
            envoyé par SMS.
          </p>
        </div>

        {/* Phone input */}
        <div className="mb-8">
          <div className="flex gap-2">
            <div className="relative">
              <button className="flex items-center gap-2 px-4 py-3 border border-gray-300 rounded-lg bg-white min-w-[100px]">
                <span className="text-gray-900 font-medium">{countryCode}</span>
                <ChevronDown className="w-4 h-4 text-gray-500" />
              </button>
            </div>
            <Input
              type="tel"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              placeholder="708255591"
              className="flex-1 h-12 text-lg border-gray-300 rounded-lg"
            />
          </div>
        </div>

        {/* Spacer */}
        <div className="flex-1"></div>

        {/* Continue button */}
        <div className="pb-8">
          <Button
            onClick={handleSubmit}
            className="w-full h-14 bg-tinder-gradient text-white hover:opacity-90 text-lg font-semibold rounded-3xl shadow-lg"
            size="lg"
          >
            Envoyer le code
          </Button>
        </div>
      </div>
    </div>
  )
}
