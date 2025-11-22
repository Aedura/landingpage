import { ArrowRight } from "lucide-react"

export default function CTA() {
  return (
    <section id="contribute" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-secondary/20">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl sm:text-5xl font-bold text-balance mb-6">Join Our Advisory Board</h2>
        <p className="text-lg text-foreground/80 mb-8 max-w-2xl mx-auto">
          Be part of shaping the future of AI-native education. Contribute your expertise, gain early access, and help
          us build the ERP system schools truly need.
        </p>

        <div className="grid md:grid-cols-2 gap-6 mt-12">
          {/* Advisory Board Card */}
          <div className="group relative p-8 rounded-2xl border-2 border-accent/30 bg-secondary/50 backdrop-blur hover:border-accent/60 transition-all duration-300 hover:shadow-lg hover:shadow-accent/10">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative">
              <h3 className="text-2xl font-semibold text-foreground mb-3">Advisory Board</h3>
              <p className="text-foreground/70 mb-6">
                Provide strategic guidance and shape product decisions as we scale Aedura across educational
                institutions.
              </p>
              <ul className="space-y-2 text-sm text-foreground/60 mb-6 text-left">
                <li className="flex items-start gap-2">
                  <span className="text-accent mt-1">•</span>
                  <span>Influence product roadmap and features</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent mt-1">•</span>
                  <span>Early access to platform beta</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent mt-1">•</span>
                  <span>Co-create success stories with us</span>
                </li>
              </ul>
              <button className="w-full px-6 py-3 bg-accent text-accent-foreground font-semibold rounded-lg hover:bg-accent/90 transition-colors flex items-center justify-center gap-2 group/btn">
                Express Interest
                <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Contributor Card */}
          <div className="group relative p-8 rounded-2xl border-2 border-secondary/40 bg-secondary/50 backdrop-blur hover:border-accent/60 transition-all duration-300 hover:shadow-lg hover:shadow-accent/10">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative">
              <h3 className="text-2xl font-semibold text-foreground mb-3">Contributor Program</h3>
              <p className="text-foreground/70 mb-6">
                Help develop features, improve documentation, and contribute to an open community building the future of
                education tech.
              </p>
              <ul className="space-y-2 text-sm text-foreground/60 mb-6 text-left">
                <li className="flex items-start gap-2">
                  <span className="text-accent mt-1">•</span>
                  <span>Build features that impact millions</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent mt-1">•</span>
                  <span>Recognition in the community</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent mt-1">•</span>
                  <span>Flexible participation model</span>
                </li>
              </ul>
              <button className="w-full px-6 py-3 bg-secondary text-secondary-foreground font-semibold rounded-lg hover:bg-secondary/80 transition-colors flex items-center justify-center gap-2 group/btn">
                Learn More
                <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>

        <p className="text-sm text-foreground/60 mt-12">
          Questions? Email us at <span className="text-accent font-medium">admin@aedura.in</span>
        </p>
      </div>
    </section>
  )
}
