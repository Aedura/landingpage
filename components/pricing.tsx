export default function Pricing() {
  const plans = [
    {
      name: "Starter",
      price: "Contact us",
      description: "For small to medium businesses",
      features: ["Up to 50 users", "Core modules", "Basic automation", "Community support"],
    },
    {
      name: "Professional",
      price: "Contact us",
      description: "For growing enterprises",
      features: [
        "Unlimited users",
        "All modules",
        "Advanced AI automation",
        "Dedicated support",
        "Custom workflows",
        "Advanced analytics",
      ],
      highlighted: true,
    },
    {
      name: "Enterprise",
      price: "Contact us",
      description: "For large organizations",
      features: [
        "Unlimited everything",
        "White-label options",
        "Premium support",
        "Custom integrations",
        "SLA guarantee",
        "On-premise deployment",
      ],
    },
  ]

  return (
    <section id="pricing" className="py-20 px-4 bg-card/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Transparent Pricing</h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Flexible plans designed to scale with your business
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className={`rounded-lg border transition-all ${
                plan.highlighted ? "border-primary/50 bg-primary/5 md:scale-105" : "border-border/40 bg-card"
              }`}
            >
              <div className="p-8">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className="text-sm text-foreground/60 mb-6">{plan.description}</p>
                <div className="text-3xl font-bold text-primary mb-6">{plan.price}</div>
                <button
                  className={`w-full py-2 rounded-lg font-semibold transition-colors mb-8 ${
                    plan.highlighted
                      ? "bg-primary text-primary-foreground hover:opacity-90"
                      : "border border-border/40 text-foreground hover:bg-card/50"
                  }`}
                >
                  Get Started
                </button>
                <div className="space-y-3">
                  {plan.features.map((feature, featureIdx) => (
                    <div key={featureIdx} className="flex items-start gap-3">
                      <svg
                        className="w-5 h-5 text-accent flex-shrink-0 mt-0.5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-sm text-foreground/70">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
