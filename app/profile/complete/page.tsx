"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { ChevronLeft, Camera, MapPin } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

export default function ProfileCompletePage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    dateOfBirth: "",
    placeOfBirth: "",
    gender: "",
    minAge: [18],
    maxAge: [35],
    maxDistance: [50],
  })

  const handleSubmit = () => {
    // Save profile data and navigate to phone verification
    console.log("Profile data:", formData)
    window.location.href = "/profile/phone"
  }

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Status bar mockup */}
      <div className="absolute top-0 left-0 right-0 h-12 flex items-center justify-between px-6 text-gray-900 text-sm font-medium">
        <span>17:16</span>
        <div className="flex items-center gap-1">
          <div className="w-4 h-4 bg-gray-300 rounded-sm"></div>
          <div className="w-4 h-4 bg-gray-400 rounded-sm"></div>
          <span className="bg-gray-200 px-2 py-1 rounded text-xs">75</span>
        </div>
      </div>

      {/* Header */}
      <div className="flex items-center justify-between pt-16 pb-6 px-6">
        <Link href="/signup/verify">
          <ChevronLeft className="w-6 h-6 text-gray-600" />
        </Link>
        <h1 className="text-lg font-semibold text-gray-900">Complétez votre profil</h1>
        <div className="w-6"></div>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto px-6 pb-6">
        <div className="space-y-6">
          {/* Profile Photo */}
          <div className="flex flex-col items-center mb-8">
            <div className="w-32 h-32 bg-gray-100 rounded-full flex items-center justify-center mb-4 border-2 border-dashed border-gray-300">
              <Camera className="w-8 h-8 text-gray-400" />
            </div>
            <Button variant="outline" className="rounded-full px-6 bg-transparent">
              Ajouter une photo
            </Button>
          </div>

          {/* Name Fields */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="firstName" className="text-sm font-medium text-gray-700 mb-2 block">
                Prénom
              </Label>
              <Input
                id="firstName"
                value={formData.firstName}
                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                placeholder="Votre prénom"
                className="h-12"
              />
            </div>
            <div>
              <Label htmlFor="lastName" className="text-sm font-medium text-gray-700 mb-2 block">
                Nom
              </Label>
              <Input
                id="lastName"
                value={formData.lastName}
                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                placeholder="Votre nom"
                className="h-12"
              />
            </div>
          </div>

          {/* Date of Birth */}
          <div>
            <Label htmlFor="dateOfBirth" className="text-sm font-medium text-gray-700 mb-2 block">
              Date de naissance
            </Label>
            <Input
              id="dateOfBirth"
              type="date"
              value={formData.dateOfBirth}
              onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
              className="h-12"
            />
          </div>

          {/* Place of Birth */}
          <div>
            <Label htmlFor="placeOfBirth" className="text-sm font-medium text-gray-700 mb-2 block">
              Lieu de naissance
            </Label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                id="placeOfBirth"
                value={formData.placeOfBirth}
                onChange={(e) => setFormData({ ...formData, placeOfBirth: e.target.value })}
                placeholder="Rechercher une ville..."
                className="h-12 pl-10"
              />
            </div>
            <p className="text-xs text-gray-500 mt-1">Nous utiliserons ceci pour calculer la distance</p>
          </div>

          {/* Gender */}
          <div>
            <Label className="text-sm font-medium text-gray-700 mb-2 block">Genre</Label>
            <Select value={formData.gender} onValueChange={(value) => setFormData({ ...formData, gender: value })}>
              <SelectTrigger className="h-12">
                <SelectValue placeholder="Sélectionnez votre genre" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="homme">Homme</SelectItem>
                <SelectItem value="femme">Femme</SelectItem>
                <SelectItem value="autre">Autre</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Age Preferences */}
          <div className="space-y-4">
            <Label className="text-sm font-medium text-gray-700 block">Préférences d'âge</Label>

            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-gray-600">Âge minimum</span>
                <span className="text-sm font-medium text-gray-900">{formData.minAge[0]} ans</span>
              </div>
              <Slider
                value={formData.minAge}
                onValueChange={(value) => setFormData({ ...formData, minAge: value })}
                max={60}
                min={18}
                step={1}
                className="w-full"
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-gray-600">Âge maximum</span>
                <span className="text-sm font-medium text-gray-900">{formData.maxAge[0]} ans</span>
              </div>
              <Slider
                value={formData.maxAge}
                onValueChange={(value) => setFormData({ ...formData, maxAge: value })}
                max={60}
                min={18}
                step={1}
                className="w-full"
              />
            </div>
          </div>

          {/* Distance Preference */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <Label className="text-sm font-medium text-gray-700">Distance maximale</Label>
              <span className="text-sm font-medium text-gray-900">{formData.maxDistance[0]} km</span>
            </div>
            <Slider
              value={formData.maxDistance}
              onValueChange={(value) => setFormData({ ...formData, maxDistance: value })}
              max={100}
              min={1}
              step={1}
              className="w-full"
            />
            <p className="text-xs text-gray-500 mt-1">Personnes dans un rayon de {formData.maxDistance[0]} km</p>
          </div>
        </div>
      </div>

      {/* Continue button */}
      <div className="p-6 border-t border-gray-100">
        <Button
          onClick={handleSubmit}
          className="w-full h-14 bg-tinder-gradient text-white hover:opacity-90 text-lg font-semibold rounded-3xl shadow-lg"
          size="lg"
        >
          Continuer
        </Button>
      </div>
    </div>
  )
}
