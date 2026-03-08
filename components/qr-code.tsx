'use client'

import { useEffect, useRef } from 'react'

interface QRCodeProps {
  token: string
  size?: number
}

export default function QRCodeComponent({ token, size = 256 }: QRCodeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!canvasRef.current || !token) return

    const loadAndGenerateQR = async () => {
      try {
        // Dynamically load qrcode library
        const QRCode = (await import('qrcode')).default
        const canvas = canvasRef.current!
        
        const emergencyUrl = `${process.env.NEXT_PUBLIC_APP_URL || typeof window !== 'undefined' ? window.location.origin : ''}/emergency?token=${token}`
        
        await QRCode.toCanvas(canvas, emergencyUrl, {
          width: size,
          margin: 1,
          color: {
            dark: '#000000',
            light: '#ffffff',
          },
        })
      } catch (error) {
        console.error('[v0] QR Code generation failed:', error)
        // Fallback: show a text message
        if (canvasRef.current) {
          const ctx = canvasRef.current.getContext('2d')!
          canvasRef.current.width = size
          canvasRef.current.height = size
          ctx.fillStyle = '#ffffff'
          ctx.fillRect(0, 0, size, size)
          ctx.fillStyle = '#000000'
          ctx.font = '14px Arial'
          ctx.textAlign = 'center'
          ctx.fillText('QR Code', size / 2, size / 2 - 10)
          ctx.fillText('Error', size / 2, size / 2 + 10)
        }
      }
    }

    loadAndGenerateQR()
  }, [token, size])

  return (
    <canvas
      ref={canvasRef}
      style={{ width: size, height: size, maxWidth: '100%' }}
      className="mx-auto border border-border rounded"
    />
  )
}
