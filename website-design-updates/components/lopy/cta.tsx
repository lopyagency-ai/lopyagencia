"use client"

import { useEffect, useRef } from "react"
import { Check, ArrowRight } from "lucide-react"

export function CTA() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)

    const particles: { x: number; y: number; vx: number; vy: number; size: number; alpha: number }[] = []
    for (let i = 0; i < 30; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        size: Math.random() * 3 + 1,
        alpha: Math.random() * 0.5 + 0.1,
      })
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      particles.forEach((p) => {
        p.x += p.vx
        p.y += p.vy

        if (p.x < 0 || p.x > canvas.width) p.vx *= -1
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(34, 197, 94, ${p.alpha})`
        ctx.fill()
      })

      requestAnimationFrame(animate)
    }
    animate()

    return () => window.removeEventListener("resize", resizeCanvas)
  }, [])

  return (
    <section className="py-24 md:py-32 bg-[#0a0a0a] relative overflow-hidden">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
      />
      
      <div className="relative z-10 max-w-[680px] mx-auto px-7 text-center">
        <h2 className="text-[clamp(30px,5vw,56px)] font-semibold tracking-tight leading-tight mb-4">
          Pronto para{" "}
          <em className="not-italic text-green-500">transformar</em>
          <br />
          seu negócio?
        </h2>
        <p className="text-base text-[#888] mb-9 font-light">
          Agende uma análise gratuita e descubra como podemos acelerar seu crescimento.
        </p>

        <a
          href="https://wa.me/5551920031509?text=Olá! Vi o site da Lopy e quero uma análise gratuita do meu negócio."
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-10 py-4 text-base font-medium text-[#050505] bg-green-500 rounded-lg hover:bg-green-600 transition-all hover:-translate-y-0.5 group"
        >
          Agendar análise gratuita
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </a>

        <div className="flex justify-center gap-7 flex-wrap mt-6">
          <span className="text-[12px] text-[#555] flex items-center gap-1.5">
            <Check className="w-4 h-4 text-green-500" />
            Sem compromisso
          </span>
          <span className="text-[12px] text-[#555] flex items-center gap-1.5">
            <Check className="w-4 h-4 text-green-500" />
            Análise personalizada
          </span>
          <span className="text-[12px] text-[#555] flex items-center gap-1.5">
            <Check className="w-4 h-4 text-green-500" />
            Resposta em 24h
          </span>
        </div>
      </div>
    </section>
  )
}
