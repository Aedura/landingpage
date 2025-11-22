"use client"

import { useEffect, useState } from "react"

export default function Launch() {
  const [timeRemaining, setTimeRemaining] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })

  useEffect(() => {
    const calculateTimeRemaining = () => {
      const launchDate = new Date("2026-04-01").getTime()
      const now = new Date().getTime()
      const distance = launchDate - now

      if (distance > 0) {
        setTimeRemaining({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000),
        })
      }
    }

    calculateTimeRemaining()
    const timer = setInterval(calculateTimeRemaining, 1000)

    return () => clearInterval(timer)
  }, [])

  return (
    <section id="launch" className="py-20 px-4 bg-card/30">
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Vision Section */}
          <div>
            <h2 className="text-4xl font-bold mb-6">Our Vision</h2>
            <div className="space-y-4">
              <p className="text-lg text-foreground/70 leading-relaxed">
                To build the world&apos;s most powerful academic intelligence platform that measurably improves learning
                outcomes and ensures that every student receives personalized support to reach their full potential.
              </p>
              <p className="text-lg text-foreground/70 leading-relaxed">
                We envision a future where AI empowers teachers, elevates student performance, and transforms schools
                into data-driven, outcome-focused learning environments.
              </p>
              <p className="text-foreground/60 text-sm">
                Aedura is designed for schools and educational institutes committed to reimagining how students learn
                and grow.
              </p>
            </div>
          </div>

          {/* Countdown & Contact Card */}
          <div className="p-8 rounded-lg border border-primary/30 bg-primary/5 backdrop-blur">
            <h3 className="text-2xl font-bold mb-2">Coming April 2026</h3>
            <p className="text-foreground/70 mb-8">
              Be part of the AI-powered academic revolution. Contact us to learn how Aedura can transform your school.
            </p>

            {/* Countdown Timer */}
            <div className="grid grid-cols-4 gap-3 mb-10">
              {[
                { label: "Days", value: timeRemaining.days },
                { label: "Hours", value: timeRemaining.hours },
                { label: "Minutes", value: timeRemaining.minutes },
                { label: "Seconds", value: timeRemaining.seconds },
              ].map((item) => (
                <div key={item.label} className="text-center">
                  <div className="text-3xl font-bold text-primary mb-1">{String(item.value).padStart(2, "0")}</div>
                  <div className="text-xs text-foreground/60 font-medium">{item.label}</div>
                </div>
              ))}
            </div>

            {/* Contact Section */}
            <div className="space-y-4">
              <p className="text-sm text-foreground/70 font-semibold">Get in touch with our team:</p>
              <div className="space-y-2">
                <a
                  href="mailto:contact@aedura.ai"
                  className="flex items-center gap-3 p-3 rounded-lg bg-card border border-border/40 hover:border-accent/50 transition-colors"
                >
                  <svg
                    className="w-5 h-5 text-accent flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  <span className="text-sm text-foreground/70">contact@aedura.ai</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
