"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { WhatsAppPanel } from "@/components/whatsapp-panel"
import { ContactsPanel } from "@/components/contacts-panel"
import { AutomationsPanel } from "@/components/automations-panel"
import { ProfilePanel } from "@/components/profile-panel"

export default function Home() {
  const [activeSection, setActiveSection] = useState<"dashboard" | "contacts" | "automations" | "profile">("dashboard")

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0e27] via-[#1a1f3a] to-[#0f1629] relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/5 rounded-full blur-3xl" />
      </div>

      <Navbar activeSection={activeSection} onSectionChange={setActiveSection} />

      <main className="relative z-10 container mx-auto px-4 py-8 mt-20">
        {activeSection === "dashboard" && <WhatsAppPanel />}
        {activeSection === "contacts" && <ContactsPanel />}
        {activeSection === "automations" && <AutomationsPanel />}
        {activeSection === "profile" && <ProfilePanel />}
      </main>
    </div>
  )
}
