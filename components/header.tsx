"use client"

import { useState } from "react"
import { Menu, X, ShoppingBag } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-foreground" />
            <span className="text-xl font-serif tracking-tight" style={{ fontFamily: "var(--font-playfair)" }}>
              ATELIER MODE
            </span>
          </div>

          <button className="lg:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="메뉴 토글">
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <nav className="hidden lg:flex items-center gap-8">
            <a href="#about" className="text-sm tracking-wide hover:text-muted-foreground transition-colors">
              브랜드 소개
            </a>
            <a href="#values" className="text-sm tracking-wide hover:text-muted-foreground transition-colors">
              우리의 가치
            </a>
            <a href="#collections" className="text-sm tracking-wide hover:text-muted-foreground transition-colors">
              컬렉션
            </a>
            <a href="#story" className="text-sm tracking-wide hover:text-muted-foreground transition-colors">
              스토리
            </a>
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            <Button variant="ghost" size="icon">
              <ShoppingBag size={20} />
            </Button>
            <Button variant="default" className="tracking-wide">
              문의하기
            </Button>
          </div>
        </div>

        {isMenuOpen && (
          <nav className="lg:hidden py-6 border-t border-border">
            <div className="flex flex-col gap-4">
              <a href="#about" className="text-sm tracking-wide hover:text-muted-foreground transition-colors">
                브랜드 소개
              </a>
              <a href="#values" className="text-sm tracking-wide hover:text-muted-foreground transition-colors">
                우리의 가치
              </a>
              <a href="#collections" className="text-sm tracking-wide hover:text-muted-foreground transition-colors">
                컬렉션
              </a>
              <a href="#story" className="text-sm tracking-wide hover:text-muted-foreground transition-colors">
                스토리
              </a>
              <Button variant="default" className="w-full mt-4 tracking-wide">
                문의하기
              </Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
