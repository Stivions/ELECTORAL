"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import {
  ZoomIn,
  ZoomOut,
  ChevronLeft,
  ChevronRight,
  Maximize,
  Minimize,
  Download,
  Loader2,
  AlertCircle,
  X,
  RotateCw,
  Search,
  CheckCircle,
  XCircle,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import type { Municipality } from "@/lib/municipalities"
import { getPdfUrl } from "@/lib/municipalities"

interface PDFViewerProps {
  municipality: Municipality
  onClose: () => void
}

interface PDFDocument {
  numPages: number
  getPage: (pageNumber: number) => Promise<PDFPage>
}

interface PDFPage {
  getViewport: (options: { scale: number }) => { width: number; height: number }
  render: (options: {
    canvasContext: CanvasRenderingContext2D
    viewport: { width: number; height: number }
  }) => { promise: Promise<void> }
  getTextContent: () => Promise<{
    items: Array<{ str: string }>
  }>
}

declare global {
  interface Window {
    pdfjsLib: {
      getDocument: (options: { url: string; withCredentials: boolean }) => {
        promise: Promise<PDFDocument>
      }
      GlobalWorkerOptions: {
        workerSrc: string
      }
    }
  }
}

interface SearchResult {
  found: boolean
  pages: number[]
  totalMatches: number
}

export function PDFViewer({ municipality, onClose }: PDFViewerProps) {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(0)
  const [scale, setScale] = useState(1)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [pdfDoc, setPdfDoc] = useState<PDFDocument | null>(null)
  
  // Estados para búsqueda de nombres
  const [searchName, setSearchName] = useState("")
  const [searching, setSearching] = useState(false)
  const [searchResult, setSearchResult] = useState<SearchResult | null>(null)
  const [showSearchPanel, setShowSearchPanel] = useState(false)

  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const renderTaskRef = useRef<{ cancel: boolean }>({ cancel: false })
  const lastRenderRef = useRef<{ page: number; scale: number } | null>(null)

  const renderPage = useCallback(
    async (pageNum: number, pdfDocument: PDFDocument, currentScale: number) => {
      if (!canvasRef.current) return
      
      // Evitar re-render si ya está renderizado con los mismos parámetros
      if (
        lastRenderRef.current &&
        lastRenderRef.current.page === pageNum &&
        lastRenderRef.current.scale === currentScale
      ) {
        return
      }

      // Cancelar render anterior
      renderTaskRef.current.cancel = true
      renderTaskRef.current = { cancel: false }
      const currentTask = renderTaskRef.current

      try {
        const page = await pdfDocument.getPage(pageNum)
        
        if (currentTask.cancel) return

        const canvas = canvasRef.current
        if (!canvas) return
        
        const context = canvas.getContext("2d")
        if (!context) return

        const viewport = page.getViewport({ scale: currentScale })
        
        // Solo actualizar dimensiones si cambiaron
        if (canvas.height !== viewport.height || canvas.width !== viewport.width) {
          canvas.height = viewport.height
          canvas.width = viewport.width
        }

        if (currentTask.cancel) return

        await page.render({
          canvasContext: context,
          viewport: viewport,
        }).promise

        if (!currentTask.cancel) {
          lastRenderRef.current = { page: pageNum, scale: currentScale }
        }
      } catch (err) {
        if (!currentTask.cancel) {
          console.error("Error renderizando página:", err)
        }
      }
    },
    []
  )

  // Función para buscar nombre en el PDF
  const searchNameInPdf = useCallback(async () => {
    if (!pdfDoc || !searchName.trim()) return

    setSearching(true)
    setSearchResult(null)

    const searchTerm = searchName.trim().toLowerCase()
    const foundPages: number[] = []
    let totalMatches = 0

    try {
      for (let i = 1; i <= pdfDoc.numPages; i++) {
        const page = await pdfDoc.getPage(i)
        const textContent = await page.getTextContent()
        const pageText = textContent.items.map((item) => item.str).join(" ").toLowerCase()

        const regex = new RegExp(searchTerm, "gi")
        const matches = pageText.match(regex)

        if (matches) {
          foundPages.push(i)
          totalMatches += matches.length
        }
      }

      setSearchResult({
        found: foundPages.length > 0,
        pages: foundPages,
        totalMatches,
      })

      // Ir a la primera página donde se encontró
      if (foundPages.length > 0) {
        setCurrentPage(foundPages[0])
      }
    } catch (err) {
      console.error("Error buscando en PDF:", err)
      setSearchResult({ found: false, pages: [], totalMatches: 0 })
    } finally {
      setSearching(false)
    }
  }, [pdfDoc, searchName])

  useEffect(() => {
    let isMounted = true

    const loadPdfJs = async () => {
      if (typeof window !== "undefined" && !window.pdfjsLib) {
        const script = document.createElement("script")
        script.src = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js"
        script.async = true
        document.head.appendChild(script)

        await new Promise<void>((resolve) => {
          script.onload = () => resolve()
        })

        window.pdfjsLib.GlobalWorkerOptions.workerSrc =
          "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js"
      }
    }

    const loadPdf = async () => {
      try {
        setLoading(true)
        setError(null)
        lastRenderRef.current = null

        await loadPdfJs()

        const pdfUrl = getPdfUrl(municipality.entryId)
        const proxyUrl = `/api/pdf-proxy?url=${encodeURIComponent(pdfUrl)}`

        const loadingTask = window.pdfjsLib.getDocument({
          url: proxyUrl,
          withCredentials: false,
        })

        const pdf = await loadingTask.promise

        if (isMounted) {
          setPdfDoc(pdf)
          setTotalPages(pdf.numPages)
          setCurrentPage(1)
          setLoading(false)
          setSearchResult(null)
          setSearchName("")
        }
      } catch (err) {
        console.error("Error cargando PDF:", err)
        if (isMounted) {
          setError(
            "No se pudo cargar el documento. El servidor puede estar bloqueando el acceso."
          )
          setLoading(false)
        }
      }
    }

    loadPdf()

    return () => {
      isMounted = false
      renderTaskRef.current.cancel = true
    }
  }, [municipality.entryId])

  useEffect(() => {
    if (pdfDoc && !loading) {
      renderPage(currentPage, pdfDoc, scale)
    }
  }, [pdfDoc, currentPage, scale, loading, renderPage])

  const handleZoomIn = () => {
    lastRenderRef.current = null
    setScale((prev) => Math.min(prev + 0.25, 3))
  }

  const handleZoomOut = () => {
    lastRenderRef.current = null
    setScale((prev) => Math.max(prev - 0.25, 0.5))
  }

  const handlePrevPage = () => {
    lastRenderRef.current = null
    setCurrentPage((prev) => Math.max(prev - 1, 1))
  }

  const handleNextPage = () => {
    lastRenderRef.current = null
    setCurrentPage((prev) => Math.min(prev + 1, totalPages))
  }

  const goToPage = (page: number) => {
    lastRenderRef.current = null
    setCurrentPage(page)
  }

  const toggleFullscreen = () => {
    if (!containerRef.current) return

    if (!isFullscreen) {
      containerRef.current.requestFullscreen?.()
    } else {
      document.exitFullscreen?.()
    }
    setIsFullscreen(!isFullscreen)
  }

  const handleDownload = () => {
    const url = getPdfUrl(municipality.entryId)
    window.open(url, "_blank")
  }

  const handleRetry = () => {
    setError(null)
    setLoading(true)
    setPdfDoc(null)
    setCurrentPage(1)
    lastRenderRef.current = null
    
    const loadPdf = async () => {
      try {
        const pdfUrl = getPdfUrl(municipality.entryId)
        const proxyUrl = `/api/pdf-proxy?url=${encodeURIComponent(pdfUrl)}`

        const loadingTask = window.pdfjsLib.getDocument({
          url: proxyUrl,
          withCredentials: false,
        })

        const pdf = await loadingTask.promise
        setPdfDoc(pdf)
        setTotalPages(pdf.numPages)
        setCurrentPage(1)
        setLoading(false)
      } catch {
        setError(
          "No se pudo cargar el documento. El servidor puede estar bloqueando el acceso."
        )
        setLoading(false)
      }
    }
    loadPdf()
  }

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    searchNameInPdf()
  }

  return (
    <div
      ref={containerRef}
      className="flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card"
    >
      {/* Header del visor */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-muted/50 px-3 py-2 sm:px-4">
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="h-8 w-8 lg:hidden"
            aria-label="Cerrar visor"
          >
            <X className="h-4 w-4" />
          </Button>
          <h3 className="truncate text-sm font-medium text-foreground sm:text-base">
            {municipality.name}
          </h3>
        </div>

        {!loading && !error && (
          <div className="flex items-center gap-1 sm:gap-2">
            {/* Botón de búsqueda */}
            <Button
              variant={showSearchPanel ? "default" : "ghost"}
              size="icon"
              onClick={() => setShowSearchPanel(!showSearchPanel)}
              className="h-8 w-8"
              aria-label="Buscar nombre en documento"
            >
              <Search className="h-4 w-4" />
            </Button>

            {/* Navegación de páginas */}
            <div className="flex items-center gap-1 rounded-lg bg-background px-2 py-1">
              <Button
                variant="ghost"
                size="icon"
                onClick={handlePrevPage}
                disabled={currentPage <= 1}
                className="h-7 w-7"
                aria-label="Página anterior"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <span className="min-w-[60px] text-center text-xs text-muted-foreground sm:text-sm">
                {currentPage} / {totalPages}
              </span>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleNextPage}
                disabled={currentPage >= totalPages}
                className="h-7 w-7"
                aria-label="Página siguiente"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>

            {/* Controles de zoom */}
            <div className="hidden items-center gap-1 rounded-lg bg-background px-2 py-1 sm:flex">
              <Button
                variant="ghost"
                size="icon"
                onClick={handleZoomOut}
                disabled={scale <= 0.5}
                className="h-7 w-7"
                aria-label="Reducir zoom"
              >
                <ZoomOut className="h-4 w-4" />
              </Button>
              <span className="min-w-[45px] text-center text-xs text-muted-foreground">
                {Math.round(scale * 100)}%
              </span>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleZoomIn}
                disabled={scale >= 3}
                className="h-7 w-7"
                aria-label="Aumentar zoom"
              >
                <ZoomIn className="h-4 w-4" />
              </Button>
            </div>

            {/* Fullscreen y descarga */}
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleFullscreen}
                className="hidden h-8 w-8 sm:flex"
                aria-label={isFullscreen ? "Salir de pantalla completa" : "Pantalla completa"}
              >
                {isFullscreen ? (
                  <Minimize className="h-4 w-4" />
                ) : (
                  <Maximize className="h-4 w-4" />
                )}
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleDownload}
                className="h-8 w-8"
                aria-label="Descargar PDF"
              >
                <Download className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Panel de búsqueda de nombres */}
      {showSearchPanel && !loading && !error && (
        <div className="border-b border-border bg-muted/30 px-3 py-3 sm:px-4">
          <form onSubmit={handleSearchSubmit} className="flex flex-col gap-3">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Buscar nombre en el documento..."
                  value={searchName}
                  onChange={(e) => setSearchName(e.target.value)}
                  className="pl-9"
                />
              </div>
              <Button type="submit" disabled={searching || !searchName.trim()}>
                {searching ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  "Buscar"
                )}
              </Button>
            </div>

            {/* Resultados de búsqueda */}
            {searchResult && (
              <div
                className={`flex items-start gap-2 rounded-lg p-3 ${
                  searchResult.found
                    ? "bg-green-500/10 text-green-700 dark:text-green-400"
                    : "bg-red-500/10 text-red-700 dark:text-red-400"
                }`}
              >
                {searchResult.found ? (
                  <CheckCircle className="mt-0.5 h-5 w-5 shrink-0" />
                ) : (
                  <XCircle className="mt-0.5 h-5 w-5 shrink-0" />
                )}
                <div className="flex-1">
                  {searchResult.found ? (
                    <>
                      <p className="font-medium">
                        Se encontró &quot;{searchName}&quot; {searchResult.totalMatches} vez
                        {searchResult.totalMatches > 1 ? "es" : ""}
                      </p>
                      <p className="mt-1 text-sm opacity-80">
                        En {searchResult.pages.length} página
                        {searchResult.pages.length > 1 ? "s" : ""}:{" "}
                        {searchResult.pages.map((page, idx) => (
                          <button
                            key={page}
                            onClick={() => goToPage(page)}
                            className="font-medium underline underline-offset-2 hover:no-underline"
                          >
                            {page}
                            {idx < searchResult.pages.length - 1 ? ", " : ""}
                          </button>
                        ))}
                      </p>
                    </>
                  ) : (
                    <p className="font-medium">
                      No se encontró &quot;{searchName}&quot; en el documento
                    </p>
                  )}
                </div>
              </div>
            )}
          </form>
        </div>
      )}

      {/* Contenido del visor */}
      <div className="relative flex-1 overflow-auto bg-muted/30 p-4">
        {loading && (
          <div className="flex h-full flex-col items-center justify-center gap-4">
            <Loader2 className="h-10 w-10 animate-spin text-primary" />
            <p className="text-sm text-muted-foreground">Cargando documento...</p>
          </div>
        )}

        {error && (
          <div className="flex h-full flex-col items-center justify-center gap-4 px-4 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10">
              <AlertCircle className="h-8 w-8 text-destructive" />
            </div>
            <div>
              <h4 className="text-lg font-medium text-foreground">Error al cargar</h4>
              <p className="mt-1 text-sm text-muted-foreground">{error}</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={handleRetry} className="gap-2">
                <RotateCw className="h-4 w-4" />
                Reintentar
              </Button>
              <Button variant="default" onClick={handleDownload} className="gap-2">
                <Download className="h-4 w-4" />
                Descargar directamente
              </Button>
            </div>
          </div>
        )}

        {!loading && !error && (
          <div className="flex justify-center">
            <canvas
              ref={canvasRef}
              className="max-w-full rounded-lg shadow-lg"
              style={{ maxHeight: "calc(100vh - 280px)" }}
            />
          </div>
        )}
      </div>

      {/* Controles móviles de zoom */}
      {!loading && !error && (
        <div className="flex items-center justify-center gap-2 border-t border-border bg-muted/50 px-4 py-2 sm:hidden">
          <Button
            variant="outline"
            size="sm"
            onClick={handleZoomOut}
            disabled={scale <= 0.5}
            className="gap-1"
          >
            <ZoomOut className="h-4 w-4" />
            Alejar
          </Button>
          <span className="min-w-[45px] text-center text-sm text-muted-foreground">
            {Math.round(scale * 100)}%
          </span>
          <Button
            variant="outline"
            size="sm"
            onClick={handleZoomIn}
            disabled={scale >= 3}
            className="gap-1"
          >
            <ZoomIn className="h-4 w-4" />
            Acercar
          </Button>
        </div>
      )}
    </div>
  )
}
