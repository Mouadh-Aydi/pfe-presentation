import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Microservices-Based Hybrid RAG System for OpenShift Documentation",
  description: "Graduation defense presentation for a microservices-based hybrid RAG documentation assistant deployed on OpenShift.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
