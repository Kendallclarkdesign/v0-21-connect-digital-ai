import Link from "next/link"

const clients = [
  {
    number: "01",
    name: "Nina's Cleaning Service",
    location: "Bronx, NY",
    category: "Residential Cleaning",
    services: ["Brand Identity", "Web Development", "Local SEO", "GBP Optimization"],
    description:
      "Full brand-to-site build for a Bronx residential cleaning business. Designed and developed a 6-page site, built and optimized the Google Business Profile, executed citation building across 10+ directories, and launched a weekly GBP content strategy.",
    outcome: "Zero to fully indexed digital presence in weeks.",
    liveUrl: "https://kendallclarkdesign.github.io/ninas-cleaning-service/",
    tags: ["Brand", "Web Dev", "Local SEO"],
    color: "#6B7DB3",
    bg: "from-[#1A1F3A] to-[#0F1228]",
  },
  {
    number: "02",
    name: "Nu-Fix Roofing",
    location: "Southeast PA",
    category: "Home Services / Roofing",
    services: ["Meta Ads Setup", "Lead Gen Campaign", "Pixel Installation", "Ad Creative"],
    description:
      "Meta Ads campaign build for a roofing contractor. Installed the Facebook Pixel across their site, restructured the ad account, and launched a lead-gen campaign targeting homeowners in Bucks, Montgomery, and Delaware County at $15/day. Built ad creative from real before-and-after project photos.",
    outcome: "$1,500 seasonal roofing offer running on Meta — driving qualified inbound leads.",
    liveUrl: null,
    tags: ["Meta Ads", "Lead Gen", "Paid Social"],
    color: "#E07B39",
    bg: "from-[#1E0E05] to-[#120B07]",
  },
]

export function ClientsSection() {
  return (
    <section className="py-24 px-6 md:px-16 lg:px-24" aria-label="Client work">
      <div className="max-width-container mx-auto">

        {/* Section header */}
        <div className="mb-16">
          <span className="text-xs tracking-widest uppercase text-muted-foreground mb-4 block">
            Client Work
          </span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
            Real clients. Real results.
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl text-base md:text-lg leading-relaxed">
            21 Connect Digital works with NYC small businesses that need brand, web, and SEO handled
            by one team from day one.
          </p>
        </div>

        {/* Client cards */}
        <div className="space-y-4">
          {clients.map((client) => (
            <div
              key={client.name}
              className="group relative rounded-2xl border border-border bg-card overflow-hidden transition-all duration-300 hover:border-white/20"
            >
              {/* Gradient accent bar */}
              <div
                className={`h-px bg-gradient-to-r ${client.bg} opacity-60`}
                aria-hidden="true"
              />

              <div className="p-8 md:p-10">
                <div className="flex flex-col md:flex-row md:items-start gap-8">

                  {/* Left: Number + meta */}
                  <div className="md:w-48 flex-shrink-0">
                    <div
                      className="text-5xl font-bold tabular-nums mb-4"
                      style={{ color: client.color }}
                      aria-hidden="true"
                    >
                      {client.number}
                    </div>
                    <div className="text-xs tracking-widest uppercase text-muted-foreground mb-1">
                      {client.category}
                    </div>
                    <div className="text-sm text-muted-foreground">{client.location}</div>
                  </div>

                  {/* Center: Name + description */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-xl md:text-2xl font-semibold mb-3 tracking-tight">
                      {client.name}
                    </h3>
                    <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-5">
                      {client.description}
                    </p>

                    {/* Outcome callout */}
                    <div className="inline-flex items-center gap-2 text-sm font-medium mb-6">
                      <span
                        className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                        style={{ background: client.color }}
                        aria-hidden="true"
                      />
                      {client.outcome}
                    </div>

                    {/* Service tags */}
                    <div className="flex flex-wrap gap-2">
                      {client.services.map((svc) => (
                        <span
                          key={svc}
                          className="text-xs px-3 py-1.5 rounded-full border border-border text-muted-foreground"
                        >
                          {svc}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right: CTA */}
                  <div className="md:w-40 flex-shrink-0 flex flex-col gap-3">
                    {client.liveUrl && (
                      <a
                        href={client.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 text-sm font-medium px-4 py-2.5 rounded-lg border border-border hover:border-white/30 hover:bg-white/5 transition-all"
                        aria-label={`View ${client.name} live site`}
                      >
                        View Live Site
                        <svg
                          width="12"
                          height="12"
                          viewBox="0 0 12 12"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path
                            d="M1 11L11 1M11 1H4M11 1v7"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                          />
                        </svg>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 pt-12 border-t border-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div>
            <p className="text-base font-medium mb-1">Ready to grow your business online?</p>
            <p className="text-sm text-muted-foreground">
              Brand, web, and SEO — handled by one team, built for the long run.
            </p>
          </div>
          <a
            href="mailto:kendallclarkdesign@gmail.com"
            className="inline-flex items-center gap-2 text-sm font-semibold px-6 py-3 rounded-lg bg-foreground text-background hover:opacity-90 transition-opacity flex-shrink-0"
          >
            Start a Project
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path
                d="M3 7H11M11 7L7 3M11 7l-4 4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </a>
        </div>

      </div>
    </section>
  )
}

export default ClientsSection
