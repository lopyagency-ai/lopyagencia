"use client"

import { useState } from "react"
import { ArrowRight, Target, Sparkles, BarChart3, Zap } from "lucide-react"

const metrics = [
  { metric: "+847%", label: "ROI Médio", desc: "Retorno sobre investimento" },
  { metric: "3.2x", label: "Mais Leads", desc: "Aumento em leads qualificados" },
  { metric: "-62%", label: "Custo por Lead", desc: "Redução no custo de aquisição" },
]

const features = [
  { icon: Target, title: "Tráfego Pago", desc: "Campanhas que atraem compradores" },
  { icon: Sparkles, title: "Social Media", desc: "Conteúdo que gera conexão" },
  { icon: BarChart3, title: "Análise de Dados", desc: "Decisões baseadas em números" },
  { icon: Zap, title: "Automação", desc: "Processos que trabalham 24h" },
]

export function ValueProposition() {
  const [activeMetric, setActiveMetric] = useState(0)

  return (
    <section id="solucao" className="py-24 md:py-32 bg-[#0a0a0a]">
      <div className="max-w-6xl mx-auto px-5">
        {/* Header */}
        <div className="mb-12">
          <span className="inline-flex items-center gap-2 text-xs font-medium tracking-widest uppercase text-green-500 mb-4">
            <span className="w-4 h-px bg-green-500" />
            Nossa Solução
          </span>
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight mb-4">
            Marketing que <span className="text-green-500">entrega resultados</span>
          </h2>
          <p className="text-[#888] text-lg max-w-xl">
            Criamos sistemas de crescimento previsível que transformam investimento em lucro.
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Metrics Card */}
          <div className="bg-[#050505] border border-white/5 rounded-2xl p-8">
            <span className="text-sm text-green-500 font-medium mb-6 block">Resultados Reais</span>
            
            <div className="mb-8">
              <div className="text-6xl md:text-7xl font-bold text-green-500 mb-2">
                {metrics[activeMetric].metric}
              </div>
              <div className="text-lg text-[#f5f5f5] font-medium">{metrics[activeMetric].label}</div>
              <div className="text-sm text-[#666]">{metrics[activeMetric].desc}</div>
            </div>

            <div className="flex gap-2">
              {metrics.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveMetric(i)}
                  className={`h-1 rounded-full transition-all ${activeMetric === i ? 'w-8 bg-green-500' : 'w-4 bg-white/20'}`}
                />
              ))}
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-2 gap-3">
            {features.map((f, i) => {
              const Icon = f.icon
              return (
                <div key={i} className="bg-[#050505] border border-white/5 rounded-xl p-5 hover:border-green-500/20 transition-colors">
                  <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-green-500" />
                  </div>
                  <h4 className="text-sm font-semibold text-[#f5f5f5] mb-1">{f.title}</h4>
                  <p className="text-xs text-[#666]">{f.desc}</p>
                </div>
              )
            })}
          </div>
        </div>

        {/* Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {[
            { num: "01", title: "Estratégia", desc: "Planejamento baseado em dados" },
            { num: "02", title: "Execução", desc: "Implementação ágil e contínua" },
            { num: "03", title: "Escala", desc: "Crescimento previsível" },
          ].map((p, i) => (
            <div key={i} className="bg-[#050505] border border-white/5 rounded-xl p-6 hover:border-green-500/20 transition-colors">
              <span className="text-xs font-semibold text-[#333] mb-4 block">{p.num}</span>
              <h3 className="text-lg font-semibold text-[#f5f5f5] mb-1">{p.title}</h3>
              <p className="text-sm text-[#666]">{p.desc}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <a
            href="https://wa.me/5551920031509?text=Olá! Vi os resultados no site e quero saber mais."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-green-500 text-[#050505] font-medium rounded-lg hover:bg-green-400 transition-colors"
          >
            Quero esses resultados
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  )
}
