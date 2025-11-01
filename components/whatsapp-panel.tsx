"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { QrCode, Send, LogOut, CheckCircle2, Loader2, AlertCircle } from "lucide-react"
import Image from "next/image"

const API_URL = "https://wsp-microservicio-production.up.railway.app"

export function WhatsAppPanel() {
  const [status, setStatus] = useState<"loading" | "connected" | "disconnected">("loading")
  const [qrCode, setQrCode] = useState<string | null>(null)
  const [number, setNumber] = useState("")
  const [message, setMessage] = useState("")
  const [logs, setLogs] = useState<Array<{ type: "success" | "error"; message: string }>>([])
  const [sending, setSending] = useState(false)

  const checkStatus = async () => {
    try {
      const res = await fetch(`${API_URL}/status`)
      const data = await res.json()

      if (data.connected) {
        setStatus("connected")
        setQrCode(null)
      } else {
        setStatus("disconnected")
        const qrRes = await fetch(`${API_URL}/get-qr`)
        const qrData = await qrRes.json()
        if (qrData.qr) {
          setQrCode(qrData.qr)
        }
      }
    } catch (error) {
      console.error("[v0] Error checking status:", error)
      setStatus("disconnected")
    }
  }

  useEffect(() => {
    checkStatus()
    const interval = setInterval(checkStatus, 3000)
    return () => clearInterval(interval)
  }, [])

  const handleSendMessage = async () => {
    if (!number || !message) {
      addLog("error", "Por favor, completá número y mensaje")
      return
    }

    setSending(true)
    try {
      const res = await fetch(`${API_URL}/send`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ number, text: message }),
      })
      const data = await res.json()

      if (data.ok) {
        addLog("success", `Mensaje enviado a ${number}`)
        setMessage("")
      } else {
        addLog("error", data.error || "Error al enviar mensaje")
      }
    } catch (error) {
      addLog("error", "No se pudo enviar el mensaje")
    } finally {
      setSending(false)
    }
  }

  const handleLogout = async () => {
    try {
      await fetch(`${API_URL}/logout`, { method: "POST" })
      setStatus("disconnected")
      addLog("success", "Sesión cerrada correctamente")
    } catch (error) {
      addLog("error", "Error al cerrar sesión")
    }
  }

  const addLog = (type: "success" | "error", message: string) => {
    setLogs((prev) => [...prev, { type, message }].slice(-5))
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Status Card */}
      <Card className="bg-white/10 backdrop-blur-xl border-white/20 p-6 shadow-2xl">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">Estado de Conexión</h2>
          {status === "loading" && <Loader2 className="w-6 h-6 text-cyan-400 animate-spin" />}
          {status === "connected" && <CheckCircle2 className="w-6 h-6 text-green-400" />}
          {status === "disconnected" && <AlertCircle className="w-6 h-6 text-yellow-400" />}
        </div>

        <div className="space-y-4">
          {status === "loading" && (
            <div className="text-center py-8">
              <Loader2 className="w-12 h-12 text-cyan-400 animate-spin mx-auto mb-4" />
              <p className="text-white/70">Verificando conexión...</p>
            </div>
          )}

          {status === "disconnected" && qrCode && (
            <div className="text-center">
              <div className="bg-white p-4 rounded-2xl inline-block mb-4 shadow-2xl shadow-cyan-500/30">
                <Image
                  src={qrCode || "/placeholder.svg"}
                  alt="QR Code"
                  width={250}
                  height={250}
                  className="rounded-xl"
                />
              </div>
              <div className="flex items-center justify-center gap-2 text-cyan-300">
                <QrCode className="w-5 h-5" />
                <p className="font-medium">Escaneá este QR con tu WhatsApp</p>
              </div>
            </div>
          )}

          {status === "disconnected" && !qrCode && (
            <div className="text-center py-8">
              <Loader2 className="w-12 h-12 text-cyan-400 animate-spin mx-auto mb-4" />
              <p className="text-white/70">Esperando código QR...</p>
            </div>
          )}

          {status === "connected" && (
            <div className="space-y-4">
              <div className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30 rounded-xl p-4">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-8 h-8 text-green-400" />
                  <div>
                    <p className="text-white font-semibold">Conectado a WhatsApp</p>
                    <p className="text-green-300 text-sm">Tu sesión está activa</p>
                  </div>
                </div>
              </div>

              <Button
                onClick={handleLogout}
                variant="destructive"
                className="w-full bg-red-500/20 hover:bg-red-500/30 border border-red-500/30 text-red-300"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Cerrar Sesión
              </Button>
            </div>
          )}
        </div>
      </Card>

      {/* Send Message Card */}
      <Card className="bg-white/10 backdrop-blur-xl border-white/20 p-6 shadow-2xl">
        <h2 className="text-2xl font-bold text-white mb-6">Enviar Mensaje</h2>

        <div className="space-y-4">
          <div>
            <label className="text-white/90 font-medium mb-2 block">Número (con código país)</label>
            <Input
              type="text"
              placeholder="Ej: 5491160000000"
              value={number}
              onChange={(e) => setNumber(e.target.value)}
              disabled={status !== "connected"}
              className="bg-white/10 border-white/20 text-white placeholder:text-white/40"
            />
          </div>

          <div>
            <label className="text-white/90 font-medium mb-2 block">Mensaje</label>
            <Textarea
              placeholder="Escribí tu mensaje..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              disabled={status !== "connected"}
              className="bg-white/10 border-white/20 text-white placeholder:text-white/40 min-h-[120px] resize-none"
            />
          </div>

          <Button
            onClick={handleSendMessage}
            disabled={status !== "connected" || sending}
            className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 shadow-lg shadow-cyan-500/50"
          >
            {sending ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Enviando...
              </>
            ) : (
              <>
                <Send className="w-4 h-4 mr-2" />
                Enviar Mensaje
              </>
            )}
          </Button>

          {/* Logs */}
          {logs.length > 0 && (
            <div className="bg-black/30 rounded-xl p-4 space-y-2 max-h-[200px] overflow-y-auto">
              <p className="text-white/70 text-sm font-medium mb-2">Registro de actividad:</p>
              {logs.map((log, index) => (
                <div key={index} className={`text-sm ${log.type === "success" ? "text-green-300" : "text-red-300"}`}>
                  {log.type === "success" ? "✅" : "❌"} {log.message}
                </div>
              ))}
            </div>
          )}
        </div>
      </Card>
    </div>
  )
}
