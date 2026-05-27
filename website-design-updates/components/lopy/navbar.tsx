"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"

const navLinks = [
  { href: "#jornada", label: "Jornada" },
  { href: "#solucao", label: "Solução" },
  { href: "#servicos", label: "Serviços" },
  { href: "#cases", label: "Cases" },
  { href: "#faq", label: "FAQ" },
]

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setIsMobileMenuOpen(false)
    }
  }

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-[#050505]/95 backdrop-blur-xl border-b border-white/[0.08]"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-[1160px] mx-auto px-7 h-[68px] flex items-center justify-between">
          <Link
            href="/"
            className="text-[22px] font-semibold text-[#f5f5f5] tracking-tight flex items-center"
          >
            Lopy<span className="text-green-500">.</span>
          </Link>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex items-center gap-9">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => scrollToSection(e, link.href)}
                  className="text-[13px] text-[#888] hover:text-[#f5f5f5] transition-colors cursor-pointer"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden md:flex items-center gap-3">
            <a
              href="#cases"
              onClick={(e) => scrollToSection(e, "#cases")}
              className="px-5 py-2.5 text-[13px] font-medium text-[#888] border border-white/[0.08] rounded-md hover:text-[#f5f5f5] hover:border-white/15 transition-all"
            >
              Ver cases
            </a>
            <a
              href="https://wa.me/5551920031509?text=Olá! Vi o site da Lopy e quero uma análise gratuita."
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 text-[13px] font-medium text-[#050505] bg-green-500 rounded-md hover:bg-green-600 transition-all hover:-translate-y-0.5"
            >
              Diagnóstico gratuito →
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-5 h-5 text-[#f5f5f5]" />
            ) : (
              <Menu className="w-5 h-5 text-[#f5f5f5]" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 top-[68px] bg-[#050505] z-40 flex flex-col p-7 gap-1 transition-all duration-300 md:hidden ${
          isMobileMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      >
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={(e) => scrollToSection(e, link.href)}
            className="text-lg font-medium text-[#f5f5f5] py-4 border-b border-white/[0.08]"
          >
            {link.label}
          </a>
        ))}
        <a
          href="https://wa.me/5551920031509?text=Olá! Quero um diagnóstico gratuito."
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 py-4 text-center text-[15px] font-medium text-[#050505] bg-green-500 rounded-lg"
        >
          Diagnóstico gratuito →
        </a>
      </div>
    </>
  )
}
