import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Smart Retry Sequences for Failed Subscription Payments",
  description: "Webhook-triggered email sequences with payment retry links, personalized by failure reason and customer history. Recover failed Stripe payments automatically."
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="6af8c550-ec55-41a3-bf68-cf55c6a923e1"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  )
}
