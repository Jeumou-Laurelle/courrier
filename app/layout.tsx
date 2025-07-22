import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { NavigationProvider } from "@/components/navigation"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "LuvviX Courrier - Gestion Électronique de Courrier",
  description: "Solution professionnelle de gestion électronique de courrier et de documents",
  generator: "v0.dev",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body className={inter.className}>
        <NavigationProvider>{children}</NavigationProvider>
      </body>
    </html>
  )
}
