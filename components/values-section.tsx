export function ValuesSection() {
  const values = [
    {
      number: "01",
      title: "장인정신",
      description: "숙련된 장인들의 손길로 완성되는 모든 제품은 최고의 품질을 자랑합니다.",
    },
    {
      number: "02",
      title: "지속가능성",
      description: "환경을 생각하는 소재 선택과 생산 과정으로 지속 가능한 패션을 실현합니다.",
    },
    {
      number: "03",
      title: "혁신적 디자인",
      description: "전통과 현대의 조화로운 만남, 시대를 초월하는 디자인을 추구합니다.",
    },
  ]

  return (
    <section id="values" className="py-20 lg:py-32 px-6 lg:px-12">
      <div className="container mx-auto">
        <div className="max-w-3xl mb-16">
          <h2
            className="text-4xl md:text-5xl font-serif mb-6 text-balance"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            우리의 핵심 가치
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            ATELIER MODE가 추구하는 세 가지 핵심 가치는 모든 제품과 서비스에 반영됩니다.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {values.map((value) => (
            <div key={value.number} className="group">
              <div
                className="text-6xl font-serif mb-6 text-muted-foreground/30 group-hover:text-foreground/50 transition-colors"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                {value.number}
              </div>
              <h3 className="text-2xl font-serif mb-4" style={{ fontFamily: "var(--font-playfair)" }}>
                {value.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
