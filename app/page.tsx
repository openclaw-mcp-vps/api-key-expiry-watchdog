export default function Home() {
  const faqs = [
    {
      q: 'How does the watchdog detect expiring keys?',
      a: 'You register your API keys and their expiration dates. Our background jobs check daily and alert you via email or webhook before they expire.'
    },
    {
      q: 'Which notification channels are supported?',
      a: 'We support email alerts and webhook notifications so you can pipe alerts into Slack, PagerDuty, or any HTTP endpoint.'
    },
    {
      q: 'Can I monitor keys from multiple services?',
      a: 'Yes. You can add keys from any provider — AWS, Stripe, GitHub, or custom internal services — all in one dashboard.'
    }
  ]

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold uppercase tracking-widest">
          Developer Tools
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Never let API keys<br />
          <span className="text-[#58a6ff]">expire unexpectedly</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          API Key Expiry Watchdog monitors your keys and sends email or webhook alerts before they expire — so you never face a surprise outage.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start Monitoring — $25/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">Cancel anytime. No credit card surprises.</p>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="rounded-2xl border border-[#30363d] bg-[#161b22] p-8 text-center">
          <h2 className="text-xl font-bold text-white mb-1">Watchdog Pro</h2>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to stay ahead of expiry</p>
          <div className="text-5xl font-extrabold text-white mb-1">
            $25<span className="text-2xl font-medium text-[#8b949e]">/mo</span>
          </div>
          <p className="text-[#8b949e] text-sm mb-8">Billed monthly</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Unlimited API key monitoring',
              'Daily expiry checks',
              'Email & webhook alerts',
              '7, 14, 30-day advance warnings',
              'Multi-service dashboard',
              'Audit log & history'
            ].map((f) => (
              <li key={f} className="flex items-center gap-3 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg text-sm transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-10">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {faqs.map(({ q, a }) => (
            <div key={q} className="border border-[#30363d] rounded-xl p-6 bg-[#161b22]">
              <h3 className="font-semibold text-white mb-2">{q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-8 text-xs text-[#8b949e]">
        © {new Date().getFullYear()} API Key Expiry Watchdog. All rights reserved.
      </footer>
    </main>
  )
}
