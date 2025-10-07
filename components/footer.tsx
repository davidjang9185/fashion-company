export function Footer() {
  return (
    <footer className="bg-foreground text-background py-16 px-6 lg:px-12">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-background" />
              <span className="text-xl font-serif tracking-tight" style={{ fontFamily: "var(--font-playfair)" }}>
                ATELIER MODE
              </span>
            </div>
            <p className="text-background/70 leading-relaxed">
              세련된 디자인과 최상의 품질로 당신의 스타일을 완성합니다
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4 tracking-wide">쇼핑</h3>
            <ul className="space-y-3 text-background/70">
              <li>
                <a href="#" className="hover:text-background transition-colors">
                  우먼즈
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-background transition-colors">
                  맨즈
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-background transition-colors">
                  액세서리
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-background transition-colors">
                  신상품
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4 tracking-wide">고객지원</h3>
            <ul className="space-y-3 text-background/70">
              <li>
                <a href="#" className="hover:text-background transition-colors">
                  배송 안내
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-background transition-colors">
                  반품/교환
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-background transition-colors">
                  사이즈 가이드
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-background transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4 tracking-wide">회사</h3>
            <ul className="space-y-3 text-background/70">
              <li>
                <a href="#" className="hover:text-background transition-colors">
                  브랜드 소개
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-background transition-colors">
                  채용
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-background transition-colors">
                  매장 안내
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-background transition-colors">
                  문의하기
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-background/70 text-sm">© 2025 ATELIER MODE. All rights reserved.</p>
            <div className="flex gap-6 text-sm text-background/70">
              <a href="#" className="hover:text-background transition-colors">
                이용약관
              </a>
              <a href="#" className="hover:text-background transition-colors">
                개인정보처리방침
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
