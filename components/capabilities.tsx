export default function Capabilities() {
  const capabilities = [
    {
      category: "For Students",
      items: [
        "Adaptive Learning Paths",
        "Personalized Practice & Quizzes",
        "AI Doubt Solving",
        "Progress Tracking & Insights",
      ],
    },
    {
      category: "For Teachers",
      description: "Empower educators with intelligent tools",
      items: [
        "Centralized Resource Library",
        "Automated Grading & Assessment",
        "Lesson Planning Tools",
        "Class Performance Analytics",
      ],
    },
    {
      category: "For Schools",
      description: "Drive institutional excellence",
      items: [
        "School-Level Real-Time Analytics",
        "Academic Health Tracking",
        "Parent Engagement Dashboards",
        "Multi-Campus Support",
      ],
    },
  ]

  return (
    <section id="capabilities" className="py-20 px-4">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Tri-Stakeholder Capability</h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Purpose-built for students, teachers, and schools to collaborate and excel
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {capabilities.map((cap, idx) => (
            <div
              key={idx}
              className="p-6 rounded-lg bg-card border border-border/40 hover:border-primary/50 transition-colors"
            >
              <h3 className="text-xl font-semibold text-accent mb-4">{cap.category}</h3>
              <ul className="space-y-2">
                {cap.items.map((item, itemIdx) => (
                  <li key={itemIdx} className="flex items-start gap-3">
                    <svg
                      className="w-5 h-5 text-primary flex-shrink-0 mt-0.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-foreground/70">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
