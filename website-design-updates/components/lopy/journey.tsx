"use client"

import { useState } from "react"
import { Eye, Lightbulb, Heart, MessageCircle, Users, Star } from "lucide-react"

const journeySteps = [
  {
    id: 1,
    icon: Eye,
    title: "Descoberta",
    description: "O cliente não conhece sua empresa",
    status: "Desconhecido"
  },
  {
    id: 2,
    icon: Lightbulb,
    title: "Interesse",
    description: "Ele viu você, mas precisa de mais",
    status: "Curioso"
  },
  {
    id: 3,
    icon: Heart,
    title: "Desejo",
    description: "Ele quer, mas ainda não decidiu",
    status: "Interessado"
  },
  {
    id: 4,
    icon: MessageCircle,
    title: "Ação",
    description: "O momento da decisão",
    status: "Lead"
  },
  {
    id: 5,
    icon: Users,
    title: "Experiência",
    description: "Depois da compra, o trabalho continua",
    status: "Cliente"
  },
  {
    id: 6,
    icon: Star,
    title: "Advocacia",
    description: "Seu cliente se torna um vendedor",
    status: "Indicador"
  },
]

export function Journey() {
  const [activeStep, setActiveStep] = useState(0)

  const progress = ((activeStep + 1) / journeySteps.length) * 100

  return (
    <section id="jornada" className="py-24 md:py-32 bg-[#050505]">
      <div className="max-w-6xl mx-auto px-5">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-3 text-xs font-medium tracking-widest uppercase text-green-500 mb-6">
            <span className="w-8 h-px bg-green-500" />
            A Jornada
            <span className="w-8 h-px bg-green-500" />
          </span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Do <span className="text-[#333]">desconhecido</span> ao{" "}
            <span className="text-green-500">indicador</span>
          </h2>
          <p className="text-[#666] text-lg max-w-xl mx-auto">
            Cada etapa estrategicamente gerenciada para transformar estranhos em promotores da sua marca
          </p>
        </div>

        {/* Progress Bar */}
        <div className="flex items-center justify-center gap-4 mb-12">
          <span className="text-sm text-[#555]">Desconhecido</span>
          <div className="w-48 md:w-64 h-1.5 bg-[#111] rounded-full overflow-hidden">
            <div 
              className="h-full bg-green-500 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="text-sm text-green-500">Indicador</span>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
          {journeySteps.map((step, index) => {
            const Icon = step.icon
            const isActive = activeStep === index
            const isPast = index < activeStep
            
            return (
              <button
                key={step.id}
                onClick={() => setActiveStep(index)}
                className={`
                  relative p-4 rounded-xl text-center transition-all duration-200
                  ${isActive 
                    ? 'bg-green-500 text-[#050505] scale-105' 
                    : isPast 
                      ? 'bg-[#0a0a0a] border border-green-500/30' 
                      : 'bg-[#0a0a0a] border border-white/5 hover:border-white/10'
                  }
                `}
              >
                <div className={`
                  w-10 h-10 mx-auto rounded-lg flex items-center justify-center mb-2
                  ${isActive ? 'bg-white/20' : isPast ? 'bg-green-500/20' : 'bg-white/5'}
                `}>
                  <Icon className={`w-5 h-5 ${isActive ? 'text-[#050505]' : isPast ? 'text-green-500' : 'text-[#555]'}`} />
                </div>
                <div className={`text-xs font-medium ${isActive ? 'text-[#050505]' : 'text-[#f5f5f5]'}`}>
                  {step.title}
                </div>
                <div className={`text-[10px] mt-1 ${isActive ? 'text-[#050505]/70' : 'text-[#555]'}`}>
                  {step.status}
                </div>
              </button>
            )
          })}
        </div>

        {/* Active Card Detail */}
        <div className="bg-[#0a0a0a] border border-white/5 rounded-2xl p-6 md:p-8">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center shrink-0">
              {(() => {
                const Icon = journeySteps[activeStep].icon
                return <Icon className="w-6 h-6 text-green-500" />
              })()}
            </div>
            <div>
              <div className="text-xs text-green-500 font-medium mb-1">
                Etapa {activeStep + 1} de {journeySteps.length}
              </div>
              <h3 className="text-xl font-semibold text-[#f5f5f5] mb-2">
                {journeySteps[activeStep].title}
              </h3>
              <p className="text-[#888]">
                {journeySteps[activeStep].description}
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-10 text-center">
          <a 
            href="#solucao"
            className="inline-flex items-center gap-2 px-6 py-3 bg-green-500 text-[#050505] font-medium rounded-lg hover:bg-green-400 transition-colors"
          >
            Veja como funciona
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
