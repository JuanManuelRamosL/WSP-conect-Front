"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Zap, Plus, Clock, MessageSquare, Users, TrendingUp } from "lucide-react"
import { Switch } from "@/components/ui/switch"

const mockAutomations = [
  {
    id: 1,
    name: "Respuesta Automática",
    description: "Responde automáticamente a mensajes fuera de horario",
    active: true,
    icon: MessageSquare,
    color: "from-cyan-500 to-blue-600",
  },
  {
    id: 2,
    name: "Bienvenida a Nuevos Contactos",
    description: "Envía un mensaje de bienvenida a contactos nuevos",
    active: true,
    icon: Users,
    color: "from-purple-500 to-pink-600",
  },
  {
    id: 3,
    name: "Recordatorios Programados",
    description: "Envía recordatorios en fechas específicas",
    active: false,
    icon: Clock,
    color: "from-orange-500 to-red-600",
  },
  {
    id: 4,
    name: "Seguimiento de Leads",
    description: "Seguimiento automático de clientes potenciales",
    active: false,
    icon: TrendingUp,
    color: "from-green-500 to-emerald-600",
  },
]

export function AutomationsPanel() {
  return (
    <div className="space-y-6">
      <Card className="bg-white/10 backdrop-blur-xl border-white/20 p-6 shadow-2xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl font-bold text-white">Automatizaciones</h2>
            <p className="text-white/60 mt-1">Configura respuestas y acciones automáticas</p>
          </div>
          <Button className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 shadow-lg shadow-cyan-500/50">
            <Plus className="w-4 h-4 mr-2" />
            Nueva Automatización
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {mockAutomations.map((automation) => {
            const Icon = automation.icon
            return (
              <Card
                key={automation.id}
                className="bg-white/5 backdrop-blur-xl border-white/10 p-6 hover:bg-white/10 transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-4">
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${automation.color} flex items-center justify-center shadow-lg`}
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <Switch checked={automation.active} />
                </div>

                <h3 className="text-white font-semibold text-lg mb-2">{automation.name}</h3>
                <p className="text-white/60 text-sm">{automation.description}</p>

                <div className="mt-4 pt-4 border-t border-white/10">
                  <Button variant="ghost" size="sm" className="text-cyan-300 hover:text-cyan-200 hover:bg-cyan-500/10">
                    Configurar
                  </Button>
                </div>
              </Card>
            )
          })}
        </div>
      </Card>

      {/* Stats Card */}
      <Card className="bg-white/10 backdrop-blur-xl border-white/20 p-6 shadow-2xl">
        <h3 className="text-xl font-bold text-white mb-4">Estadísticas de Automatización</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white/5 rounded-xl p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-white/60 text-sm">Activas</p>
                <p className="text-white text-2xl font-bold">2</p>
              </div>
            </div>
          </div>

          <div className="bg-white/5 rounded-xl p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center">
                <MessageSquare className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-white/60 text-sm">Mensajes Enviados</p>
                <p className="text-white text-2xl font-bold">1.2k</p>
              </div>
            </div>
          </div>

          <div className="bg-white/5 rounded-xl p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-white/60 text-sm">Tasa de Éxito</p>
                <p className="text-white text-2xl font-bold">98%</p>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}
