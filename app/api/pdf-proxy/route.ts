import { NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const pdfUrl = searchParams.get("url")

  if (!pdfUrl) {
    return NextResponse.json(
      { error: "URL del PDF no proporcionada" },
      { status: 400 }
    )
  }

  try {
    // Validar que la URL es del dominio permitido
    const url = new URL(pdfUrl)
    if (!url.hostname.endsWith("jce.gob.do")) {
      return NextResponse.json(
        { error: "Dominio no permitido" },
        { status: 403 }
      )
    }

    const response = await fetch(pdfUrl, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36",
        Accept: "application/pdf,*/*",
        "Accept-Language": "es-ES,es;q=0.9,en;q=0.8",
      },
    })

    if (!response.ok) {
      return NextResponse.json(
        { error: `Error al obtener el PDF: ${response.status}` },
        { status: response.status }
      )
    }

    const pdfBuffer = await response.arrayBuffer()

    return new NextResponse(pdfBuffer, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": "inline",
        "Cache-Control": "public, max-age=3600",
        "Access-Control-Allow-Origin": "*",
      },
    })
  } catch (error) {
    console.error("Error en proxy PDF:", error)
    return NextResponse.json(
      { error: "Error al procesar la solicitud" },
      { status: 500 }
    )
  }
}
