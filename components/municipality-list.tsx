"use client"

import { MapPin, FileText, ChevronRight } from "lucide-react"
import { Card } from "@/components/ui/card"
import type { Municipality } from "@/lib/municipalities"

interface MunicipalityListProps {
  municipalities: Municipality[]
  selectedMunicipality: Municipality | null
  onSelect: (municipality: Municipality) => void
}

export function MunicipalityList({
  municipalities,
  selectedMunicipality,
  onSelect,
}: MunicipalityListProps) {
  if (municipalities.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
          <MapPin className="h-8 w-8 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-medium text-foreground">
          No se encontraron municipios
        </h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Intenta con otro término de búsqueda
        </p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {municipalities.map((municipality, index) => {
        const isSelected = selectedMunicipality?.entryId === municipality.entryId

        return (
          <Card
            key={`${municipality.entryId}-${municipality.name}-${index}`}
            className={`group cursor-pointer transition-all duration-200 hover:shadow-md ${
              isSelected
                ? "border-primary bg-primary/5 ring-2 ring-primary"
                : "border-border bg-card hover:border-primary/50"
            }`}
            onClick={() => onSelect(municipality)}
          >
            <div className="flex items-center gap-3 p-4">
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-colors ${
                  isSelected
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary"
                }`}
              >
                <FileText className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="truncate font-medium text-foreground">
                  {municipality.name}
                </h3>
                {municipality.province && (
                  <p className="truncate text-sm text-muted-foreground">
                    {municipality.province}
                  </p>
                )}
              </div>
              <ChevronRight
                className={`h-5 w-5 shrink-0 transition-transform ${
                  isSelected
                    ? "text-primary"
                    : "text-muted-foreground group-hover:translate-x-1"
                }`}
              />
            </div>
          </Card>
        )
      })}
    </div>
  )
}
