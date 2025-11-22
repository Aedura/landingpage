"use client"

import { useEffect, useState } from "react"

export default function Hero() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })

  useEffect(() => {
    const timer = setInterval(() => {
      const target = new Date("2026-04-01").getTime()
      const now = new Date().getTime()
      const difference = target - now

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        })
      }
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center px-4 py-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-transparent pointer-events-none" />

      <div className="relative container mx-auto max-w-4xl text-center">
        <div className="mb-8 inline-block px-4 py-1 rounded-full bg-accent/10 border border-accent/20">
          <span className="text-sm font-medium text-accent">Launching April 2026</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance leading-tight">
          Introducing <span className="bg-gradient-to-l from-cyan-300 via-teal-400 to-blue-50 bg-clip-text text-transparent">Aedura</span>
        </h1>

        <p className="text-xl md:text-2xl text-foreground/70 mb-12 max-w-2xl mx-auto text-balance">
          The all-in-one AI-powered school management and learning platform built for modern K-12 institutions.
        </p>

        <div className="mb-16">
          <p className="text-sm text-foreground/60 mb-4">Coming to Market In:</p>
          <div className="grid grid-cols-4 gap-2 sm:gap-4">
            <div className="flex flex-col items-center">
              <div className="text-3xl sm:text-4xl font-bold text-primary">
                {String(timeLeft.days).padStart(2, "0")}
              </div>
              <div className="text-xs sm:text-sm text-foreground/60 mt-2">Days</div>
            </div>
            <div className="flex flex-col items-center">
              <div className="text-3xl sm:text-4xl font-bold text-primary">
                {String(timeLeft.hours).padStart(2, "0")}
              </div>
              <div className="text-xs sm:text-sm text-foreground/60 mt-2">Hours</div>
            </div>
            <div className="flex flex-col items-center">
              <div className="text-3xl sm:text-4xl font-bold text-primary">
                {String(timeLeft.minutes).padStart(2, "0")}
              </div>
              <div className="text-xs sm:text-sm text-foreground/60 mt-2">Minutes</div>
            </div>
            <div className="flex flex-col items-center">
              <div className="text-3xl sm:text-4xl font-bold text-primary">
                {String(timeLeft.seconds).padStart(2, "0")}
              </div>
              <div className="text-xs sm:text-sm text-foreground/60 mt-2">Seconds</div>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="px-8 py-3 rounded-full bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity">
            Join Waitlist
          </button>
          <button className="px-8 py-3 rounded-full border border-accent/50 text-accent font-semibold hover:bg-accent/10 transition-colors">
            Discover Platform
          </button>
        </div>
      </div>
    </section>
  )
}
