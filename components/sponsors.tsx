export default function Sponsors() {
  const sponsors = ["Amazon", "Dribbble", "HubSpot", "Notion", "Gumroad"]

  return (
    <section className="py-20 px-4 border-b border-border/40">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-3xl font-bold text-center mb-12">Event Sponsors</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 items-center">
          {sponsors.map((sponsor) => (
            <div
              key={sponsor}
              className="flex items-center justify-center p-6 rounded-lg border border-border/40 bg-card/50 hover:bg-card transition-colors"
            >
              <span className="font-semibold text-foreground/70">{sponsor}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
