export default function About() {
  return (
    <section className="py-20 px-4 border-b border-border/40">
      <div className="container mx-auto max-w-4xl">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-6">About Aedura</h2>
            <p className="text-lg text-foreground/70 mb-4">
              Aedura is an advanced AI-powered academic improvement and school intelligence platform designed to
              transform how students learn, teachers teach, and schools measure performance.
            </p>
            <p className="text-lg text-foreground/70">
              Built from the ground up to solve real academic inefficiencies, we integrate personalized learning,
              automated doubt support, assessment automation, and centralized resource management into a single unified
              ecosystem.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-6 rounded-lg bg-card border border-border/40">
              <h3 className="font-semibold text-primary mb-2">B2B & D2C</h3>
              <p className="text-sm text-foreground/70">Revolutionary pricing for schools and students</p>
            </div>
            <div className="p-6 rounded-lg bg-card border border-border/40">
              <h3 className="font-semibold text-accent mb-2">AI-Powered</h3>
              <p className="text-sm text-foreground/70">Smart learning personalization</p>
            </div>
            <div className="p-6 rounded-lg bg-card border border-border/40">
              <h3 className="font-semibold text-primary mb-2">Smart Notes</h3>
              <p className="text-sm text-foreground/70">Generate from school papers</p>
            </div>
            <div className="p-6 rounded-lg bg-card border border-border/40">
              <h3 className="font-semibold text-accent mb-2">Gamified</h3>
              <p className="text-sm text-foreground/70">Engaging learning experience</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
