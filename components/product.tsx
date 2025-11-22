export default function Product() {
  return (
    <section id="product" className="py-20 px-4 bg-card/30">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">The Future of Enterprise Operations</h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Aedura is built from the ground up as an AI-native platform. Every component, from data processing to
            automation, leverages advanced AI to solve enterprise challenges.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-3">
              <h3 className="text-2xl font-semibold text-primary">Unified Intelligence</h3>
              <p className="text-foreground/70">
                Break down data silos. Aedura connects all business processes into a single, intelligent system that
                understands context and provides actionable insights.
              </p>
            </div>
            <div className="space-y-3">
              <h3 className="text-2xl font-semibold text-primary">Autonomous Workflows</h3>
              <p className="text-foreground/70">
                Let AI handle routine tasks. From invoice processing to inventory management, Aedura automates complex
                workflows with minimal human intervention.
              </p>
            </div>
            <div className="space-y-3">
              <h3 className="text-2xl font-semibold text-primary">Predictive Analytics</h3>
              <p className="text-foreground/70">
                Make decisions before problems arise. Real-time AI analysis predicts trends, identifies risks, and
                recommends strategic actions.
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg p-8 h-96 flex items-center justify-center border border-primary/20">
            <div className="text-center text-foreground/50">
              <svg className="w-20 h-20 mx-auto mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              <p>AI Platform Visualization</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
