"use client"

import { Megaphone, Palette, LineChart, MousePointerClick, PenTool, Settings } from "lucide-react"

const services = [
  {
    icon: MousePointerClick,
    num: "01",
    title: "Tráfego Pago",
    description: "Campanhas em Google, Meta e TikTok Ads que atraem clientes qualificados. Otimização constante para reduzir custos e aumentar conversões.",
    tags: ["Google Ads", "Meta Ads", "TikTok Ads"],
    wide: false,
  },
  {
    icon: Megaphone,
    num: "02",
    title: "Social Media",
    description: "Gestão completa das suas redes sociais. Conteúdo estratégico que constrói autoridade e gera engajamento real com seu público.",
    tags: ["Instagram", "LinkedIn", "Conteúdo"],
    wide: false,
  },
  {
    icon: Palette,
    num: "03",
    title: "Identidade Visual",
    description: "Branding que comunica o valor do seu negócio. Logo, paleta de cores, tipografia e manual de marca que destacam você da concorrência.",
    tags: ["Logo", "Branding", "Design"],
    wide: false,
  },
  {
    icon: LineChart,
    num: "04",
    title: "Análise e Relatórios",
    description: "Dashboards personalizados com métricas que importam. Acompanhamento em tempo real do ROI e performance das campanhas.",
    tags: ["Analytics", "Dashboards", "KPIs"],
    wide: false,
  },
  {
    icon: PenTool,
    num: "05",
    title: "Copywriting",
    description: "Textos persuasivos que vendem. Desde anúncios até landing pages, cada palavra pensada para converter visitantes em clientes.",
    tags: ["Copy", "Landing Pages", "Anúncios"],
    wide: false,
  },
  {
    icon: Settings,
    num: "06",
    title: "Consultoria Estratégica",
    description: "Análise completa do seu negócio e mercado. Plano de ação personalizado para atingir seus objetivos de crescimento.",
    tags: ["Estratégia", "Planejamento", "Mentoria"],
    wide: false,
  },
]

export function Services() {
  return (
    <section id="servicos" className="py-24 md:py-32 bg-[#050505]">
      <div className="max-w-[1160px] mx-auto px-7">
        <div className="mb-12">
          <span className="inline-flex items-center gap-2.5 text-[11px] font-medium tracking-[0.12em] uppercase text-green-500 mb-3.5">
            <span className="w-4 h-px bg-green-500" />
            Serviços
          </span>
          <h2 className="text-[clamp(28px,4vw,48px)] font-semibold tracking-tight leading-tight mb-4">
            Tudo que você precisa para <span className="text-green-500">crescer</span>
          </h2>
          <p className="text-base text-[#888] leading-relaxed max-w-[560px] font-light">
            Soluções integradas que trabalham juntas para maximizar seus resultados. 
            Cada serviço complementa o outro na jornada do seu cliente.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <div
                key={index}
                className={`
                  group bg-[#0a0a0a] border border-white/[0.08] rounded-2xl p-8
                  relative overflow-hidden transition-all duration-300
                  hover:border-green-500/30 hover:-translate-y-1
                  ${service.wide ? 'md:col-span-2' : ''}
                `}
              >
                {/* Glow effect */}
                <div className="absolute top-[-60px] right-[-60px] w-[200px] h-[200px] bg-[radial-gradient(circle,rgba(34,197,94,0.15)_0%,transparent_70%)] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-[11px] font-semibold tracking-[0.1em] text-[#444]">
                      {service.num}
                    </span>
                    <span className="text-green-500 font-semibold text-xs">
                      <Icon className="w-5 h-5" />
                    </span>
                  </div>

                  <h3 className="text-xl font-semibold text-[#f5f5f5] mb-2.5 tracking-tight">
                    {service.title}
                  </h3>
                  <p className="text-[14px] text-[#888] leading-relaxed mb-5">
                    {service.description}
                  </p>

                  <div className="flex gap-1.5 flex-wrap">
                    {service.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="text-[11px] text-[#555] bg-white/[0.04] border border-white/[0.08] px-2.5 py-1 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
