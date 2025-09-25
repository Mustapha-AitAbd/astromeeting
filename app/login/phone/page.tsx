"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ChevronLeft, ChevronDown } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

export default function PhoneLoginPage() {
  const [countryCode, setCountryCode] = useState("+212")
  const [phoneNumber, setPhoneNumber] = useState("")

  const handleSubmit = () => {
    // Navigate to home page after successful login
    window.location.href = "/home"
  }

  return (
    <div className="min-h-screen bg-white flex flex-col px-6 relative">
      {/* Status bar mockup */}
      <div className="absolute top-0 left-0 right-0 h-12 flex items-center justify-between px-6 text-gray-900 text-sm font-medium">
        <span>17:14</span>
        <div className="flex items-center gap-1">
          <div className="w-4 h-4 bg-gray-300 rounded-sm"></div>
          <div className="w-4 h-4 bg-gray-400 rounded-sm"></div>
          <span className="bg-gray-200 px-2 py-1 rounded text-xs">75</span>
        </div>
      </div>

      {/* Header with back button */}
      <div className="flex items-center pt-16 pb-8">
        <Link href="/login">
          <ChevronLeft className="w-6 h-6 text-gray-600" />
        </Link>
      </div>

      {/* Main content */}
      <div className="flex flex-col flex-1">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">On peut avoir ton numéro ?</h1>
          <p className="text-gray-600 text-base leading-relaxed">
            On va t'envoyer un code pour vérifier que c'est vraiment toi. Des frais d'envoi de messages et d'utilisation
            des données peuvent s'appliquer.{" "}
            <span className="text-blue-500 underline">Que se passe-t-il si tu changes de numéro ?</span>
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
            Suivant
          </Button>
        </div>
      </div>

      {/* Keyboard mockup */}
      <div className="bg-gray-200 px-4 py-4 space-y-3">
        <div className="text-center text-sm text-gray-600 mb-2">
          <div className="flex justify-between">
            <span>iPhone</span>
            <span>iPhone</span>
          </div>
          <div className="flex justify-between">
            <span>0708255591</span>
            <span>+212663185037</span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {[
            { num: "1", letters: "" },
            { num: "2", letters: "ABC" },
            { num: "3", letters: "DEF" },
            { num: "4", letters: "GHI" },
            { num: "5", letters: "JKL" },
            { num: "6", letters: "MNO" },
            { num: "7", letters: "PQRS" },
            { num: "8", letters: "TUV" },
            { num: "9", letters: "WXYZ" },
          ].map((key) => (
            <button
              key={key.num}
              className="bg-white rounded-lg h-12 flex flex-col items-center justify-center shadow-sm"
            >
              <span className="text-xl font-medium text-gray-900">{key.num}</span>
              {key.letters && <span className="text-xs text-gray-500">{key.letters}</span>}
            </button>
          ))}
        </div>

        <div className="flex justify-center">
          <button className="bg-white rounded-lg h-12 w-20 flex items-center justify-center shadow-sm">
            <span className="text-xl font-medium text-gray-900">0</span>
          </button>
        </div>

        <div className="flex justify-center">
          <button className="w-8 h-8 rounded bg-gray-300 flex items-center justify-center">
            <span className="text-gray-600">🌐</span>
          </button>
        </div>
      </div>

      {/* Bottom indicator */}
      <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2">
        <div className="w-32 h-1 bg-black/30 rounded-full"></div>
      </div>
    </div>
  )
}
