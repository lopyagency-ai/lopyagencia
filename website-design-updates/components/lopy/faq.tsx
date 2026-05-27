"use client"

import { useState } from "react"
import { Plus } from "lucide-react"

const faqs = [
  {
    question: "Quanto tempo leva para ver resultados?",
    answer: "Os primeiros resultados de tráfego pago aparecem em 2-4 semanas. Para estratégias orgânicas de social media, o crescimento consistente começa a partir de 60-90 dias. O importante é que trabalhamos com metas claras e mensuráveis desde o início.",
  },
  {
    question: "Qual o investimento mínimo para começar?",
    answer: "Depende do seu objetivo e mercado. Recomendamos um investimento mínimo em mídia de R$1.500/mês para tráfego pago, além da nossa gestão. Mas fazemos uma análise gratuita para definir o orçamento ideal para seu negócio.",
  },
  {
    question: "Vocês garantem resultados?",
    answer: "Garantimos nosso comprometimento com métricas claras e otimização constante. Trabalhamos com KPIs definidos em contrato e relatórios transparentes. Nosso histórico mostra que 94% dos clientes renovam após o primeiro trimestre.",
  },
  {
    question: "Como funciona o acompanhamento?",
    answer: "Você recebe relatórios semanais simplificados e um relatório mensal completo. Além disso, tem acesso a um dashboard em tempo real e reuniões quinzenais de alinhamento estratégico.",
  },
  {
    question: "Atendem empresas de qualquer segmento?",
    answer: "Temos experiência em diversos segmentos, mas somos especialistas em serviços locais, e-commerce e infoprodutos. Na análise inicial, avaliamos se temos fit com seu negócio para garantir os melhores resultados.",
  },
  {
    question: "Posso cancelar quando quiser?",
    answer: "Sim. Trabalhamos com contratos de fidelidade mínima de 3 meses (tempo necessário para validar estratégias), mas após esse período o cancelamento pode ser feito com 30 dias de aviso.",
  },
]

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section id="faq" className="py-24 md:py-32 bg-[#050505]">
      <div className="max-w-[1160px] mx-auto px-7">
        <div className="mb-12">
          <span className="inline-flex items-center gap-2.5 text-[11px] font-medium tracking-[0.12em] uppercase text-green-500 mb-3.5">
            <span className="w-4 h-px bg-green-500" />
            FAQ
          </span>
          <h2 className="text-[clamp(28px,4vw,48px)] font-semibold tracking-tight leading-tight mb-4">
            Perguntas <span className="text-green-500">frequentes</span>
          </h2>
        </div>

        <div className="max-w-[720px]">
          {faqs.map((faq, index) => (
            <div key={index} className="border-b border-white/[0.08]">
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full text-left py-6 flex items-center justify-between gap-4 group"
              >
                <span className="text-[15px] font-medium text-[#f5f5f5] group-hover:text-green-500 transition-colors">
                  {faq.question}
                </span>
                <span className={`
                  w-7 h-7 min-w-[28px] rounded-full flex items-center justify-center
                  border border-white/[0.08] text-[#888] text-sm
                  transition-all duration-300
                  ${openIndex === index 
                    ? 'rotate-45 bg-green-500/10 text-green-500 border-green-500/30' 
                    : 'bg-[#0a0a0a]'
                  }
                `}>
                  <Plus className="w-4 h-4" />
                </span>
              </button>
              <div className={`
                overflow-hidden transition-all duration-300 ease-out
                ${openIndex === index ? 'max-h-60 pb-6' : 'max-h-0'}
              `}>
                <p className="text-[14px] text-[#888] leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
