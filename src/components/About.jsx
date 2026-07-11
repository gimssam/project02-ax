import useReveal from '../hooks/useReveal.js';

export default function About() {
  const [ref, inView] = useReveal();

  return (
    <section ref={ref} className={`about reveal${inView ? ' in-view' : ''}`} id="about">
      <div className="section-inner">
        <div className="about-text">
          <p className="section-label">About</p>
          <h2 className="section-title">봄날의 꽃 이야기</h2>
          <p>봄날의 꽃은 계절마다 가장 좋은 꽃을 골라 매일 새롭게 다발을 엮는 작은 동네 꽃집입니다. 화려하지 않아도 오래 곁에 두고 싶은 꽃, 그리고 편안하게 머물다 갈 수 있는 공간을 만들고자 합니다.</p>
          <p>특별한 날의 선물부터 나를 위한 작은 사치까지, 어떤 순간이든 어울리는 꽃을 함께 골라드려요. 수요일을 제외한 매일 오전 10시부터 오후 8시까지, 봄날의 꽃에서 당신의 계절을 만나보세요.</p>
        </div>
        <div className="about-image">
          <img src="/images/about-hero.svg" alt="세이지그린과 블러시 톤으로 그린 꽃다발 일러스트" />
        </div>
      </div>
    </section>
  );
}
