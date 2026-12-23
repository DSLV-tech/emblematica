'use client'

import React from 'react'
import { useCity } from '@/context/CityContext'
import type { CityConfig } from '@/data/cities'

/**
 * CitySelector — pill/chip compatto per cambiare città attiva.
 * Mostra solo le città con available: true.
 * Posizionato in alto a destra sulla mappa (z-index sopra la mappa).
 */
export default function CitySelector() {
  const { city, allCities, setCity } = useCity()
  const availableCities = allCities.filter((c: CityConfig) => c.available)

  // Non mostrare se c'è una sola città disponibile
  if (availableCities.length <= 1) return null

  return (
    <div className="flex gap-2 overflow-x-auto scrollbar-hide -mx-4 px-4 py-1">
      {availableCities.map((c: CityConfig) => {
        const isActive = c.id === city.id
        return (
          <button
            key={c.id}
            onClick={() => setCity(c.id)}
            aria-pressed={isActive}
            className={`relative flex-shrink-0 h-9 px-3.5 rounded-full border font-sans text-[13px] font-medium whitespace-nowrap transition-colors duration-150 after:absolute after:-inset-y-1 after:inset-x-0 ${
              isActive
                ? 'bg-cream border-cream text-ink'
                : 'glass text-cream/85 hover:text-cream hover:border-cream/25'
            }`}
          >
            {c.name}
          </button>
        )
      })}
    </div>
  )
}
