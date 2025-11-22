export default function Features() {
  const features = [
    {
      title: "AI-Powered Doubt Solving",
      description:
        "Instant answers with step-by-step explanations based on real school syllabus and exam standards. Students get personalized support 24/7.",
    },
    {
      title: "Smart Assessments & Question Paper Generation",
      description:
        "Automatically generate personalized worksheets, practice papers, and full exams aligned to curriculum and student performance data.",
    },
    {
      title: "Predictive Analytics & Performance Insights",
      description:
        "Track student progress, identify weaknesses before exams, forecast results, and recommend targeted learning plans with precision.",
    },
  ]

  return (
    <section id="features" className="py-20 px-4 border-b border-border/40">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Core Features</h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Purpose-built capabilities designed to transform student learning and school outcomes
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="group relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity blur" />
              <div className="relative p-8 rounded-lg border border-border/40 bg-card hover:border-accent/50 transition-colors">
                <h3 className="text-xl font-semibold mb-3 text-primary">{feature.title}</h3>
                <p className="text-foreground/70">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
