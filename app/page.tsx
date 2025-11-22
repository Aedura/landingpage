"use client"
import Header from "@/components/header"
import Hero from "@/components/hero"
import Product from "@/components/product"
import Features from "@/components/features"
import Capabilities from "@/components/capabilities"
import Launch from "@/components/launch"
import Footer from "@/components/footer"
import CTA from "@/components/cta"

export default function Page() {
  return (
    <>
      <div
        style={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          overflow: "hidden",
          zIndex: 0,
        }}
      >
        <div
          style={{
            position: "absolute",
            width: "24rem",
            height: "24rem",
            borderRadius: "9999px",
            background: "radial-gradient(circle, oklch(0.65 0.14 200) 0%, oklch(0.08 0 0) 100%)",
            opacity: 0.3,
            filter: "blur(80px)",
            top: "-160px",
            left: "-160px",
            animation: "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: "18rem",
            height: "18rem",
            borderRadius: "9999px",
            background: "radial-gradient(circle, oklch(0.25 0 0) 0%, oklch(0.08 0 0) 100%)",
            opacity: 0.3,
            filter: "blur(80px)",
            bottom: "-128px",
            right: "-128px",
            animation: "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite 1s",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: "20rem",
            height: "20rem",
            borderRadius: "9999px",
            background: "radial-gradient(circle, oklch(0.72 0.15 185) 0%, oklch(0.08 0 0) 100%)",
            opacity: 0.3,
            filter: "blur(80px)",
            top: "50%",
            right: "25%",
            animation: "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite 2s",
          }}
        />
      </div>
      <main className="min-h-screen bg-background relative z-10">
        <Header />
        <Hero />
        <Product />
        <Features />
        <Capabilities />
        <Launch />
        <CTA />
        <Footer />
      </main>
    </>
  )
}
