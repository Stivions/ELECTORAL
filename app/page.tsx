"use client"

import { useState, useMemo } from "react"
import { Header } from "@/components/header"
import { SearchBar } from "@/components/search-bar"
import { MunicipalityList } from "@/components/municipality-list"
import { PDFViewer } from "@/components/pdf-viewer"
import { municipalities, type Municipality } from "@/lib/municipalities"
import { FileText, Shield, Building2, ArrowLeft, Github, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedMunicipality, setSelectedMunicipality] = useState<Municipality | null>(null)

  const filteredMunicipalities = useMemo(() => {
    if (!searchQuery.trim()) return municipalities

    const query = searchQuery.toLowerCase().trim()
    return municipalities.filter(
      (m) =>
        m.name.toLowerCase().includes(query) ||
        m.province?.toLowerCase().includes(query)
    )
  }, [searchQuery])

  const handleSelectMunicipality = (municipality: Municipality) => {
    setSelectedMunicipality(municipality)
  }

  const handleClosePdfViewer = () => {
    setSelectedMunicipality(null)
  }

  // Agrupar municipios por provincia para estadísticas
  const provinces = useMemo(() => {
    const unique = new Set(municipalities.map((m) => m.province))
    return unique.size
  }, [])

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />

      <main className="container mx-auto flex-1 px-4 py-6 lg:px-8 lg:py-8">
        {/* Hero Section */}
        <section className="mb-8 text-center lg:mb-12">
          <h1 className="text-pretty text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Portal de Transparencia Municipal
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-base text-muted-foreground sm:text-lg">
            Consulta los documentos de transparencia de los municipios de la República Dominicana
            a través del repositorio oficial de la Junta Central Electoral.
          </p>

          {/* Badges */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <div className="flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm text-primary">
              <Shield className="h-4 w-4" />
              <span>Datos Oficiales</span>
            </div>
            <div className="flex items-center gap-2 rounded-full bg-accent/10 px-4 py-2 text-sm text-accent">
              <Building2 className="h-4 w-4" />
              <span>{municipalities.length} Municipios</span>
            </div>
            <div className="flex items-center gap-2 rounded-full bg-muted px-4 py-2 text-sm text-muted-foreground">
              <FileText className="h-4 w-4" />
              <span>{provinces} Provincias</span>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
          {/* Left Panel - Search and List */}
          <div className={`space-y-6 ${selectedMunicipality ? "hidden lg:block" : ""}`}>
            <SearchBar
              value={searchQuery}
              onChange={setSearchQuery}
              resultCount={filteredMunicipalities.length}
            />

            <div className="max-h-[calc(100vh-400px)] overflow-y-auto rounded-xl border border-border bg-card p-4 lg:max-h-[calc(100vh-350px)]">
              <MunicipalityList
                municipalities={filteredMunicipalities}
                selectedMunicipality={selectedMunicipality}
                onSelect={handleSelectMunicipality}
              />
            </div>
          </div>

          {/* Right Panel - PDF Viewer */}
          <div
            className={`${
              selectedMunicipality
                ? "fixed inset-0 z-40 bg-background p-4 lg:relative lg:inset-auto lg:z-auto lg:p-0"
                : "hidden lg:block"
            }`}
          >
            {selectedMunicipality ? (
              <>
                {/* Mobile back button */}
                <div className="mb-4 lg:hidden">
                  <Button
                    variant="ghost"
                    onClick={handleClosePdfViewer}
                    className="gap-2"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Volver a la lista
                  </Button>
                </div>
                <div className="h-[calc(100vh-120px)] lg:h-[calc(100vh-250px)]">
                  <PDFViewer
                    municipality={selectedMunicipality}
                    onClose={handleClosePdfViewer}
                  />
                </div>
              </>
            ) : (
              <div className="flex h-[calc(100vh-350px)] flex-col items-center justify-center rounded-xl border border-dashed border-border bg-muted/30 p-8 text-center">
                <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-muted">
                  <FileText className="h-10 w-10 text-muted-foreground" />
                </div>
                <h3 className="text-xl font-medium text-foreground">
                  Selecciona un municipio
                </h3>
                <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                  Busca y selecciona un municipio de la lista para visualizar su documento de
                  transparencia.
                </p>
                <div className="mt-6 rounded-lg bg-primary/5 p-4">
                  <p className="text-sm text-muted-foreground">
                    <span className="font-medium text-primary">Tip:</span> Una vez cargado el PDF,
                    puedes buscar nombres específicos usando el botón de búsqueda en el visor.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50">
        <div className="container mx-auto px-4 py-8 lg:px-8">
          <div className="flex flex-col items-center gap-6">
            {/* Info sobre los datos */}
            <div className="text-center">
              <p className="text-sm text-muted-foreground">
                Los documentos son obtenidos directamente del{" "}
                <a
                  href="https://jce.gob.do/transparencia"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-primary underline-offset-4 hover:underline"
                >
                  Portal de Transparencia de la JCE
                </a>
              </p>
              <p className="mt-2 text-xs text-muted-foreground">
                Esta aplicación no almacena ningún archivo localmente. Todos los PDFs se cargan
                directamente desde los servidores oficiales.
              </p>
            </div>

            {/* Separador */}
            <div className="h-px w-24 bg-border" />

            {/* Créditos del autor */}
            <div className="flex flex-col items-center gap-3">
              <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
                Creado con <Heart className="h-4 w-4 text-red-500" /> por{" "}
                <span className="font-semibold text-foreground">Stivions</span>
              </p>
              <a
                href="https://github.com/Stivions"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-foreground px-4 py-2 text-sm font-medium text-background transition-colors hover:bg-foreground/90"
              >
                <Github className="h-4 w-4" />
                @Stivions
              </a>
            </div>

            {/* Copyright */}
            <p className="text-xs text-muted-foreground">
              {new Date().getFullYear()} - Herramienta de transparencia ciudadana
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
