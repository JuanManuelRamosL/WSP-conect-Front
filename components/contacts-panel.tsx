"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, UserPlus, Phone, MoreVertical } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const mockContacts = [
  { id: 1, name: "Juan Pérez", phone: "+54 9 11 1234-5678", email: "juan@example.com", avatar: "JP" },
  { id: 2, name: "María García", phone: "+54 9 11 8765-4321", email: "maria@example.com", avatar: "MG" },
  { id: 3, name: "Carlos López", phone: "+54 9 11 5555-6666", email: "carlos@example.com", avatar: "CL" },
  { id: 4, name: "Ana Martínez", phone: "+54 9 11 7777-8888", email: "ana@example.com", avatar: "AM" },
]

export function ContactsPanel() {
  return (
    <div className="space-y-6">
      <Card className="bg-white/10 backdrop-blur-xl border-white/20 p-6 shadow-2xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <h2 className="text-2xl font-bold text-white">Contactos</h2>
          <Button className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 shadow-lg shadow-cyan-500/50">
            <UserPlus className="w-4 h-4 mr-2" />
            Agregar Contacto
          </Button>
        </div>

        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
          <Input
            placeholder="Buscar contactos..."
            className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-white/40"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {mockContacts.map((contact) => (
            <Card
              key={contact.id}
              className="bg-white/5 backdrop-blur-xl border-white/10 p-4 hover:bg-white/10 transition-all duration-300 cursor-pointer group"
            >
              <div className="flex items-center gap-4">
                <Avatar className="w-12 h-12 border-2 border-cyan-400/50">
                  <AvatarImage src={`/.jpg?height=48&width=48&query=${contact.name}`} />
                  <AvatarFallback className="bg-gradient-to-br from-cyan-400 to-blue-600 text-white">
                    {contact.avatar}
                  </AvatarFallback>
                </Avatar>

                <div className="flex-1">
                  <h3 className="text-white font-semibold">{contact.name}</h3>
                  <div className="flex items-center gap-2 text-sm text-white/60 mt-1">
                    <Phone className="w-3 h-3" />
                    <span>{contact.phone}</span>
                  </div>
                </div>

                <Button
                  variant="ghost"
                  size="icon"
                  className="text-white/60 hover:text-white opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <MoreVertical className="w-4 h-4" />
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </Card>
    </div>
  )
}
