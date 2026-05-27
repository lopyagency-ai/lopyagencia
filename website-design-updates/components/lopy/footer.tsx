import Link from "next/link"
import { Instagram, MessageCircle } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-white/[0.08] pt-12 pb-8">
      <div className="max-w-[1160px] mx-auto px-7">
        <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr] gap-12 mb-10">
          <div>
            <Link href="/" className="text-xl font-semibold tracking-tight text-[#f5f5f5] mb-2.5 block">
              Lopy<span className="text-green-500">.</span>
            </Link>
            <p className="text-[13px] text-[#888] leading-relaxed max-w-[260px]">
              Agência de marketing em Ivoti, RS. Conectamos cada etapa da jornada do seu cliente.
            </p>
            <div className="flex gap-3 mt-4">
              <a
                href="https://instagram.com/lopy.agency"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-[#888] hover:text-green-500 hover:border-green-500/30 transition-all"
                aria-label="Instagram da Lopy"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/5551920031509"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-[#888] hover:text-green-500 hover:border-green-500/30 transition-all"
                aria-label="WhatsApp da Lopy"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-[11px] font-semibold tracking-[0.1em] uppercase text-[#555] mb-4">
              Navegação
            </h4>
            <ul className="flex flex-col gap-2.5">
              <li>
                <a href="#jornada" className="text-[13px] text-[#888] hover:text-[#f5f5f5] transition-colors">
                  Jornada
                </a>
              </li>
              <li>
                <a href="#solucao" className="text-[13px] text-[#888] hover:text-[#f5f5f5] transition-colors">
                  Solução
                </a>
              </li>
              <li>
                <a href="#servicos" className="text-[13px] text-[#888] hover:text-[#f5f5f5] transition-colors">
                  Serviços
                </a>
              </li>
              <li>
                <a href="#cases" className="text-[13px] text-[#888] hover:text-[#f5f5f5] transition-colors">
                  Cases
                </a>
              </li>
              <li>
                <a href="#faq" className="text-[13px] text-[#888] hover:text-[#f5f5f5] transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] font-semibold tracking-[0.1em] uppercase text-[#555] mb-4">
              Contato
            </h4>
            <ul className="flex flex-col gap-2.5">
              <li>
                <a 
                  href="https://wa.me/5551920031509"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[13px] text-[#888] hover:text-[#f5f5f5] transition-colors"
                >
                  WhatsApp
                </a>
              </li>
              <li>
                <a 
                  href="https://instagram.com/lopy.agency"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[13px] text-[#888] hover:text-[#f5f5f5] transition-colors"
                >
                  Instagram
                </a>
              </li>
              <li>
                <span className="text-[13px] text-[#888]">
                  Ivoti, RS — Brasil
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-white/[0.08] flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-[12px] text-[#555]">
            © {new Date().getFullYear()} Lopy Agency. Todos os direitos reservados.
          </p>
          <p className="text-[12px] text-[#555]">
            Feito com 💚 em Ivoti
          </p>
        </div>
      </div>
    </footer>
  )
}
