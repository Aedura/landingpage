export default function Venue() {
  return (
    <section id="venue" className="py-20 px-4 border-b border-border/40">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Event Location</h2>
          <p className="text-xl text-foreground/70">Join us at our premium venue</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-2">Horizon Convention Center</h3>
              <p className="text-foreground/70">Amsterdam, Netherlands</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">Contact</h3>
              <p className="text-foreground/70">+31 20 123 4567</p>
              <p className="text-foreground/70">info@nexus.com</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">Date</h3>
              <p className="text-foreground/70">December 15-17, 2025</p>
            </div>
          </div>

          <div className="aspect-square rounded-lg border border-border/40 bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
            <div className="text-center">
              <div className="text-6xl mb-4">📍</div>
              <p className="text-foreground/70">Map View</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
