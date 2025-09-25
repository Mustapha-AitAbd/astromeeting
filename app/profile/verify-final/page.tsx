"use client"

import { Button } from "@/components/ui/button"
import { ChevronLeft } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

export default function FinalVerifyPage() {
  const [code, setCode] = useState(["", "", "", "", "", ""])

  const handleSubmit = () => {
    // Navigate to home page after successful verification
    window.location.href = "/home"
  }

  const handleResend = () => {
    // Resend verification code
    console.log("Resending code...")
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
        <Link href="/profile/phone">
          <ChevronLeft className="w-6 h-6 text-gray-600" />
        </Link>
      </div>

      {/* Main content */}
      <div className="flex flex-col flex-1">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Code de vérification</h1>
          <p className="text-gray-600 text-base">
            Entrez le code à 6 chiffres envoyé au
            <br />
            <span className="font-medium">+212 708255591</span>
          </p>
        </div>

        {/* Code input */}
        <div className="mb-8">
          <div className="flex justify-center gap-4 mb-6">
            {code.map((digit, index) => (
              <div key={index} className="relative">
                <input
                  type="text"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => {
                    const newCode = [...code]
                    newCode[index] = e.target.value
                    setCode(newCode)
                  }}
                  className="w-12 h-12 text-center text-2xl font-bold text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 focus:border-primary focus:outline-none"
                />
              </div>
            ))}
          </div>

          <div className="text-center">
            <p className="text-gray-500 text-sm mb-2">Vous n'avez rien reçu ?</p>
            <button onClick={handleResend} className="text-blue-500 font-medium underline">
              Renvoyer le code
            </button>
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
            Vérifier et continuer
          </Button>
        </div>
      </div>
    </div>
  )
}
