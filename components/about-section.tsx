export function AboutSection() {
  return (
    <section id="about" className="py-20 lg:py-32 px-6 lg:px-12 bg-secondary/30">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <h2
              className="text-4xl md:text-5xl lg:text-6xl font-serif mb-6 leading-tight text-balance"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              우리는 패션을
              <br />
              예술로 만듭니다
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              2015년 설립된 ATELIER MODE는 한국의 대표적인 프리미엄 패션 브랜드로, 독창적인 디자인과 완벽한 핏을
              추구합니다.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              우리는 단순히 옷을 만드는 것이 아니라, 착용하는 순간 자신감과 우아함을 느낄 수 있는 경험을 제공합니다.
            </p>
          </div>
          <div className="relative aspect-[4/5] bg-muted rounded-sm overflow-hidden">
            <img src="/elegant-fashion-atelier-workspace-with-fabrics.jpg" alt="아틀리에 작업 공간" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  )
}
