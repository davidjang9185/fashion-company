import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="pt-32 pb-20 lg:pt-40 lg:pb-32 px-6 lg:px-12">
      <div className="container mx-auto">
        <div className="max-w-5xl mx-auto text-center">
          <h1
            className="text-5xl md:text-7xl lg:text-8xl font-serif leading-tight mb-8 text-balance"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            세련된 디자인과
            <br />
            최상의 품질
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed text-pretty">
            ATELIER MODE는 현대적인 감각과 전통적인 장인정신을 결합하여 당신만의 특별한 스타일을 완성합니다
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="group tracking-wide w-48">
              컬렉션 둘러보기
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
            </Button>
            <Button size="lg" variant="outline" className="tracking-wide bg-transparent h-12 w-48">
              브랜드 스토리
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
