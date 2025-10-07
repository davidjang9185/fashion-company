import { Button } from "@/components/ui/button"

export function StorySection() {
  return (
    <section id="story" className="py-20 lg:py-32 px-6 lg:px-12">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="relative aspect-[4/3] bg-muted rounded-sm overflow-hidden order-2 lg:order-1">
            <img src="/fashion-designer-working-on-clothing-design.jpg" alt="디자이너 작업 모습" className="w-full h-full object-cover" />
          </div>
          <div className="order-1 lg:order-2">
            <h2
              className="text-4xl md:text-5xl font-serif mb-6 leading-tight text-balance"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              당신의 이야기를
              <br />
              함께 만들어갑니다
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              ATELIER MODE는 단순한 패션 브랜드를 넘어, 고객 한 분 한 분의 라이프스타일과 개성을 존중하는 파트너입니다.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              우리의 디자이너들은 끊임없이 연구하고 혁신하며, 당신만의 특별한 순간을 더욱 빛나게 만들 제품을 선보입니다.
            </p>
            <Button size="lg" variant="outline" className="tracking-wide bg-transparent">
              브랜드 스토리 자세히 보기
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
