"use client"

import { Button } from "@/components/ui/button"
import { ChevronLeft, Apple, Facebook, Phone } from "lucide-react"
import Link from "next/link"

const CancerZodiacIcon = () => (
  <svg viewBox="0 0 100 100" className="w-8 h-8 text-white fill-current">
    <path d="M25 35c-8 0-15 7-15 15s7 15 15 15c5 0 9-2 12-5 3 3 7 5 12 5 8 0 15-7 15-15s-7-15-15-15c-5 0-9 2-12 5-3-3-7-5-12-5zm0 6c5 0 9 4 9 9s-4 9-9 9-9-4-9-9 4-9 9-9zm24 0c5 0 9 4 9 9s-4 9-9 9-9-4-9-9 4-9 9-9z" />
  </svg>
)

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-astro-gradient flex flex-col px-6 relative overflow-hidden">
      {/* Status bar mockup */}
      <div className="absolute top-0 left-0 right-0 h-12 flex items-center justify-between px-6 text-white text-sm font-medium">
        <span>17:13</span>
        <div className="flex items-center gap-1">
          <div className="w-4 h-4 bg-white/20 rounded-sm"></div>
          <div className="w-4 h-4 bg-white/40 rounded-sm"></div>
          <span className="bg-white/20 px-2 py-1 rounded text-xs">75</span>
        </div>
      </div>

      {/* Header with back button */}
      <div className="flex items-center justify-between pt-16 pb-8">
        <Link href="/">
          <ChevronLeft className="w-6 h-6 text-white" />
        </Link>
        <span className="text-white text-sm">App Store</span>
      </div>

      {/* Main content */}
      <div className="flex flex-col items-center justify-center flex-1 w-full max-w-sm mx-auto">
        {/* Logo */}
        <div className="mb-16 flex items-center gap-3">
          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
            <CancerZodiacIcon />
          </div>
          <h1 className="text-4xl font-bold text-white tracking-tight">AstroMeeting</h1>
        </div>

        {/* Legal text */}
        <div className="mb-12 text-center">
          <p className="text-white/90 text-sm leading-relaxed px-4">
            By tapping "Create Account" or "Sign In" you agree to our{" "}
            <span className="underline font-medium">Terms of Service</span>. To learn more about how we use your data,
            see our <span className="underline font-medium">Privacy Policy</span> and our{" "}
            <span className="underline font-medium">Cookie Policy</span>.
          </p>
        </div>

        {/* Login options */}
        <div className="w-full space-y-4">
          <Button
            className="w-full h-14 bg-white text-gray-900 hover:bg-gray-50 text-lg font-semibold rounded-3xl shadow-lg flex items-center justify-center gap-3"
            size="lg"
          >
            <Apple className="w-5 h-5" />
            Sign in with Apple
          </Button>

          <Button
            className="w-full h-14 bg-white text-gray-900 hover:bg-gray-50 text-lg font-semibold rounded-3xl shadow-lg flex items-center justify-center gap-3"
            size="lg"
          >
            <Facebook className="w-5 h-5" />
            Sign in with Facebook
          </Button>

          <Link href="/login/phone" className="block">
            <Button
              className="w-full h-14 bg-white text-gray-900 hover:bg-gray-50 text-lg font-semibold rounded-3xl shadow-lg flex items-center justify-center gap-3"
              size="lg"
            >
              <Phone className="w-5 h-5" />
              Sign in with phone number
            </Button>
          </Link>
        </div>

        {/* Sign up link */}
        <div className="mt-8">
          <Link href="/signup">
            <button className="text-white font-medium text-base underline">Don't have an account? Sign up</button>
          </Link>
        </div>
      </div>

      {/* Bottom indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="w-32 h-1 bg-black/30 rounded-full"></div>
      </div>
    </div>
  )
}
