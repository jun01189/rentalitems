import { useEffect, useState } from 'react'
import heroIllustration from './assets/rental-hero.svg'
import './App.css'

const navigationItems = [
  { label: '홈', href: '#home' },
  { label: '물품 둘러보기', href: '#browse' },
  { label: '대여 희망 목록', href: '#wanted' },
]

const itemCategories = ['전체', '공구', '캠핑', '전자기기', '생활용품'] as const
type ItemCategory = (typeof itemCategories)[number]
const distanceOptions = [1, 2, 3, 4, 5] as const

type SearchFilters = {
  searchTerm: string
  selectedCategory: ItemCategory
  maxDistance: number
}

type NeighborhoodItem = {
  id: string
  name: string
  category: Exclude<ItemCategory, '전체'>
  description: string
  dailyRate: number
  status: '대여 가능' | '대여 중'
  distanceKm: number
  visual: 'drill' | 'tent' | 'speaker' | 'coffee'
}

const neighborhoodItems: NeighborhoodItem[] = [
  {
    id: 'tool-drill',
    name: '무선 전동 드릴',
    category: '공구',
    description: '가구 조립과 간단한 수리에 편리한 충전식 드릴이에요.',
    dailyRate: 5000,
    status: '대여 가능',
    distanceKm: 0.8,
    visual: 'drill',
  },
  {
    id: 'tool-wrench',
    name: '몽키 스패너',
    category: '공구',
    description: '배관과 자전거 정비에 쓸 수 있는 조절식 스패너예요.',
    dailyRate: 2500,
    status: '대여 가능',
    distanceKm: 1.2,
    visual: 'drill',
  },
  {
    id: 'tool-impact-driver',
    name: '임팩트 드라이버',
    category: '공구',
    description: '단단한 목재 작업에 적합한 강력한 드라이버예요.',
    dailyRate: 7000,
    status: '대여 중',
    distanceKm: 3.2,
    visual: 'drill',
  },
  {
    id: 'tool-sander',
    name: '전동 샌더',
    category: '공구',
    description: '목재 표면을 매끄럽게 다듬을 때 사용하기 좋아요.',
    dailyRate: 6000,
    status: '대여 가능',
    distanceKm: 4.5,
    visual: 'drill',
  },
  {
    id: 'tool-laser-level',
    name: '레이저 수평기',
    category: '공구',
    description: '선반이나 액자를 반듯하게 설치할 때 유용해요.',
    dailyRate: 4000,
    status: '대여 가능',
    distanceKm: 2,
    visual: 'drill',
  },
  {
    id: 'camp-tent',
    name: '감성 캠핑 텐트',
    category: '캠핑',
    description: '주말 가족 캠핑에 쓰기 좋은 2~3인용 텐트예요.',
    dailyRate: 12000,
    status: '대여 가능',
    distanceKm: 2.4,
    visual: 'tent',
  },
  {
    id: 'camp-chair',
    name: '접이식 캠핑 의자',
    category: '캠핑',
    description: '가볍게 접어 차에 싣기 좋은 휴대용 의자예요.',
    dailyRate: 2500,
    status: '대여 가능',
    distanceKm: 0.6,
    visual: 'tent',
  },
  {
    id: 'camp-stove',
    name: '휴대용 버너',
    category: '캠핑',
    description: '야외에서 간편하게 조리할 수 있는 버너예요.',
    dailyRate: 4000,
    status: '대여 중',
    distanceKm: 1.8,
    visual: 'tent',
  },
  {
    id: 'camp-sleeping-bag',
    name: '사계절 침낭',
    category: '캠핑',
    description: '쌀쌀한 밤에도 포근하게 사용할 수 있는 침낭이에요.',
    dailyRate: 3000,
    status: '대여 가능',
    distanceKm: 3.7,
    visual: 'tent',
  },
  {
    id: 'camp-cooler',
    name: '아이스박스',
    category: '캠핑',
    description: '음료와 식재료를 시원하게 보관할 수 있어요.',
    dailyRate: 3500,
    status: '대여 가능',
    distanceKm: 5,
    visual: 'tent',
  },
  {
    id: 'electronics-speaker',
    name: '블루투스 스피커',
    category: '전자기기',
    description: '휴대가 간편하고 야외에서도 쓰기 좋은 스피커예요.',
    dailyRate: 4000,
    status: '대여 중',
    distanceKm: 1.5,
    visual: 'speaker',
  },
  {
    id: 'electronics-projector',
    name: '미니 빔프로젝터',
    category: '전자기기',
    description: '집에서 영화 감상이나 작은 모임에 활용할 수 있어요.',
    dailyRate: 15000,
    status: '대여 가능',
    distanceKm: 1.4,
    visual: 'speaker',
  },
  {
    id: 'electronics-camera',
    name: '미러리스 카메라',
    category: '전자기기',
    description: '여행이나 특별한 날 고화질 사진을 남겨보세요.',
    dailyRate: 20000,
    status: '대여 중',
    distanceKm: 4.1,
    visual: 'speaker',
  },
  {
    id: 'electronics-tablet',
    name: '태블릿 PC',
    category: '전자기기',
    description: '영상 시청과 간단한 문서 작업에 적합해요.',
    dailyRate: 8000,
    status: '대여 가능',
    distanceKm: 0.9,
    visual: 'speaker',
  },
  {
    id: 'electronics-monitor',
    name: '휴대용 모니터',
    category: '전자기기',
    description: '노트북과 연결해 화면을 넓혀 사용할 수 있어요.',
    dailyRate: 9000,
    status: '대여 가능',
    distanceKm: 2.5,
    visual: 'speaker',
  },
  {
    id: 'home-coffee-set',
    name: '드립 커피 세트',
    category: '생활용품',
    description: '드리퍼와 서버가 포함된 홈카페 기본 세트예요.',
    dailyRate: 3000,
    status: '대여 가능',
    distanceKm: 0.7,
    visual: 'coffee',
  },
  {
    id: 'home-steam-cleaner',
    name: '스팀 청소기',
    category: '생활용품',
    description: '바닥과 주방을 깔끔하게 청소할 때 사용하세요.',
    dailyRate: 7000,
    status: '대여 중',
    distanceKm: 1.1,
    visual: 'coffee',
  },
  {
    id: 'home-air-fryer',
    name: '에어프라이어',
    category: '생활용품',
    description: '간단한 간식과 요리를 만들기 편리한 조리기구예요.',
    dailyRate: 6000,
    status: '대여 가능',
    distanceKm: 3.3,
    visual: 'coffee',
  },
  {
    id: 'home-sewing-machine',
    name: '가정용 재봉틀',
    category: '생활용품',
    description: '간단한 옷 수선이나 취미 재봉에 사용할 수 있어요.',
    dailyRate: 8000,
    status: '대여 가능',
    distanceKm: 4.8,
    visual: 'coffee',
  },
  {
    id: 'home-floor-lamp',
    name: '스탠드 조명',
    category: '생활용품',
    description: '독서 공간이나 침실 분위기를 따뜻하게 밝혀줘요.',
    dailyRate: 2000,
    status: '대여 가능',
    distanceKm: 2.2,
    visual: 'coffee',
  },
]

const recommendedItems = [
  {
    name: '무선 전동 드릴',
    category: '공구',
    dailyRate: '5,000원',
    status: '대여 가능',
    visual: 'drill',
  },
  {
    name: '감성 캠핑 텐트',
    category: '캠핑',
    dailyRate: '12,000원',
    status: '대여 가능',
    visual: 'tent',
  },
  {
    name: '블루투스 스피커',
    category: '전자기기',
    dailyRate: '4,000원',
    status: '대여 중',
    visual: 'speaker',
  },
  {
    name: '드립 커피 세트',
    category: '생활용품',
    dailyRate: '3,000원',
    status: '대여 가능',
    visual: 'coffee',
  },
] as const

function readSearchFiltersFromUrl(): SearchFilters {
  const params = new URLSearchParams(window.location.search)
  const categoryParam = params.get('category')
  const distanceParam = Number(params.get('distance'))

  return {
    searchTerm: params.get('q') ?? '',
    selectedCategory:
      itemCategories.find((category) => category === categoryParam) ?? '전체',
    maxDistance:
      distanceOptions.find((distance) => distance === distanceParam) ?? 1,
  }
}

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [searchFilters, setSearchFilters] = useState(readSearchFiltersFromUrl)
  const { searchTerm, selectedCategory, maxDistance } = searchFilters

  useEffect(() => {
    const url = new URL(window.location.href)

    if (searchTerm) {
      url.searchParams.set('q', searchTerm)
    } else {
      url.searchParams.delete('q')
    }

    if (selectedCategory === '전체') {
      url.searchParams.delete('category')
    } else {
      url.searchParams.set('category', selectedCategory)
    }

    if (maxDistance === 1) {
      url.searchParams.delete('distance')
    } else {
      url.searchParams.set('distance', String(maxDistance))
    }

    window.history.replaceState(
      window.history.state,
      '',
      `${url.pathname}${url.search}${url.hash}`,
    )
  }, [searchTerm, selectedCategory, maxDistance])

  const normalizedSearchTerm = searchTerm.trim().toLowerCase()
  const filteredNeighborhoodItems = neighborhoodItems.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(normalizedSearchTerm)
    const matchesCategory =
      selectedCategory === '전체' || item.category === selectedCategory
    const matchesDistance = item.distanceKm <= maxDistance

    return matchesSearch && matchesCategory && matchesDistance
  })

  const resetSearch = () => {
    setSearchFilters({
      searchTerm: '',
      selectedCategory: '전체',
      maxDistance: 1,
    })
  }

  return (
    <>
      <header className="site-header">
        <div className="header-content">
          <a
            className="brand"
            href="#home"
            aria-label="우리동네 물건 대여 홈"
            onClick={() => setIsMenuOpen(false)}
          >
            <span className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path
                  d="M4.5 8.5 12 4l7.5 4.5v10a1 1 0 0 1-1 1h-13a1 1 0 0 1-1-1v-10Z"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                <path
                  d="M9 19.5v-6h6v6M4.5 9l7.5 4.5L19.5 9"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className="brand-name">우리동네 물건 대여</span>
          </a>

          <button
            className="menu-toggle"
            type="button"
            aria-label={isMenuOpen ? '메뉴 닫기' : '메뉴 열기'}
            aria-expanded={isMenuOpen}
            aria-controls="primary-navigation"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>

          <nav
            className={`primary-navigation${isMenuOpen ? ' is-open' : ''}`}
            id="primary-navigation"
            aria-label="주요 메뉴"
          >
            {navigationItems.map((item) => (
              <a
                className="navigation-link"
                href={item.href}
                key={item.href}
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <button
              className="register-button"
              type="button"
              onClick={() => setIsMenuOpen(false)}
            >
              물품 등록
            </button>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-content">
            <div className="hero-copy">
              <p className="hero-eyebrow">가까운 이웃과 함께하는 공유</p>
              <h1 id="hero-title">필요한 물건, 우리 동네에서 빌려요</h1>
              <p className="hero-description">
                가까운 이웃에게 필요한 물건을 합리적인 가격으로 빌려보세요.
              </p>
              <button className="hero-button" type="button">
                물품 둘러보기
                <span aria-hidden="true">→</span>
              </button>
            </div>
            <div className="hero-visual">
              <img
                src={heroIllustration}
                alt="이웃과 필요한 물건을 나누는 모습을 그린 일러스트"
              />
            </div>
          </div>
        </section>

        <section className="recommendations" aria-labelledby="recommendations-title">
          <div className="recommendations-content">
            <div className="recommendations-heading">
              <div>
                <p className="recommendations-eyebrow">동네 이웃의 물건</p>
                <h2 id="recommendations-title">추천 물품</h2>
                <p className="recommendations-description">
                  우리 동네에서 필요한 물건을 찾아보세요.
                </p>
              </div>
            </div>

            <div className="product-grid">
              {recommendedItems.map((item) => (
                <article className="product-card" key={item.name}>
                  <div className={`product-art product-art--${item.visual}`}>
                    <svg
                      viewBox="0 0 320 210"
                      role="img"
                      aria-label={`${item.name} 일러스트`}
                    >
                      {item.visual === 'drill' && (
                        <g>
                          <path
                            d="M75 91a15 15 0 0 1 15-15h104a15 15 0 0 1 15 15v39a15 15 0 0 1-15 15h-54l-14 40h-39l8-40h-5a15 15 0 0 1-15-15V91Z"
                            fill="#A879E5"
                          />
                          <path d="M209 99h48v22h-48z" fill="#6B4A91" />
                          <path d="M257 106h37v8h-37z" fill="#A7A2AE" />
                          <path d="M107 96h43v27h-43z" fill="#F6D778" />
                          <path d="M122 143v27" stroke="#6B4A91" strokeWidth="8" />
                          <circle cx="179" cy="106" r="13" fill="#E8D8FF" />
                        </g>
                      )}
                      {item.visual === 'tent' && (
                        <g>
                          <path
                            d="m51 164 106-111 112 111H51Z"
                            fill="#E8A76F"
                          />
                          <path d="m157 53 1 111h111L157 53Z" fill="#D77C54" />
                          <path
                            d="m51 164 106-111 112 111"
                            stroke="#8E553C"
                            strokeLinejoin="round"
                            strokeWidth="7"
                          />
                          <path d="m129 164 28-68 31 68h-59Z" fill="#FFF2D8" />
                          <path d="M77 174h174" stroke="#6F9B6F" strokeLinecap="round" strokeWidth="7" />
                          <circle cx="245" cy="48" r="16" fill="#F5D87A" />
                        </g>
                      )}
                      {item.visual === 'speaker' && (
                        <g>
                          <rect x="112" y="34" width="96" height="146" rx="22" fill="#4B5064" />
                          <rect x="121" y="43" width="78" height="128" rx="16" fill="#697087" />
                          <circle cx="160" cy="91" r="25" fill="#B8C0D9" />
                          <circle cx="160" cy="91" r="13" fill="#555C73" />
                          <circle cx="160" cy="139" r="19" fill="#B8C0D9" />
                          <circle cx="160" cy="139" r="9" fill="#555C73" />
                          <circle cx="160" cy="55" r="3" fill="#A7E2C2" />
                        </g>
                      )}
                      {item.visual === 'coffee' && (
                        <g>
                          <path d="M95 81h117v68a38 38 0 0 1-38 38h-41a38 38 0 0 1-38-38V81Z" fill="#E3B875" />
                          <path d="M212 99h17a24 24 0 0 1 0 48h-17" stroke="#B48751" strokeWidth="10" />
                          <path d="M108 81h90" stroke="#F7E5C8" strokeLinecap="round" strokeWidth="8" />
                          <path d="M123 67c-7-10 7-13 0-23M153 67c-7-10 7-13 0-23M183 67c-7-10 7-13 0-23" stroke="#AA8CA5" strokeLinecap="round" strokeWidth="5" />
                          <path d="M101 192h125" stroke="#8C6946" strokeLinecap="round" strokeWidth="7" />
                        </g>
                      )}
                    </svg>
                  </div>
                  <div className="product-details">
                    <div className="product-meta">
                      <span className="product-category">{item.category}</span>
                      <span
                        className={`product-status${item.status === '대여 가능' ? ' is-available' : ' is-rented'}`}
                      >
                        {item.status}
                      </span>
                    </div>
                    <h3 className="product-name">{item.name}</h3>
                    <p className="product-price">
                      <strong>{item.dailyRate}</strong>
                      <span>/ 일</span>
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          className="neighborhood-search"
          id="browse"
          aria-labelledby="neighborhood-search-title"
        >
          <div className="neighborhood-search-content">
            <div className="neighborhood-search-heading">
              <p className="recommendations-eyebrow">내 주변 물품 찾기</p>
              <h2 id="neighborhood-search-title">어떤 물건이 필요하세요?</h2>
            </div>

            <div className="search-controls">
              <div className="search-input-row">
                <label className="search-input" htmlFor="item-search">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <circle
                      cx="10.8"
                      cy="10.8"
                      r="6.8"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    />
                    <path
                      d="m16 16 4.2 4.2"
                      fill="none"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeWidth="1.8"
                    />
                  </svg>
                  <input
                    id="item-search"
                    type="text"
                    aria-label="찾는 물건 이름"
                    value={searchTerm}
                    onChange={(event) =>
                      setSearchFilters((filters) => ({
                        ...filters,
                        searchTerm: event.target.value,
                      }))
                    }
                    placeholder="찾는 물건 이름을 입력하세요."
                  />
                </label>
                <button
                  className="search-reset"
                  type="button"
                  onClick={resetSearch}
                >
                  초기화
                </button>
              </div>

              <div className="search-filter-row">
                <div className="category-filters" role="group" aria-label="카테고리">
                  {itemCategories.map((category) => (
                    <button
                      className={`category-filter${selectedCategory === category ? ' is-selected' : ''}`}
                      type="button"
                      key={category}
                      aria-pressed={selectedCategory === category}
                      onClick={() =>
                        setSearchFilters((filters) => ({
                          ...filters,
                          selectedCategory: category,
                        }))
                      }
                    >
                      {category}
                    </button>
                  ))}
                </div>

                <label className="distance-filter" htmlFor="distance-select">
                  <span>거리</span>
                  <select
                    id="distance-select"
                    value={maxDistance}
                    onChange={(event) =>
                      setSearchFilters((filters) => ({
                        ...filters,
                        maxDistance: Number(event.target.value),
                      }))
                    }
                  >
                    {distanceOptions.map((distance) => (
                      <option key={distance} value={distance}>
                        {distance}km
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            </div>

            <div className="neighborhood-results" aria-live="polite">
              <div className="neighborhood-results-heading">
                <h3>우리 동네 물품</h3>
                {neighborhoodItems.length > 0 && (
                  <span>{filteredNeighborhoodItems.length}개</span>
                )}
              </div>
              {neighborhoodItems.length === 0 ? (
                <p className="empty-items-message" role="status">
                  등록된 물품이 없습니다.
                </p>
              ) : filteredNeighborhoodItems.length === 0 ? (
                <p className="empty-items-message" role="status">
                  검색 조건에 맞는 동네 물품이 없습니다.
                </p>
              ) : (
                <div className="neighborhood-item-grid">
                  {filteredNeighborhoodItems.map((item) => (
                    <article className="neighborhood-item" key={item.id}>
                      <div
                        className={`product-art product-art--${item.visual} neighborhood-item-art`}
                      >
                        <svg
                          viewBox="0 0 320 210"
                          role="img"
                          aria-label={`${item.name} 이미지`}
                        >
                          {item.visual === 'drill' && (
                            <g>
                              <path
                                d="M75 91a15 15 0 0 1 15-15h104a15 15 0 0 1 15 15v39a15 15 0 0 1-15 15h-54l-14 40h-39l8-40h-5a15 15 0 0 1-15-15V91Z"
                                fill="#A879E5"
                              />
                              <path d="M209 99h48v22h-48z" fill="#6B4A91" />
                              <path d="M257 106h37v8h-37z" fill="#A7A2AE" />
                              <path d="M107 96h43v27h-43z" fill="#F6D778" />
                              <path d="M122 143v27" stroke="#6B4A91" strokeWidth="8" />
                            </g>
                          )}
                          {item.visual === 'tent' && (
                            <g>
                              <path
                                d="m51 164 106-111 112 111H51Z"
                                fill="#E8A76F"
                              />
                              <path d="m157 53 1 111h111L157 53Z" fill="#D77C54" />
                              <path
                                d="m51 164 106-111 112 111"
                                stroke="#8E553C"
                                strokeLinejoin="round"
                                strokeWidth="7"
                              />
                              <path d="m129 164 28-68 31 68h-59Z" fill="#FFF2D8" />
                              <circle cx="245" cy="48" r="16" fill="#F5D87A" />
                            </g>
                          )}
                          {item.visual === 'speaker' && (
                            <g>
                              <rect
                                x="112"
                                y="34"
                                width="96"
                                height="146"
                                rx="22"
                                fill="#4B5064"
                              />
                              <rect
                                x="121"
                                y="43"
                                width="78"
                                height="128"
                                rx="16"
                                fill="#697087"
                              />
                              <circle cx="160" cy="91" r="25" fill="#B8C0D9" />
                              <circle cx="160" cy="91" r="13" fill="#555C73" />
                              <circle cx="160" cy="139" r="19" fill="#B8C0D9" />
                              <circle cx="160" cy="139" r="9" fill="#555C73" />
                            </g>
                          )}
                          {item.visual === 'coffee' && (
                            <g>
                              <path
                                d="M95 81h117v68a38 38 0 0 1-38 38h-41a38 38 0 0 1-38-38V81Z"
                                fill="#E3B875"
                              />
                              <path
                                d="M212 99h17a24 24 0 0 1 0 48h-17"
                                stroke="#B48751"
                                strokeWidth="10"
                              />
                              <path
                                d="M123 67c-7-10 7-13 0-23M153 67c-7-10 7-13 0-23M183 67c-7-10 7-13 0-23"
                                stroke="#AA8CA5"
                                strokeLinecap="round"
                                strokeWidth="5"
                              />
                            </g>
                          )}
                        </svg>
                      </div>
                      <div className="neighborhood-item-content">
                        <div className="neighborhood-item-meta">
                          <span className="product-category">{item.category}</span>
                          <span
                            className={`product-status ${item.status === '대여 가능' ? 'is-available' : 'is-rented'}`}
                          >
                            {item.status}
                          </span>
                        </div>
                        <h3>{item.name}</h3>
                        <p className="neighborhood-item-description">
                          {item.description}
                        </p>
                        <p className="neighborhood-item-price">
                          <strong>{item.dailyRate.toLocaleString('ko-KR')}원</strong>
                          <span>/ 일 · {item.distanceKm}km 거리</span>
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
    </>
  )
}

export default App
