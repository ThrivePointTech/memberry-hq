'use client'

import { useEffect, useRef, useState } from 'react'
import QRCode from 'qrcode'
import { Download } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'

interface QrTileProps {
  title: string
  subtitle?: string
  url: string
  filename: string
  logoSrc?: string
  shopName?: string
}

function composeLogo(ctx: CanvasRenderingContext2D, logo: HTMLImageElement, canvasSize: number) {
  const logoSize = Math.round(canvasSize * 0.22)
  const x = Math.round((canvasSize - logoSize) / 2)
  const y = Math.round((canvasSize - logoSize) / 2)
  const padding = 6

  ctx.imageSmoothingEnabled = true
  ctx.imageSmoothingQuality = 'high'
  ctx.fillStyle = '#ffffff'
  ctx.fillRect(x - padding, y - padding, logoSize + padding * 2, logoSize + padding * 2)
  ctx.drawImage(logo, x, y, logoSize, logoSize)
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = reject
    img.src = src
  })
}

export function QrTile({ title, subtitle, url, filename, logoSrc, shopName }: QrTileProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [dataUrl, setDataUrl] = useState<string | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    let cancelled = false

    async function render() {
      const dpr = window.devicePixelRatio || 1
      const displaySize = 200
      const renderSize = displaySize * dpr

      await new Promise<void>((resolve, reject) =>
        QRCode.toCanvas(canvas!, url, { width: renderSize, margin: 2 }, (err) =>
          err ? reject(err) : resolve(),
        ),
      )

      if (cancelled) return

      canvas!.style.width = `${displaySize}px`
      canvas!.style.height = `${displaySize}px`

      if (logoSrc) {
        const logo = await loadImage(logoSrc).catch(() => null)
        if (!cancelled && logo) {
          const ctx = canvas!.getContext('2d')
          if (ctx) composeLogo(ctx, logo, renderSize)
        }
      }

      const qrDataUrl = await QRCode.toDataURL(url, { width: 512, margin: 2 })
      if (cancelled) return

      // Skip offscreen composition if there's nothing to add
      if (!logoSrc && !shopName) {
        setDataUrl(qrDataUrl)
        return
      }

      const HEADER_H = shopName ? 96 : 0
      const FOOTER_H = shopName ? 44 : 0

      const offscreen = document.createElement('canvas')
      offscreen.width = 512
      offscreen.height = HEADER_H + 512 + FOOTER_H
      const ctx = offscreen.getContext('2d')!

      // White base
      ctx.fillStyle = '#ffffff'
      ctx.fillRect(0, 0, 512, offscreen.height)

      if (shopName) {
        ctx.textAlign = 'center'

        // Merchant name
        ctx.fillStyle = '#111827'
        ctx.font = '700 24px system-ui, -apple-system, BlinkMacSystemFont, sans-serif'
        ctx.textBaseline = 'alphabetic'
        ctx.fillText(shopName, 256, 46)

        // Scan to Pay subtitle
        ctx.fillStyle = '#6b7280'
        ctx.font = '400 13px system-ui, -apple-system, BlinkMacSystemFont, sans-serif'
        ctx.fillText('Scan to Pay', 256, 72)

        // Separator
        ctx.fillStyle = '#e5e7eb'
        ctx.fillRect(0, HEADER_H - 1, 512, 1)
      }

      // Compose QR + logo onto a temp 512×512 canvas so logo centres correctly
      const qrCanvas = document.createElement('canvas')
      qrCanvas.width = 512
      qrCanvas.height = 512
      const qrCtx = qrCanvas.getContext('2d')!
      const qrImg = await loadImage(qrDataUrl)
      qrCtx.drawImage(qrImg, 0, 0)
      if (logoSrc) {
        const logo = await loadImage(logoSrc).catch(() => null)
        if (logo) composeLogo(qrCtx, logo, 512)
      }
      ctx.drawImage(qrCanvas, 0, HEADER_H)

      if (shopName) {
        // Footer
        ctx.fillStyle = '#ffffff'
        ctx.fillRect(0, HEADER_H + 512, 512, FOOTER_H)
        ctx.fillStyle = '#e5e7eb'
        ctx.fillRect(0, HEADER_H + 512, 512, 1)

        ctx.fillStyle = '#9ca3af'
        ctx.font = '400 11px system-ui, -apple-system, BlinkMacSystemFont, sans-serif'
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillText('Powered by Memberry', 256, HEADER_H + 512 + FOOTER_H / 2)
      }

      if (!cancelled) setDataUrl(offscreen.toDataURL('image/png'))
    }

    render().catch(console.error)

    return () => { cancelled = true }
  }, [url, logoSrc, shopName])

  function handleDownload() {
    if (!dataUrl) return
    const a = document.createElement('a')
    a.href = dataUrl
    a.download = filename
    a.click()
  }

  return (
    <Card className="flex flex-col">
      <CardHeader className="pb-2 text-center">
        <CardTitle className="text-sm">{title}</CardTitle>
        {subtitle && <p className="text-xs text-zinc-500">{subtitle}</p>}
      </CardHeader>
      <CardContent className="flex flex-col items-center">
        <canvas ref={canvasRef} className="rounded-md" />
        {shopName && (
          <div className="w-full mt-4 pt-3 border-t border-zinc-100 text-center">
            <span className="text-base font-semibold text-zinc-700">{shopName}</span>
          </div>
        )}
      </CardContent>
      <CardFooter className="justify-center">
        <Button variant="outline" size="sm" onClick={handleDownload} disabled={!dataUrl}>
          <Download size={14} className="mr-1.5" />
          Download PNG
        </Button>
      </CardFooter>
    </Card>
  )
}
