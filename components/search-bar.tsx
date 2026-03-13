"use client"

import { Search, X } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

interface SearchBarProps {
  value: string
  onChange: (value: string) => void
  resultCount: number
}

export function SearchBar({ value, onChange, resultCount }: SearchBarProps) {
  return (
    <div className="w-full">
      <div className="relative">
        <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Buscar municipio..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="h-14 w-full rounded-xl border-border bg-card pl-12 pr-12 text-lg placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-primary"
        />
        {value && (
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-2 top-1/2 h-8 w-8 -translate-y-1/2"
            onClick={() => onChange("")}
            aria-label="Limpiar búsqueda"
          >
            <X className="h-4 w-4 text-muted-foreground" />
          </Button>
        )}
      </div>
      <p className="mt-3 text-sm text-muted-foreground">
        {resultCount === 0 ? (
          "No se encontraron municipios"
        ) : (
          <>
            Mostrando <span className="font-medium text-foreground">{resultCount}</span>{" "}
            {resultCount === 1 ? "municipio" : "municipios"}
          </>
        )}
      </p>
    </div>
  )
}
