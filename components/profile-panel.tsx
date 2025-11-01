"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { User, Mail, Phone, Building, MapPin, Save, Camera } from "lucide-react"

export function ProfilePanel() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Card className="bg-white/10 backdrop-blur-xl border-white/20 p-6 shadow-2xl">
        <h2 className="text-2xl font-bold text-white mb-6">Mi Perfil</h2>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Avatar Section */}
          <div className="flex flex-col items-center gap-4">
            <div className="relative">
              <Avatar className="w-32 h-32 border-4 border-cyan-400/50 shadow-2xl shadow-cyan-500/30">
                <AvatarImage src="/professional-user.png" />
                <AvatarFallback className="bg-gradient-to-br from-cyan-400 to-blue-600 text-white text-3xl">
                  AD
                </AvatarFallback>
              </Avatar>
              <Button
                size="icon"
                className="absolute bottom-0 right-0 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 shadow-lg"
              >
                <Camera className="w-4 h-4" />
              </Button>
            </div>
            <div className="text-center">
              <p className="text-white font-semibold text-lg">Admin User</p>
              <p className="text-cyan-300 text-sm">Administrador</p>
            </div>
          </div>

          {/* Form Section */}
          <div className="flex-1 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-white/90 font-medium mb-2 block flex items-center gap-2">
                  <User className="w-4 h-4" />
                  Nombre
                </label>
                <Input
                  defaultValue="Admin"
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/40"
                />
              </div>

              <div>
                <label className="text-white/90 font-medium mb-2 block flex items-center gap-2">
                  <User className="w-4 h-4" />
                  Apellido
                </label>
                <Input
                  defaultValue="User"
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/40"
                />
              </div>

              <div>
                <label className="text-white/90 font-medium mb-2 block flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  Email
                </label>
                <Input
                  type="email"
                  defaultValue="admin@whatsapp-manager.com"
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/40"
                />
              </div>

              <div>
                <label className="text-white/90 font-medium mb-2 block flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  Teléfono
                </label>
                <Input
                  defaultValue="+54 9 11 1234-5678"
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/40"
                />
              </div>

              <div>
                <label className="text-white/90 font-medium mb-2 block flex items-center gap-2">
                  <Building className="w-4 h-4" />
                  Empresa
                </label>
                <Input
                  defaultValue="WhatsApp Manager"
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/40"
                />
              </div>

              <div>
                <label className="text-white/90 font-medium mb-2 block flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  Ubicación
                </label>
                <Input
                  defaultValue="Buenos Aires, Argentina"
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/40"
                />
              </div>
            </div>

            <Button className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 shadow-lg shadow-cyan-500/50 mt-6">
              <Save className="w-4 h-4 mr-2" />
              Guardar Cambios
            </Button>
          </div>
        </div>
      </Card>

      {/* Stats Card */}
      <Card className="bg-white/10 backdrop-blur-xl border-white/20 p-6 shadow-2xl">
        <h3 className="text-xl font-bold text-white mb-4">Estadísticas de Uso</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white/5 rounded-xl p-4 text-center">
            <p className="text-white/60 text-sm mb-1">Mensajes Enviados</p>
            <p className="text-white text-3xl font-bold">3,247</p>
          </div>
          <div className="bg-white/5 rounded-xl p-4 text-center">
            <p className="text-white/60 text-sm mb-1">Contactos</p>
            <p className="text-white text-3xl font-bold">156</p>
          </div>
          <div className="bg-white/5 rounded-xl p-4 text-center">
            <p className="text-white/60 text-sm mb-1">Automatizaciones</p>
            <p className="text-white text-3xl font-bold">4</p>
          </div>
        </div>
      </Card>
    </div>
  )
}
