"use client"

export function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden pt-[68px]">
      {/* Simple gradient background - no canvas */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 via-transparent to-transparent pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-green-500/5 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="relative z-10 max-w-[1160px] mx-auto px-7 py-20 md:py-24">
        <span className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.1em] uppercase text-green-500 mb-7">
          <span className="w-6 h-px bg-green-500" />
          Gestão da Jornada do Cliente
        </span>

        <h1 className="text-[clamp(40px,6.5vw,80px)] font-semibold leading-[1.03] tracking-tight mb-6">
          <span className="text-[#f5f5f5]">Transformamos</span>{" "}
          <em className="not-italic text-green-500">desconhecidos</em>
          <br />
          <span className="font-light italic text-[#888]">em clientes que</span>{" "}
          <em className="not-italic text-green-500">vendem</em>{" "}
          <span className="text-[#f5f5f5]">por você</span>
        </h1>

        <p className="text-[clamp(15px,1.8vw,18px)] text-[#888] max-w-[520px] leading-relaxed mb-10 font-light">
          Do primeiro clique à recomendação espontânea. Criamos estratégias que 
          guiam cada etapa da jornada — para que seu cliente chegue, fique e indique.
        </p>

        <div className="flex gap-3 flex-wrap">
          <a
            href="https://wa.me/5551920031509?text=Olá! Vi o site da Lopy e quero uma análise gratuita."
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 text-[15px] font-medium text-[#050505] bg-green-500 rounded-lg hover:bg-green-400 transition-colors inline-flex items-center gap-2"
          >
            Quero escalar meu negócio
            <span>→</span>
          </a>
          <a
            href="#jornada"
            className="px-8 py-4 text-[15px] font-medium text-[#888] border border-white/[0.08] rounded-lg hover:text-[#f5f5f5] hover:border-white/15 transition-colors"
          >
            Ver a jornada
          </a>
        </div>

        <div className="flex gap-12 mt-20 pt-10 border-t border-white/[0.08] flex-wrap">
          <div>
            <div className="text-[30px] font-semibold tracking-tight text-[#f5f5f5]">
              +<span className="text-green-500">150</span>%
            </div>
            <div className="text-[12px] text-[#444] mt-0.5">aumento médio em leads</div>
          </div>
          <div>
            <div className="text-[30px] font-semibold tracking-tight text-[#f5f5f5]">
              <span className="text-green-500">R$</span>2M+
            </div>
            <div className="text-[12px] text-[#444] mt-0.5">gerenciados em tráfego</div>
          </div>
          <div>
            <div className="text-[30px] font-semibold tracking-tight text-[#f5f5f5]">
              <span className="text-green-500">50</span>+
            </div>
            <div className="text-[12px] text-[#444] mt-0.5">empresas transformadas</div>
          </div>
        </div>
      </div>
    </section>
  )
}
