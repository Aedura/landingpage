export default function Vision() {
  const visions = [
    {
      title: "AI-Native Next-Gen ERP",
      description:
        "The summit kicks off with a keynote, expert panels, and discussions on AI's impact, ethics, and automation. Hands-on workshops and a networking event wrap up the day.",
    },
    {
      title: "AI Technologies & Applications",
      description:
        "Explore the latest in generative AI, robotics, and NLP, with industry-led discussions and tech demos. A startup showcase and investor insights highlight AI's business potential.",
    },
    {
      title: "Future of AI & Networking",
      description:
        "Dive into AI's long-term impact, attend expert-led workshops, and watch the startup pitch competition. The event closes with a visionary keynote and final networking sessions.",
    },
  ]

  return (
    <section className="py-20 px-4 border-b border-border/40">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl font-bold mb-16 text-center">Summit Vision & Track</h2>

        <div className="space-y-8">
          {visions.map((vision, index) => (
            <div key={index} className="flex gap-6 items-start">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-gradient-to-br from-primary to-accent">
                  <span className="text-primary-foreground font-bold text-lg">#{index + 1}</span>
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-semibold mb-3">{vision.title}</h3>
                <p className="text-lg text-foreground/70">{vision.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
