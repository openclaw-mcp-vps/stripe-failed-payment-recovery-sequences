export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"

  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Stripe Recovery
        </span>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
          Smart Retry Sequences for<br />
          <span className="text-[#58a6ff]">Failed Subscription Payments</span>
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          Webhook-triggered email sequences with payment retry links, personalized by failure reason and customer history. Stop losing revenue to failed payments.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Get Started — $15/mo
        </a>
        <p className="text-[#8b949e] text-sm mt-3">Cancel anytime. Instant access.</p>
      </section>

      {/* Features strip */}
      <section className="grid grid-cols-1 gap-4 mb-20 sm:grid-cols-3">
        {[
          { title: "Failure Analysis", desc: "Detects card decline codes, expired cards, and insufficient funds to tailor messaging." },
          { title: "Smart Retry Links", desc: "Generates secure, one-click payment update links via Stripe Customer Portal." },
          { title: "Email Sequences", desc: "Multi-step drip emails via Resend, spaced to maximize recovery without annoying customers." }
        ].map((f) => (
          <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <h3 className="text-white font-semibold mb-2">{f.title}</h3>
            <p className="text-[#8b949e] text-sm">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 max-w-sm mx-auto text-center">
          <p className="text-[#8b949e] text-sm uppercase tracking-widest mb-2">Monthly</p>
          <p className="text-5xl font-bold text-white mb-1">$15</p>
          <p className="text-[#8b949e] text-sm mb-6">/month</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Stripe webhook integration",
              "Personalized email sequences",
              "Smart retry link generation",
              "Customer history analysis",
              "Resend email delivery",
              "TypeScript + Prisma source"
            ].map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] font-bold">✓</span> {item}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors"
          >
            Start Recovering Revenue
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: "How does it detect the failure reason?",
              a: "The service listens to Stripe's invoice.payment_failed webhook and reads the decline_code and failure_message fields to categorize the failure and select the appropriate email template."
            },
            {
              q: "What email provider does it use?",
              a: "It uses Resend for transactional email delivery. You bring your own Resend API key and sending domain — no lock-in."
            },
            {
              q: "Do I need to host it myself?",
              a: "Yes. You receive the full Next.js source code and deploy it to Vercel, Railway, or any Node.js host. You own the infrastructure and data."
            }
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <h3 className="text-white font-semibold mb-2">{item.q}</h3>
              <p className="text-[#8b949e] text-sm">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-xs">
        &copy; {new Date().getFullYear()} Stripe Failed Payment Recovery. All rights reserved.
      </footer>
    </main>
  )
}
