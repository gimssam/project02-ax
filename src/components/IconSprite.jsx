// 상품 아이콘 스프라이트 (화면에는 보이지 않음, <use>로 참조)
export default function IconSprite() {
  return (
    <svg className="icon-sprite" aria-hidden="true">
      <defs>
        {/* 시그니처 부케: 3송이 꽃 + 리본 */}
        <symbol id="icon-bouquet" viewBox="0 0 48 48">
          <path d="M24 40 L14 16" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" />
          <path d="M24 40 L24 12" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" />
          <path d="M24 40 L34 16" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" />
          <circle cx="14" cy="14" r="5" fill="currentColor" />
          <circle cx="24" cy="10" r="5.5" fill="currentColor" />
          <circle cx="34" cy="14" r="5" fill="currentColor" />
          <path d="M20 34 L24 38 L20 42 Z" fill="currentColor" />
          <path d="M28 34 L24 38 L28 42 Z" fill="currentColor" />
          <circle cx="24" cy="38" r="2" fill="currentColor" />
        </symbol>

        {/* 화이트 로즈: 겹겹이 말린 장미 꽃잎 + 줄기/잎 */}
        <symbol id="icon-rose" viewBox="0 0 48 48">
          <path d="M24 6 C31 7 34 12 31 17 C29 20.5 25 22.5 20 20" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M24 10.5 C28.5 11 30 14 28 17 C26.5 19.3 23 20.3 20.5 18.5" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="24.5" cy="15.5" r="2.6" fill="currentColor" />
          <path d="M24 27 L24 42" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M24 33 Q31 31 30 37 Q23 38 24 33" fill="currentColor" />
        </symbol>

        {/* 미니 웨딩부케: 둥글게 뭉친 꽃 + 큰 리본 */}
        <symbol id="icon-miniwedding" viewBox="0 0 48 48">
          <circle cx="24" cy="16" r="6" fill="currentColor" />
          <circle cx="15" cy="19" r="5.5" fill="currentColor" />
          <circle cx="33" cy="19" r="5.5" fill="currentColor" />
          <circle cx="19" cy="10" r="5" fill="currentColor" />
          <circle cx="29" cy="10" r="5" fill="currentColor" />
          <path d="M24 25 L24 34" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" />
          <path d="M17 34 L24 38 L17 44 Z" fill="currentColor" />
          <path d="M31 34 L24 38 L31 44 Z" fill="currentColor" />
          <circle cx="24" cy="38" r="2.4" fill="currentColor" />
        </symbol>

        {/* 유칼립투스 화분: 화분 + 잎 페어 */}
        <symbol id="icon-eucalyptus" viewBox="0 0 48 48">
          <path d="M14 30 H34 L31.5 42 H16.5 Z" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M24 30 L24 7" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" />
          <ellipse cx="18" cy="13" rx="5" ry="2.6" transform="rotate(-32 18 13)" fill="currentColor" />
          <ellipse cx="30" cy="17" rx="5" ry="2.6" transform="rotate(32 30 17)" fill="currentColor" />
          <ellipse cx="17" cy="22" rx="5" ry="2.6" transform="rotate(-32 17 22)" fill="currentColor" />
          <ellipse cx="31" cy="26" rx="5" ry="2.6" transform="rotate(32 31 26)" fill="currentColor" />
        </symbol>

        {/* 몬스테라: 화분 + 큰 잎(노치 있는 실루엣) */}
        <symbol id="icon-monstera" viewBox="0 0 48 48">
          <path d="M15 33 H33 L30.5 43 H17.5 Z" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M24 33 L24 22" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" />
          <path
            d="M24 5 C31 6 35 11 34 17 L29.5 16.5 L33 20.5 C31.5 25 27.5 27.5 24 28 C20.5 27.5 16.5 25 15 20.5 L18.5 16.5 L14 17 C13 11 17 6 24 5 Z"
            fill="currentColor"
          />
        </symbol>

        {/* 다육식물 세트: 작은 화분 + 로제트형 잎 */}
        <symbol id="icon-succulent" viewBox="0 0 48 48">
          <path d="M15 32 H33 L31 42 H17 Z" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
          <g fill="currentColor">
            <ellipse cx="24" cy="17" rx="4" ry="9" />
            <ellipse cx="24" cy="17" rx="4" ry="9" transform="rotate(45 24 26)" />
            <ellipse cx="24" cy="17" rx="4" ry="9" transform="rotate(90 24 26)" />
            <ellipse cx="24" cy="17" rx="4" ry="9" transform="rotate(135 24 26)" />
            <ellipse cx="24" cy="17" rx="4" ry="9" transform="rotate(180 24 26)" />
            <ellipse cx="24" cy="17" rx="4" ry="9" transform="rotate(225 24 26)" />
            <ellipse cx="24" cy="17" rx="4" ry="9" transform="rotate(270 24 26)" />
            <ellipse cx="24" cy="17" rx="4" ry="9" transform="rotate(315 24 26)" />
            <circle cx="24" cy="26" r="4" />
          </g>
        </symbol>
      </defs>
    </svg>
  );
}
