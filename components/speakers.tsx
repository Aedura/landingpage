export default function Speakers() {
  return (
    <section id="speakers" className="py-20 px-4 border-b border-border/40">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Featured Speakers</h2>
          <p className="text-xl text-foreground/70">
            Hear from global AI leaders, researchers, and entrepreneurs who are defining the future of artificial
            intelligence.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="rounded-lg border border-border/40 overflow-hidden bg-card hover:border-accent/50 transition-colors"
            >
              <div className="aspect-square bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                <div className="text-6xl">🎤</div>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold mb-1">AI Expert {i}</h3>
                <p className="text-sm text-foreground/70 mb-4">Global AI Leader & Innovator</p>
                <p className="text-sm text-foreground/60">
                  Pioneering the future of artificial intelligence and machine learning applications.
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
