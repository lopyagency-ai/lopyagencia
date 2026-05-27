export function Ticker() {
  const items = [
    "Tráfego Pago",
    "Social Media",
    "Identidade Visual",
    "Copywriting",
    "Análise de Dados",
    "Estratégia Digital",
    "Google Ads",
    "Meta Ads",
    "Branding",
    "Landing Pages",
  ]

  return (
    <div className="overflow-hidden border-y border-white/[0.08] bg-[#0a0a0a] py-3.5">
      <div className="flex animate-ticker">
        {[...items, ...items].map((item, index) => (
          <div
            key={index}
            className="flex items-center gap-4 px-8 whitespace-nowrap"
          >
            <span className="text-[11px] font-medium tracking-[0.1em] uppercase text-[#555]">
              {item}
            </span>
            <span className="text-[8px] text-green-500">●</span>
          </div>
        ))}
      </div>
    </div>
  )
}
