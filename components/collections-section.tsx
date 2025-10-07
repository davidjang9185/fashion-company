export function CollectionsSection() {
  const collections = [
    {
      title: "우먼즈 컬렉션",
      description: "현대 여성의 우아함과 강인함을 표현하는 시그니처 라인",
      image: "/elegant-womens-fashion-collection.jpg",
    },
    {
      title: "맨즈 컬렉션",
      description: "세련된 남성을 위한 클래식과 모던의 완벽한 조화",
      image: "/sophisticated-mens-fashion-collection.jpg",
    },
    {
      title: "액세서리",
      description: "스타일을 완성하는 프리미엄 액세서리 라인",
      image: "/luxury-fashion-accessories.jpg",
    },
  ]

  return (
    <section id="collections" className="py-20 lg:py-32 px-6 lg:px-12 bg-secondary/30">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2
            className="text-4xl md:text-5xl font-serif mb-6 text-balance"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            시즌 컬렉션
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            각 시즌마다 새롭게 선보이는 ATELIER MODE의 독창적인 컬렉션을 만나보세요
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {collections.map((collection, index) => (
            <div key={index} className="group cursor-pointer">
              <div className="relative aspect-[4/5] bg-muted rounded-sm overflow-hidden mb-6">
                <img
                  src={collection.image || "/placeholder.svg"}
                  alt={collection.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="text-2xl font-serif mb-3" style={{ fontFamily: "var(--font-playfair)" }}>
                {collection.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">{collection.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
