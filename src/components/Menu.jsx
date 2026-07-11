import { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';

// Swiper 기본 구조 CSS (레이아웃/슬라이드 트랜지션에 필요)
import 'swiper/css';
import 'swiper/css/pagination';
// 내비게이션 화살표는 Swiper 기본 아이콘을 쓰지 않고 아래에서 커스텀 버튼으로 직접 구현하므로
// 'swiper/css/navigation'은 불필요합니다 (Swiper 기본 화살표 스타일이 우리 버튼과 충돌하지 않도록 의도적으로 생략).

import useReveal from '../hooks/useReveal.js';

// 카드 색상을 세이지 → 블러시 → 크림 순으로 부드럽게 순환
const CARD_COLOR_CLASSES = ['menu-card-sage', 'menu-card-blush', 'menu-card-cream'];

const bouquetItems = [
  { icon: 'icon-bouquet', name: '시그니처 부케 "봄날"', price: '48,000원', desc: '계절 꽃으로 매일 새롭게 구성하는 시그니처 부케', best: true },
  { icon: 'icon-rose', name: '화이트 로즈 부케', price: '55,000원', desc: '순백의 장미로 꾸민 클래식한 웨딩·프러포즈용 부케' },
  { icon: 'icon-miniwedding', name: '미니 웨딩부케', price: '32,000원', desc: '세이지 톤으로 맞춘 작고 단아한 부케' },
];

const plantItems = [
  { icon: 'icon-eucalyptus', name: '유칼립투스 화분', price: '28,000원', desc: '싱그러운 향과 부드러운 잎이 매력적인 인테리어 식물', best: true },
  { icon: 'icon-monstera', name: '몬스테라 디럭스', price: '65,000원', desc: '존재감 있는 잎으로 공간을 채우는 대형 관엽식물' },
  { icon: 'icon-succulent', name: '다육식물 세트 (3종)', price: '24,000원', desc: '물 주기 부담 없는 작고 소중한 다육이 세 가지' },
];

function MenuCard({ item, colorClass }) {
  return (
    <div className={`menu-card ${colorClass}`}>
      {item.best && <span className="menu-badge">BEST</span>}
      <div className="menu-card-inner">
        <div className="menu-info">
          <h3 className="menu-name">{item.name}</h3>
          <p className="menu-price">{item.price}</p>
          <p className="menu-desc">{item.desc}</p>
        </div>
        <span className="menu-icon">
          <svg aria-hidden="true"><use href={`#${item.icon}`} /></svg>
        </span>
      </div>
    </div>
  );
}

// 좌/우 화살표: 메뉴 섹션 톤에 맞춘 원형 아웃라인 버튼 + 심플 셰브런 아이콘
function ArrowIcon({ direction }) {
  const d = direction === 'prev' ? 'M15 6 L9 12 L15 18' : 'M9 6 L15 12 L9 18';
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d={d} stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function MenuSwiper({ items, panel }) {
  // 꽃다발/화분 탭이 동시에 마운트되는 일이 없도록 이미 위에서 조건부 렌더링하지만,
  // 셀렉터 충돌을 원천 차단하기 위해 panel 접미사로 화살표/페이지네이션 클래스를 분리합니다.
  const prevClass = `menu-swiper-prev-${panel}`;
  const nextClass = `menu-swiper-next-${panel}`;
  const paginationClass = `menu-swiper-pagination-${panel}`;

  return (
    <div className="menu-swiper-wrap">
      <button type="button" className={`menu-swiper-btn menu-swiper-prev ${prevClass}`} aria-label="이전 상품">
        <ArrowIcon direction="prev" />
      </button>

      <Swiper
        className="menu-swiper"
        modules={[Autoplay, Pagination, Navigation]}
        rewind
        spaceBetween={24}
        slidesPerView={3}
        breakpoints={{
          0: { slidesPerView: 1.15, spaceBetween: 16 },
          640: { slidesPerView: 2, spaceBetween: 20 },
          1024: { slidesPerView: 3, spaceBetween: 24 },
        }}
        autoplay={{ delay: 4000, disableOnInteraction: false, pauseOnMouseEnter: true }}
        navigation={{ prevEl: `.${prevClass}`, nextEl: `.${nextClass}` }}
        pagination={{ el: `.${paginationClass}`, clickable: true }}
      >
        {items.map((item, index) => (
          <SwiperSlide key={item.name}>
            <MenuCard item={item} colorClass={CARD_COLOR_CLASSES[index % CARD_COLOR_CLASSES.length]} />
          </SwiperSlide>
        ))}
      </Swiper>

      <button type="button" className={`menu-swiper-btn menu-swiper-next ${nextClass}`} aria-label="다음 상품">
        <ArrowIcon direction="next" />
      </button>

      <div className={`menu-swiper-pagination ${paginationClass}`}></div>
    </div>
  );
}

export default function Menu() {
  const [ref, inView] = useReveal();
  const [activeTab, setActiveTab] = useState('bouquet');

  return (
    <section ref={ref} className={`menu reveal${inView ? ' in-view' : ''}`} id="menu">
      <div className="section-inner">
        <p className="section-label">Products</p>
        <h2 className="section-title">꽃과 식물</h2>

        {/* 상품 탭 버튼 */}
        <div className="menu-tabs">
          <button
            className={`menu-tab${activeTab === 'bouquet' ? ' active' : ''}`}
            data-tab="bouquet"
            onClick={() => setActiveTab('bouquet')}
          >
            꽃다발
          </button>
          <button
            className={`menu-tab${activeTab === 'plant' ? ' active' : ''}`}
            data-tab="plant"
            onClick={() => setActiveTab('plant')}
          >
            화분·식물
          </button>
        </div>

        {/* 탭마다 독립된 Swiper 인스턴스를 마운트/언마운트 — 비활성 탭에서 autoplay가 계속 도는 것을 방지 */}
        {activeTab === 'bouquet' && <MenuSwiper items={bouquetItems} panel="bouquet" />}
        {activeTab === 'plant' && <MenuSwiper items={plantItems} panel="plant" />}
      </div>
    </section>
  );
}
