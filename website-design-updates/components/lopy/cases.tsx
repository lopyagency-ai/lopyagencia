"use client"

import Image from "next/image"

const cases = [
  {
    name: "Arthur Taufer",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-BTZCJIvGfa4R343Aqs3hoRz4yGf10f.png",
    description: "Serviço realizado com a LOPY para organizar o perfil e o feed, destacando a identidade do Arthur de forma mais profissional.",
    instagram: "@arthur_taufer",
    testimonial: "Cara, trabalho excelente! Curti muito. Prazo de entrega dentro do combinado. Entregou mais do que o esperado!",
    tags: ["Identidade Visual", "Social Media", "Feed"]
  },
  {
    name: "Vera e Marciel",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-iwJ2sBoJVnkiOKHTChgWPCgtIa1ZFK.png",
    description: "Serviço focado em alavancar as vendas, otimizar os canais de mídia e atrair novos clientes, visando um crescimento previsível e sustentável juntamente com a LOPY.",
    instagram: "@opcaoassessoriacontabilivoti",
    tags: ["Tráfego Pago", "Otimização", "Vendas"]
  },
  {
    name: "Caleb Telles",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%7B8E53FBF4-64E0-45B9-A7D9-8168DF8FA5F2%7D-CPM8wOyMSmrOLW9cJPzVHT2x2KeoYC.png",
    description: "Contrato fechado com o objetivo de aumentar a venda de serviços de assistência técnica em celulares, por meio de estratégias de tráfego pago e gestão estratégica das redes sociais, focadas em gerar mais clientes e fortalecer a presença digital do negócio.",
    instagram: "@multimais",
    tags: ["Tráfego Pago", "Redes Sociais", "Presença Digital"]
  }
]

export function Cases() {
  return (
    <section id="cases" className="py-24 md:py-32 bg-[#0a0a0a]">
      <div className="max-w-[1160px] mx-auto px-7">
        <div className="mb-12 text-center">
          <span className="inline-flex items-center gap-2.5 text-[11px] font-medium tracking-[0.12em] uppercase text-green-500 mb-3.5">
            <span className="w-4 h-px bg-green-500" />
            Cases
            <span className="w-4 h-px bg-green-500" />
          </span>
          <h2 className="text-[clamp(28px,4vw,48px)] font-semibold tracking-tight leading-tight mb-4">
            Resultados que <span className="text-green-500">falam por si</span>
          </h2>
          <p className="text-[#888] max-w-xl mx-auto">
            Conheça alguns dos nossos clientes e os resultados que alcançamos juntos.
          </p>
        </div>

        {/* Cases Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cases.map((caseItem, index) => (
            <div 
              key={index}
              className="group bg-[#0a0a0a] border border-white/[0.08] rounded-2xl overflow-hidden hover:border-green-500/30 transition-all duration-300"
            >
              {/* Image */}
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={caseItem.image}
                  alt={caseItem.name}
                  fill
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
                
                {/* Name overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-xl font-semibold text-green-500 mb-1">
                    {caseItem.name}
                  </h3>
                  <span className="text-[12px] text-[#888]">
                    {caseItem.instagram}
                  </span>
                </div>
              </div>
              
              {/* Content */}
              <div className="p-6 pt-4">
                {/* Testimonial if exists */}
                {caseItem.testimonial && (
                  <div className="bg-[#050505] border border-white/[0.05] rounded-xl p-4 mb-4">
                    <p className="text-[13px] text-[#f5f5f5] italic leading-relaxed">
                      &quot;{caseItem.testimonial}&quot;
                    </p>
                  </div>
                )}
                
                <p className="text-[13px] text-[#888] leading-relaxed mb-4">
                  {caseItem.description}
                </p>
                
                {/* Tags */}
                <div className="flex gap-2 flex-wrap">
                  {caseItem.tags.map((tag, tagIndex) => (
                    <span 
                      key={tagIndex}
                      className="text-[10px] text-[#555] bg-white/[0.04] border border-white/[0.08] px-2.5 py-1 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
