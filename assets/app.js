// =========================================================================
// 그린마일커피 풀스택 프론트엔드 애플리케이션 (REST API + SQLite DB 연동)
// =========================================================================

// 1. 첨부된 그린마일커피 곽지 실제 사진 16종 갤러리 데이터
const GALLERY_PHOTOS = [
  {
    src: './assets/images/외관.jpeg',
    category: 'space',
    badge: '공간 · 외관',
    title: '그린마일커피 곽지 외관',
    desc: '제주시 애월읍 천덕로 88, 화이트 톤과 다크그린 지붕이 어우러진 곽지점 외관'
  },
  {
    src: './assets/images/야외공간.jpeg',
    category: 'space',
    badge: '공간 · 외관',
    title: '제주 돌담과 야외 정원',
    desc: '제주의 자연과 바람을 온전히 느끼며 커피를 즐길 수 있는 야외 테라스 공간'
  },
  {
    src: './assets/images/간판사진.jpeg',
    category: 'space',
    badge: '공간 · 외관',
    title: '그린마일 곽지 시그니처 일러스트',
    desc: 'greenmile coffee Gwakji의 감성을 담은 미니멀 라인 드로잉 아트워크'
  },
  {
    src: './assets/images/이미지.jpeg',
    category: 'space',
    badge: '공간 · 외관',
    title: '제주 현무암 포토 스팟',
    desc: '제주 현무암 돌로 정성스럽게 새긴 “제주 그린마일커피 ♥” 감성 스팟'
  },
  {
    src: './assets/images/내부사진0.jpeg',
    category: 'space',
    badge: '공간 · 외관',
    title: '따뜻한 우드 톤 내부 전경',
    desc: '높은 천고와 부드러운 자연광이 스며드는 곽지점 메인 홀 공간'
  },
  {
    src: './assets/images/내부사진1.jpeg',
    category: 'space',
    badge: '공간 · 외관',
    title: '창가 좌석과 여유로운 동선',
    desc: '혼자서도, 함께여도 편안하게 머물 수 있는 미니멀한 좌석 배치'
  },
  {
    src: './assets/images/내부사진2.jpeg',
    category: 'space',
    badge: '공간 · 외관',
    title: '감각적인 인테리어 디테일',
    desc: '우드와 패브릭, 식물 오브제가 조화롭게 어우러진 아늑한 코너'
  },
  {
    src: './assets/images/내부사진3.jpeg',
    category: 'space',
    badge: '공간 · 외관',
    title: '로스터리 바 & 전시 공간',
    desc: '그린마일커피의 시그니처 원두와 브루잉 기구가 정갈하게 놓인 공간'
  },
  {
    src: './assets/images/내부사진4.jpeg',
    category: 'space',
    badge: '공간 · 외관',
    title: '햇살이 머무는 라운지',
    desc: '오후의 따뜻한 햇살과 함께 깊은 휴식을 즐길 수 있는 실내 좌석'
  },
  {
    src: './assets/images/내부사진5.jpeg',
    category: 'space',
    badge: '공간 · 외관',
    title: '곡선 우드 테이블 & 창문 뷰',
    desc: '곡선미가 돋보이는 우드 테이블과 푸른 제주 하늘이 보이는 창가 좌석'
  },
  {
    src: './assets/images/사이폰커피.jpeg',
    category: 'menu',
    badge: '메뉴 · 브루잉',
    title: '시그니처 사이폰 커피',
    desc: '증기압으로 섬세하게 추출하여 맑고 깊은 아로마를 끌어올리는 사이폰 브루잉'
  },
  {
    src: './assets/images/커피드립모습.jpeg',
    category: 'menu',
    badge: '메뉴 · 브루잉',
    title: '정교한 핸드드립 추출',
    desc: '기센 로스터로 볶아낸 스페셜티 원두의 향미를 정성껏 담아내는 브루잉 순간'
  },
  {
    src: './assets/images/바리스타.jpeg',
    category: 'menu',
    badge: '메뉴 · 브루잉',
    title: '전문 바리스타의 한 잔',
    desc: '2009년부터 이어온 로스팅 철학과 바리스타의 집중력이 담긴 추출 과정'
  },
  {
    src: './assets/images/아메리카노.jpeg',
    category: 'menu',
    badge: '메뉴 · 브루잉',
    title: '시그니처 아메리카노',
    desc: '올드스쿨·모노그램·송버드 블렌드의 깊은 풍미를 직관적으로 즐기는 대표 커피'
  },
  {
    src: './assets/images/유자비앙코.jpeg',
    category: 'menu',
    badge: '메뉴 · 브루잉',
    title: '유자비앙코 (시그니처 음료)',
    desc: '상큼한 유자의 향과 부드러운 크림·에스프레소가 조화를 이루는 스페셜 메뉴'
  },
  {
    src: './assets/images/수제티라미슈.png',
    category: 'menu',
    badge: '메뉴 · 브루잉',
    title: '수제 티라미수',
    desc: '진한 에스프레소와 부드러운 마스카포네 크림으로 매장에서 직접 만드는 시그니처 디저트'
  }
];

// 오프라인/초기 로드용 기본 사이트 설정 폴백
const FALLBACK_SITE_CONFIG = {
  theme: { primary: '#1E3A2F', secondary: '#3B281E' },
  logoUrl: './assets/images/간판사진.jpeg',
  brand: {
    name: '그린마일커피 (GREEN MILE COFFEE)',
    mainPhone: '010-8897-5509',
    subPhone: '02-744-2404',
    address: '본사(HQ) 및 로스팅 거점: 서울특별시 중랑구 신내역로 111 SK V1 센터 B동 1224호',
    copyright: '© 2026 GREEN MILE COFFEE (그린마일커피). All rights reserved.'
  },
  slides: [
    {
      badge: 'SLIDE 01 · SIPHON BREWING',
      title: '한 잔의 사이폰, 깊은 향의 시작',
      subtitle: '2009년부터 이어온 로스팅과 섬세한 추출로 완성하는 스페셜티 커피',
      image: './assets/images/사이폰커피.jpeg'
    },
    {
      badge: 'SLIDE 02 · HAND DRIP & ROASTING',
      title: '기센 로스터로 빚는 세 가지 결',
      subtitle: '올드스쿨·모노그램·송버드, 취향에 맞춰 고르는 시그니처 블렌드',
      image: './assets/images/커피드립모습.jpeg'
    },
    {
      badge: 'SLIDE 03 · JEJU SIGNATURE DESSERT',
      title: '제주 곽지의 여유를 담은 수제 티라미수',
      subtitle: '유자비앙코·애월호지라떼와 함께 머무는 달콤하고 깊은 휴식 시간',
      image: './assets/images/수제티라미슈.png'
    },
    {
      badge: 'SLIDE 04 · JEJU GWAKJI SPACE',
      title: '제주 곽지, 천덕로 88의 감각적인 공간',
      subtitle: '제주의 푸른 하늘 아래 화이트 톤과 다크그린 지붕이 어우러진 곽지점',
      image: './assets/images/외관.jpeg'
    },
    {
      badge: 'SLIDE 05 · OUTDOOR GARDEN',
      title: '제주의 바람과 돌담이 머무는 야외 정원',
      subtitle: '직영 매장 방문부터 B2B 커스텀 블렌딩까지 한결같은 커피 파트너',
      image: './assets/images/야외공간.jpeg'
    }
  ],
  cards: [
    {
      id: 'beans',
      badge: 'SIGNATURE BLENDS · 200G',
      title: '시그니처 원두 블렌드 3종',
      summary: '올드스쿨(12,000원) · 모노그램(13,000원) · 송버드(14,000원)',
      description: '신내역 본사 로스터리에서 기센 W15a·W1a 로스터로 정밀하게 로스팅한 3가지 대표 블렌드입니다.',
      image: './assets/images/아메리카노.jpeg',
      items: [
        '올드스쿨 (Old School) 200g / 12,000원 — 다크 로스팅, 초콜릿·고소한 향미',
        '모노그램 (Mono Gram) 200g / 13,000원 — 미디엄다크 로스팅, 밸런스·견과류 향미',
        '송버드 (Song Bird) 200g / 14,000원 — 미디엄 로스팅, 달콤·화사한 향미'
      ]
    },
    {
      id: 'cafe-menu',
      badge: 'DIRECT CAFE MENU',
      title: '시그니처 브루잉 & 카페 음료',
      summary: '사이폰 커피 · 유자비앙코 · 애월호지라떼 · 수제 티라미수',
      description: '서울 북촌점과 제주 애월점·곽지점에서 만날 수 있는 대표 음료와 수제 디저트 라인업입니다.',
      image: './assets/images/유자비앙코.jpeg',
      items: [
        '아메리카노 / 5,000원 ~ 5,500원 (지점별 상이, 북촌점 등 기준)',
        '카페라떼 · 애플베리 티&소다 / 각 6,000원',
        '사이폰 커피 · 유자비앙코 · 애월호지라떼 · 수제 티라미수 / [지점별 현장 확인]'
      ]
    },
    {
      id: 'b2b-supply',
      badge: 'B2B ROASTING & CUSTOM',
      title: '카페 원두 납품 & 커스텀 블렌딩',
      summary: '매장 콘셉트 맞춤 블렌딩 · 샘플 테스트 · 정기 배송 시스템',
      description: '2009년부터 축적한 로스팅 데이터와 직영 매장 운영 노하우를 바탕으로 파트너 카페를 지원합니다.',
      image: './assets/images/바리스타.jpeg',
      items: [
        '신내역 본사(HQ) 기센 W15a·W1a 로스터 기반 균일한 배치 관리',
        '에스프레소 머신 및 브루잉 환경별 맞춤 블렌딩 프로파일 개발',
        'B2B 샘플 신청 및 단가 상담: 010-8897-5509 / greenmilecoffee@naver.com'
      ]
    }
  ]
};

// 애플리케이션 상태
let siteConfig = JSON.parse(JSON.stringify(FALLBACK_SITE_CONFIG));
let currentUser = null;
let currentSlideIdx = 0;
let slideInterval = null;
let selectedTaste = 'dark';
let selectedPurpose = 'cafe';
let memberPage = 1;
let inquiryPage = 1;
let currentGalleryFilter = 'all';
let currentLightboxList = GALLERY_PHOTOS;
let currentLightboxIdx = 0;
let siteSaveTimer = null;
const ITEMS_PER_PAGE = 5;

// =========================================================================
// 2. 공통 API 요청 헬퍼 및 유틸리티
// =========================================================================
async function apiRequest(url, options = {}) {
  const res = await fetch(url, {
    credentials: 'same-origin',
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    },
    ...options
  });
  const data = await res.json().catch(() => ({ ok: false, message: '서버 응답을 해석할 수 없습니다.' }));
  if (!res.ok) {
    throw new Error(data.message || `요청 실패 (${res.status})`);
  }
  return data;
}

function showToast(msg) {
  const box = document.getElementById('toastBox');
  if (!box) return;
  box.textContent = msg;
  box.classList.remove('hidden');
  clearTimeout(box._timer);
  box._timer = setTimeout(() => {
    box.classList.add('hidden');
  }, 3200);
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatKoreanPhone(raw) {
  const digits = (raw || '').replace(/\D/g, '').slice(0, 11);
  if (digits.startsWith('02')) {
    if (digits.length <= 2) return digits;
    if (digits.length <= 5) return `${digits.slice(0, 2)}-${digits.slice(2)}`;
    if (digits.length <= 9) return `${digits.slice(0, 2)}-${digits.slice(2, 5)}-${digits.slice(5)}`;
    return `${digits.slice(0, 2)}-${digits.slice(2, 6)}-${digits.slice(6, 10)}`;
  }
  if (digits.length <= 3) return digits;
  if (digits.length <= 7) return `${digits.slice(0, 3)}-${digits.slice(3)}`;
  return `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7, 11)}`;
}

function scheduleSaveSiteConfig(immediate = false) {
  if (!currentUser || currentUser.role !== 'admin') return;
  clearTimeout(siteSaveTimer);
  const runSave = async () => {
    try {
      await apiRequest('/api/admin/site', {
        method: 'PUT',
        body: JSON.stringify(siteConfig)
      });
    } catch (err) {
      showToast(`설정 저장 실패: ${err.message}`);
    }
  };
  if (immediate) {
    runSave();
  } else {
    siteSaveTimer = setTimeout(runSave, 350);
  }
}

// =========================================================================
// 3. 테마, 브랜드, 히어로, 라인업, 갤러리 렌더링
// =========================================================================
function applyThemeColors() {
  document.documentElement.style.setProperty('--primary-color', siteConfig.theme.primary);
  document.documentElement.style.setProperty('--secondary-color', siteConfig.theme.secondary);
}

function applyBrandAndFooter() {
  const headerLogo = document.getElementById('headerLogoImg');
  const footerLogo = document.getElementById('footerLogoImg');
  if (headerLogo) headerLogo.src = siteConfig.logoUrl;
  if (footerLogo) footerLogo.src = siteConfig.logoUrl;

  const footerBiz = document.getElementById('footerBizName');
  const footerAddr = document.getElementById('footerAddressText');
  const footerMainTel = document.getElementById('footerMainTelLink');
  const footerSubTel = document.getElementById('footerSubTelLink');
  const footerCopy = document.getElementById('footerCopyrightText');
  const headerCall = document.getElementById('headerCallBtn');

  if (footerBiz) footerBiz.textContent = siteConfig.brand.name;
  if (footerAddr) footerAddr.textContent = siteConfig.brand.address;
  if (footerMainTel) {
    footerMainTel.textContent = `대표전화: ${siteConfig.brand.mainPhone}`;
    footerMainTel.href = `tel:${siteConfig.brand.mainPhone}`;
  }
  if (headerCall) {
    headerCall.href = `tel:${siteConfig.brand.mainPhone}`;
  }
  if (footerSubTel) {
    footerSubTel.textContent = `북촌점: ${siteConfig.brand.subPhone}`;
    footerSubTel.href = `tel:${siteConfig.brand.subPhone}`;
  }
  if (footerCopy) footerCopy.textContent = siteConfig.brand.copyright;
}

function renderHeroSlides() {
  const container = document.getElementById('heroSlidesContainer');
  const dotsContainer = document.getElementById('heroDotsContainer');
  const counterText = document.getElementById('heroCounterText');
  if (!container || !dotsContainer) return;

  container.innerHTML = siteConfig.slides
    .map(
      (s, idx) => `
      <div class="hero-slide-item ${idx === currentSlideIdx ? 'active' : ''}" data-slide-idx="${idx}">
        <img
          src="${escapeHtml(s.image)}"
          alt="${escapeHtml(s.title)}"
          class="hero-slide-img"
          onerror="this.src='./assets/images/외관.jpeg'"
        />
        <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
        <div class="absolute inset-x-0 bottom-0 p-5 sm:p-8 lg:p-12 pb-14 sm:pb-12 w-full text-[#F7F4EE]">
          <span class="inline-block px-3 py-1 rounded-full text-[11px] sm:text-xs font-bold bg-[#1E3A2F]/90 border border-white/20 text-[#D9B98E] mb-2.5">
            ${escapeHtml(s.badge || 'GREEN MILE COFFEE')}
          </span>
          <h1 class="hero-title font-extrabold drop-shadow-sm">
            ${escapeHtml(s.title)}
          </h1>
          <p class="hero-subtitle text-white/90 mt-2 max-w-4xl drop-shadow-sm">
            ${escapeHtml(s.subtitle)}
          </p>
        </div>
      </div>
    `
    )
    .join('');

  dotsContainer.innerHTML = siteConfig.slides
    .map(
      (_, idx) => `
      <button
        type="button"
        aria-label="슬라이드 ${idx + 1} 이동"
        data-dot-idx="${idx}"
        class="hero-dot-btn h-2.5 rounded-full transition-all ${
          idx === currentSlideIdx ? 'w-6 bg-[#D9B98E]' : 'w-2.5 bg-white/45 hover:bg-white/75'
        }"
      ></button>
    `
    )
    .join('');

  if (counterText) {
    counterText.textContent = `${currentSlideIdx + 1} / ${siteConfig.slides.length}`;
  }

  dotsContainer.querySelectorAll('.hero-dot-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentSlideIdx = Number(btn.getAttribute('data-dot-idx'));
      renderHeroSlides();
      restartHeroAutoPlay();
    });
  });
}

function nextHeroSlide() {
  currentSlideIdx = (currentSlideIdx + 1) % siteConfig.slides.length;
  renderHeroSlides();
}

function prevHeroSlide() {
  currentSlideIdx = (currentSlideIdx - 1 + siteConfig.slides.length) % siteConfig.slides.length;
  renderHeroSlides();
}

function restartHeroAutoPlay() {
  clearInterval(slideInterval);
  slideInterval = setInterval(nextHeroSlide, 4600);
}

function renderLineupCards() {
  const grid = document.getElementById('lineupCardsGrid');
  if (!grid) return;

  grid.innerHTML = siteConfig.cards
    .map(
      (card, idx) => `
      <article class="bg-white rounded-3xl overflow-hidden border border-[#1E3A2F]/12 shadow-sm hover:shadow-md transition flex flex-col justify-between">
        <div>
          <div class="aspect-[16/10] bg-[#16241d] overflow-hidden">
            <img
              src="${escapeHtml(card.image)}"
              alt="${escapeHtml(card.title)}"
              class="w-full h-full object-cover hover:scale-105 transition duration-500"
              onerror="this.src='./assets/images/외관.jpeg'"
            />
          </div>
          <div class="p-6">
            <span class="inline-block px-3 py-1 rounded-full text-[11px] font-bold bg-[#1E3A2F]/10 text-[#1E3A2F]">
              ${escapeHtml(card.badge)}
            </span>
            <h3 class="text-lg sm:text-xl font-extrabold text-[#1C1B19] mt-2.5">
              ${escapeHtml(card.title)}
            </h3>
            <p class="text-xs sm:text-sm font-semibold text-[#3B281E] mt-1">
              ${escapeHtml(card.summary)}
            </p>
            <p class="text-xs sm:text-sm text-[#1C1B19]/75 mt-2.5 line-clamp-2">
              ${escapeHtml(card.description)}
            </p>
          </div>
        </div>
        <div class="px-6 pb-6">
          <button
            type="button"
            data-card-idx="${idx}"
            class="open-card-detail-btn w-full py-3 px-4 rounded-2xl text-sm font-bold border border-[#1E3A2F]/25 text-[#1E3A2F] hover:bg-[#1E3A2F] hover:text-[#F7F4EE] transition tap-target"
          >
            품목 및 상세 안내 보기
          </button>
        </div>
      </article>
    `
    )
    .join('');

  grid.querySelectorAll('.open-card-detail-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-card-idx'));
      openLineupModal(siteConfig.cards[idx]);
    });
  });
}

function openLineupModal(card) {
  if (!card) return;
  const modal = document.getElementById('lineupDetailModal');
  document.getElementById('modalCardImg').src = card.image;
  document.getElementById('modalCardBadge').textContent = card.badge;
  document.getElementById('modalCardTitle').textContent = card.title;
  document.getElementById('modalCardDesc').textContent = card.description;
  document.getElementById('modalCardItems').innerHTML = card.items
    .map((item) => `<div class="flex items-start gap-2"><span class="text-[#1E3A2F] font-bold">•</span><span>${escapeHtml(item)}</span></div>`)
    .join('');
  const inqBtn = document.getElementById('modalCardInquiryBtn');
  if (inqBtn) {
    inqBtn.onclick = () => {
      const pref = document.getElementById('inqPreferred');
      if (pref) pref.value = card.title;
      modal.classList.add('hidden');
    };
  }
  modal.classList.remove('hidden');
}

function renderPhotoGallery() {
  const grid = document.getElementById('photoGalleryGrid');
  if (!grid) return;

  const filtered =
    currentGalleryFilter === 'all'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((p) => p.category === currentGalleryFilter);
  currentLightboxList = filtered;

  grid.innerHTML = filtered
    .map(
      (photo, idx) => `
      <button
        type="button"
        data-gallery-idx="${idx}"
        class="gallery-card group relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#16241d] border border-[#1E3A2F]/12 text-left focus:outline-none focus:ring-2 focus:ring-[#1E3A2F]"
      >
        <img
          src="${escapeHtml(photo.src)}"
          alt="${escapeHtml(photo.title)}"
          loading="lazy"
          class="w-full h-full object-cover"
        />
        <div class="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-90 group-hover:opacity-100 transition"></div>
        <div class="absolute inset-x-0 bottom-0 p-3 text-white">
          <span class="inline-block px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#1E3A2F]/85 text-[#D9B98E] mb-1">
            ${escapeHtml(photo.badge)}
          </span>
          <div class="text-xs sm:text-sm font-bold leading-snug truncate">
            ${escapeHtml(photo.title)}
          </div>
        </div>
      </button>
    `
    )
    .join('');

  grid.querySelectorAll('.gallery-card').forEach((cardBtn) => {
    cardBtn.addEventListener('click', () => {
      const idx = Number(cardBtn.getAttribute('data-gallery-idx'));
      openGalleryLightbox(idx);
    });
  });
}

function openGalleryLightbox(idx) {
  if (!currentLightboxList.length) return;
  currentLightboxIdx = (idx + currentLightboxList.length) % currentLightboxList.length;
  const item = currentLightboxList[currentLightboxIdx];
  document.getElementById('lightboxImage').src = item.src;
  document.getElementById('lightboxImage').alt = item.title;
  document.getElementById('lightboxBadge').textContent = `${item.badge} · ${currentLightboxIdx + 1} / ${currentLightboxList.length}`;
  document.getElementById('lightboxTitle').textContent = item.title;
  document.getElementById('lightboxDesc').textContent = item.desc;
  document.getElementById('galleryLightboxModal').classList.remove('hidden');
}

// =========================================================================
// 4. 1분 취향 매칭 진단
// =========================================================================
const DIAG_MATRIX = {
  'dark-cafe': {
    badge: '다크 로스팅 · 직영 매장 방문',
    title: '올드스쿨 (Old School) & 북촌점 아메리카노',
    desc: '초콜릿처럼 묵직하고 고소한 향미가 돋보이는 다크 로스팅 블렌드입니다. 블루리본 수록 매장인 서울 북촌점 루프탑에서 아메리카노(5,000~5,500원) 또는 카페라떼(6,000원)로 즐겨보세요.',
    meta: '<div><strong>추천 원두:</strong> 올드스쿨 200g (12,000원)</div><div><strong>추천 거점:</strong> 서울 북촌점 (종로구 북촌로 64)</div>',
    preferred: '서울 북촌점 · 올드스쿨'
  },
  'dark-home': {
    badge: '다크 로스팅 · 홈카페 원두',
    title: '올드스쿨 (Old School) 200g 시그니처 블렌드',
    desc: '산미가 적고 진한 다크 초콜릿과 구운 견과의 고소함이 살아있어 홈 에스프레소 머신이나 모카포트, 진한 라떼 베이스로 가장 인기가 높습니다.',
    meta: '<div><strong>규격 및 가격:</strong> 200g / 12,000원</div><div><strong>향미 노트:</strong> 다크 초콜릿 · 로스티드 넛 · 묵직한 바디</div>',
    preferred: '올드스쿨 200g (12,000원)'
  },
  'dark-b2b': {
    badge: '다크 로스팅 · B2B 원두 납품',
    title: 'B2B 시그니처 라떼·아메리카노 메인 블렌드',
    desc: '우유와 결합했을 때도 존재감이 뚜렷한 다크 프로파일로, 단골 고객 재방문율이 높은 카페 메인 원두로 추천합니다. 신내역 본사(HQ)에서 샘플 테스트를 지원합니다.',
    meta: '<div><strong>로스팅 거점:</strong> 서울 중랑구 신내역 본사(HQ) 기센 로스터</div><div><strong>상담 문의:</strong> 010-8897-5509</div>',
    preferred: 'B2B 다크 블렌드 납품 상담'
  },
  'balance-cafe': {
    badge: '밸런스 · 직영 매장 방문',
    title: '제주 곽지·애월점 사이폰 커피 & 수제 티라미수',
    desc: '부드러운 밸런스와 견과류의 단맛이 조화로운 모노그램 결의 커피와, 제주 곽지점·애월점의 시그니처 사이폰 브루잉·수제 티라미수를 경험해 보세요.',
    meta: '<div><strong>추천 메뉴:</strong> 사이폰 커피 · 유자비앙코 · 수제 티라미수</div><div><strong>추천 거점:</strong> 제주 곽지점 (천덕로 88) · 제주 애월점</div>',
    preferred: '제주 곽지점 사이폰·수제 티라미수'
  },
  'balance-home': {
    badge: '밸런스 · 홈카페 원두',
    title: '모노그램 (Mono Gram) 200g 밸런스 블렌드',
    desc: '미디엄다크 로스팅으로 견과류의 고소함과 은은한 단맛, 깔끔한 후미가 균형을 이루어 핸드드립과 아메리카노 모두 매일 마시기 편안한 데일리 원두입니다.',
    meta: '<div><strong>규격 및 가격:</strong> 200g / 13,000원</div><div><strong>향미 노트:</strong> 구운 아몬드 · 밀크초콜릿 · 클린 밸런스</div>',
    preferred: '모노그램 200g (13,000원)'
  },
  'balance-b2b': {
    badge: '밸런스 · B2B 원두 납품',
    title: '올라운드 데일리 카페 & 오피스 정기 납품',
    desc: '호불호 없이 넓은 고객층을 만족시키는 미디엄다크 밸런스 라인업으로, 오피스 커피바와 베이커리 카페에 최적화된 추출 레시피를 함께 제안해 드립니다.',
    meta: '<div><strong>추천 블렌드:</strong> 모노그램 프로파일 기반 B2B 공급</div><div><strong>직통 문의:</strong> 010-8897-5509</div>',
    preferred: 'B2B 모노그램 밸런스 원두 납품'
  },
  'bright-cafe': {
    badge: '미디엄 로스팅 · 직영 매장 방문',
    title: '사이폰 브루잉 & 유자비앙코',
    desc: '화사한 아로마를 섬세하게 끌어올리는 사이폰 추출 커피와 상큼한 시그니처 유자비앙코·애플베리 티&소다로 산뜻한 티타임을 즐겨보세요.',
    meta: '<div><strong>추천 메뉴:</strong> 사이폰 커피 · 유자비앙코 · 애플베리 티&소다</div><div><strong>추천 거점:</strong> 제주 곽지점 · 서울 북촌점</div>',
    preferred: '사이폰 커피 & 유자비앙코'
  },
  'bright-home': {
    badge: '미디엄 로스팅 · 홈카페 원두',
    title: '송버드 (Song Bird) 200g 아로마 블렌드',
    desc: '미디엄 로스팅으로 화사한 과실 산미와 기분 좋은 단맛을 살린 블렌드입니다. 아이스 아메리카노나 푸어오버 브루잉으로 추출할 때 향미가 더욱 돋보입니다.',
    meta: '<div><strong>규격 및 가격:</strong> 200g / 14,000원</div><div><strong>향미 노트:</strong> 화사한 꽃향 · 베리류의 단맛 · 산뜻한 여운</div>',
    preferred: '송버드 200g (14,000원)'
  },
  'bright-b2b': {
    badge: '미디엄 로스팅 · B2B 원두 납품',
    title: '스페셜티 서브 원두 & 시즌 커스텀 블렌딩',
    desc: '디저트 페어링이나 브루잉 바 메뉴를 강화하고자 하는 매장을 위해 화사한 산미와 단맛을 살린 스페셜티 원두 납품 및 커스텀 블렌딩을 지원합니다.',
    meta: '<div><strong>추천 블렌드:</strong> 송버드 프로파일 및 시즌 싱글·블렌드</div><div><strong>직통 문의:</strong> 010-8897-5509</div>',
    preferred: 'B2B 스페셜티·커스텀 블렌딩 상담'
  }
};

function updateDiagnosisUI() {
  const key = `${selectedTaste}-${selectedPurpose}`;
  const res = DIAG_MATRIX[key] || DIAG_MATRIX['dark-cafe'];
  document.getElementById('diagBadge').textContent = res.badge;
  document.getElementById('diagResultTitle').textContent = res.title;
  document.getElementById('diagResultDesc').textContent = res.desc;
  document.getElementById('diagResultMeta').innerHTML = res.meta;
  const applyBtn = document.getElementById('diagApplyInquiryBtn');
  if (applyBtn) {
    applyBtn.onclick = () => {
      const prefInput = document.getElementById('inqPreferred');
      if (prefInput) prefInput.value = res.preferred;
    };
  }
}

// =========================================================================
// 5. 이미지 압축(최대 1200px, JPEG 0.8) 및 서버 업로드
// =========================================================================
function compressImageFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 1200;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width > height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.8));
      };
      img.onerror = reject;
      img.src = e.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

async function uploadCompressedImage(file) {
  const dataUrl = await compressImageFile(file);
  const res = await apiRequest('/api/admin/upload', {
    method: 'POST',
    body: JSON.stringify({ dataUrl })
  });
  return res.url;
}

// =========================================================================
// 6. 인증 및 관리자 CMS 테이블 렌더링 (실제 DB API 연동)
// =========================================================================
function updateAuthUI() {
  const guestSec = document.getElementById('guestAuthSection');
  const loggedSec = document.getElementById('loggedInSection');
  const adminPanel = document.getElementById('adminCmsPanel');
  const memberNotice = document.getElementById('memberOnlyNotice');
  const roleBadge = document.getElementById('loggedInRoleBadge');
  const userNameEl = document.getElementById('loggedInUserName');
  const headerBtnLabel = document.getElementById('authBtnLabel');

  if (!currentUser) {
    guestSec?.classList.remove('hidden');
    loggedSec?.classList.add('hidden');
    if (headerBtnLabel) headerBtnLabel.textContent = '로그인 / CMS';
    return;
  }

  guestSec?.classList.add('hidden');
  loggedSec?.classList.remove('hidden');
  if (userNameEl) userNameEl.textContent = `${currentUser.name} (${currentUser.userId})`;

  if (currentUser.role === 'admin') {
    if (roleBadge) {
      roleBadge.textContent = '관리자 (ADMIN)';
      roleBadge.className = 'px-2.5 py-1 rounded-full text-xs font-bold bg-[#3B281E] text-[#F7F4EE]';
    }
    if (headerBtnLabel) headerBtnLabel.textContent = '관리자 CMS';
    adminPanel?.classList.remove('hidden');
    memberNotice?.classList.add('hidden');
    syncCmsInputValues();
    loadCmsTables();
  } else {
    if (roleBadge) {
      roleBadge.textContent = '일반 회원';
      roleBadge.className = 'px-2.5 py-1 rounded-full text-xs font-bold bg-[#1E3A2F] text-[#F7F4EE]';
    }
    if (headerBtnLabel) headerBtnLabel.textContent = `${currentUser.name} 님`;
    adminPanel?.classList.add('hidden');
    memberNotice?.classList.remove('hidden');
  }
}

function renderPaginationBlocks(containerEl, totalItems, currentPage, onPageChange) {
  if (!containerEl) return;
  const totalPages = Math.max(1, Math.ceil(totalItems / ITEMS_PER_PAGE));
  const blockStart = Math.floor((currentPage - 1) / 5) * 5 + 1;
  const blockEnd = Math.min(totalPages, blockStart + 4);

  let html = '';
  if (blockStart > 1) {
    html += `<button type="button" data-page="${blockStart - 1}" class="px-2.5 py-1 rounded-lg border border-[#1E3A2F]/20 text-xs font-bold hover:bg-[#1E3A2F]/10">&lt;</button>`;
  }
  for (let p = blockStart; p <= blockEnd; p++) {
    html += `<button type="button" data-page="${p}" class="px-3 py-1 rounded-lg text-xs font-bold ${
      p === currentPage ? 'bg-[#1E3A2F] text-[#F7F4EE]' : 'border border-[#1E3A2F]/20 hover:bg-[#1E3A2F]/10'
    }">${p}</button>`;
  }
  if (blockEnd < totalPages) {
    html += `<button type="button" data-page="${blockEnd + 1}" class="px-2.5 py-1 rounded-lg border border-[#1E3A2F]/20 text-xs font-bold hover:bg-[#1E3A2F]/10">&gt;</button>`;
  }

  containerEl.innerHTML = html;
  containerEl.querySelectorAll('button[data-page]').forEach((btn) => {
    btn.addEventListener('click', () => {
      onPageChange(Number(btn.getAttribute('data-page')));
    });
  });
}

async function loadCmsTables() {
  if (!currentUser || currentUser.role !== 'admin') return;

  try {
    const [mRes, iRes] = await Promise.all([
      apiRequest(`/api/admin/members?page=${memberPage}&limit=${ITEMS_PER_PAGE}`),
      apiRequest(`/api/admin/inquiries?page=${inquiryPage}&limit=${ITEMS_PER_PAGE}`)
    ]);

    memberPage = mRes.page;
    inquiryPage = iRes.page;

    // 1) 회원 테이블 렌더링
    const mTbody = document.getElementById('cmsMembersTbody');
    const mPag = document.getElementById('cmsMembersPagination');
    if (mTbody) {
      mTbody.innerHTML = mRes.items.length
        ? mRes.items
            .map(
              (m) => `
              <tr class="border-b border-[#1E3A2F]/10 hover:bg-[#F7F4EE]/50">
                <td class="p-2.5"><input type="checkbox" class="member-row-check" value="${m.id}" /></td>
                <td class="p-2.5 font-semibold">${escapeHtml(m.userId)}</td>
                <td class="p-2.5"><input type="text" data-edit-member-name="${m.id}" value="${escapeHtml(m.name)}" class="w-24 px-2 py-1 rounded border border-[#1E3A2F]/20 bg-white" /></td>
                <td class="p-2.5"><input type="text" data-edit-member-phone="${m.id}" value="${escapeHtml(m.phone)}" class="w-28 px-2 py-1 rounded border border-[#1E3A2F]/20 bg-white" /></td>
                <td class="p-2.5 text-[#1C1B19]/70">${escapeHtml(m.joinedAt || '-')}</td>
                <td class="p-2.5 text-right space-x-1 whitespace-nowrap">
                  <button type="button" data-save-member="${m.id}" class="px-2 py-1 rounded bg-[#1E3A2F] text-white font-semibold">수정</button>
                  <button type="button" data-del-member="${m.id}" class="px-2 py-1 rounded bg-red-600 text-white font-semibold">삭제</button>
                </td>
              </tr>
            `
            )
            .join('')
        : `<tr><td colspan="6" class="p-4 text-center text-[#1C1B19]/60">등록된 회원이 없습니다.</td></tr>`;

      mTbody.querySelectorAll('[data-save-member]').forEach((btn) => {
        btn.addEventListener('click', async () => {
          const id = btn.getAttribute('data-save-member');
          const name = mTbody.querySelector(`[data-edit-member-name="${id}"]`)?.value.trim();
          const phone = mTbody.querySelector(`[data-edit-member-phone="${id}"]`)?.value.trim();
          try {
            await apiRequest(`/api/admin/members/${id}`, {
              method: 'PUT',
              body: JSON.stringify({ name, phone })
            });
            showToast('회원 정보가 AES-256-GCM 암호화되어 DB에 수정되었습니다.');
            loadCmsTables();
          } catch (err) {
            showToast(err.message);
          }
        });
      });

      mTbody.querySelectorAll('[data-del-member]').forEach((btn) => {
        btn.addEventListener('click', async () => {
          const id = btn.getAttribute('data-del-member');
          try {
            await apiRequest(`/api/admin/members/${id}`, { method: 'DELETE' });
            showToast('회원 정보가 DB에서 삭제되었습니다.');
            loadCmsTables();
          } catch (err) {
            showToast(err.message);
          }
        });
      });
    }

    renderPaginationBlocks(mPag, mRes.total, memberPage, (p) => {
      memberPage = p;
      loadCmsTables();
    });

    // 2) 문의 테이블 렌더링
    const iTbody = document.getElementById('cmsInquiriesTbody');
    const iPag = document.getElementById('cmsInquiriesPagination');
    if (iTbody) {
      iTbody.innerHTML = iRes.items.length
        ? iRes.items
            .map(
              (inq) => `
              <tr class="border-b border-[#1E3A2F]/10 hover:bg-[#F7F4EE]/50">
                <td class="p-2.5"><input type="checkbox" class="inquiry-row-check" value="${inq.id}" /></td>
                <td class="p-2.5 font-semibold">${escapeHtml(inq.name)}</td>
                <td class="p-2.5 whitespace-nowrap">${escapeHtml(inq.phone)}</td>
                <td class="p-2.5">${escapeHtml(inq.category)}</td>
                <td class="p-2.5"><input type="text" data-edit-inq-msg="${inq.id}" value="${escapeHtml(inq.message)}" class="w-44 sm:w-56 px-2 py-1 rounded border border-[#1E3A2F]/20 bg-white" /></td>
                <td class="p-2.5 text-right space-x-1 whitespace-nowrap">
                  <button type="button" data-save-inq="${inq.id}" class="px-2 py-1 rounded bg-[#1E3A2F] text-white font-semibold">수정</button>
                  <button type="button" data-del-inq="${inq.id}" class="px-2 py-1 rounded bg-red-600 text-white font-semibold">삭제</button>
                </td>
              </tr>
            `
            )
            .join('')
        : `<tr><td colspan="6" class="p-4 text-center text-[#1C1B19]/60">접수된 문의가 없습니다.</td></tr>`;

      iTbody.querySelectorAll('[data-save-inq]').forEach((btn) => {
        btn.addEventListener('click', async () => {
          const id = btn.getAttribute('data-save-inq');
          const message = iTbody.querySelector(`[data-edit-inq-msg="${id}"]`)?.value.trim();
          try {
            await apiRequest(`/api/admin/inquiries/${id}`, {
              method: 'PUT',
              body: JSON.stringify({ message })
            });
            showToast('문의 내용이 암호화되어 DB에 수정되었습니다.');
            loadCmsTables();
          } catch (err) {
            showToast(err.message);
          }
        });
      });

      iTbody.querySelectorAll('[data-del-inq]').forEach((btn) => {
        btn.addEventListener('click', async () => {
          const id = btn.getAttribute('data-del-inq');
          try {
            await apiRequest(`/api/admin/inquiries/${id}`, { method: 'DELETE' });
            showToast('문의 내역이 DB에서 삭제되었습니다.');
            loadCmsTables();
          } catch (err) {
            showToast(err.message);
          }
        });
      });
    }

    renderPaginationBlocks(iPag, iRes.total, inquiryPage, (p) => {
      inquiryPage = p;
      loadCmsTables();
    });
  } catch (err) {
    showToast(`CMS 데이터 조회 오류: ${err.message}`);
  }
}

function syncCmsInputValues() {
  const pPicker = document.getElementById('cmsPrimaryColor');
  const sPicker = document.getElementById('cmsSecondaryColor');
  if (pPicker) pPicker.value = siteConfig.theme.primary;
  if (sPicker) sPicker.value = siteConfig.theme.secondary;

  const slideIdxSelect = document.getElementById('cmsSlideIndex');
  const slideTitleInput = document.getElementById('cmsSlideTitle');
  const slideSubInput = document.getElementById('cmsSlideSubtitle');
  const idx = Number(slideIdxSelect?.value || 0);
  if (siteConfig.slides[idx]) {
    if (slideTitleInput) slideTitleInput.value = siteConfig.slides[idx].title;
    if (slideSubInput) slideSubInput.value = siteConfig.slides[idx].subtitle;
  }

  const fBiz = document.getElementById('cmsBizName');
  const fTel = document.getElementById('cmsMainTel');
  const fSubTel = document.getElementById('cmsSubTel');
  const fAddr = document.getElementById('cmsAddress');
  const fCopy = document.getElementById('cmsCopyright');
  if (fBiz) fBiz.value = siteConfig.brand.name;
  if (fTel) fTel.value = siteConfig.brand.mainPhone;
  if (fSubTel) fSubTel.value = siteConfig.brand.subPhone;
  if (fAddr) fAddr.value = siteConfig.brand.address;
  if (fCopy) fCopy.value = siteConfig.brand.copyright;
}

function initCmsControls() {
  const pPicker = document.getElementById('cmsPrimaryColor');
  const sPicker = document.getElementById('cmsSecondaryColor');
  pPicker?.addEventListener('input', (e) => {
    siteConfig.theme.primary = e.target.value;
    applyThemeColors();
    scheduleSaveSiteConfig();
  });
  sPicker?.addEventListener('input', (e) => {
    siteConfig.theme.secondary = e.target.value;
    applyThemeColors();
    scheduleSaveSiteConfig();
  });

  // 로고 업로드 -> 서버 저장
  document.getElementById('cmsLogoUpload')?.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const url = await uploadCompressedImage(file);
      siteConfig.logoUrl = url;
      applyBrandAndFooter();
      scheduleSaveSiteConfig(true);
      showToast('로고 이미지가 서버에 업로드·저장되었습니다.');
    } catch (err) {
      showToast(`로고 업로드 실패: ${err.message}`);
    }
  });

  // 슬라이드 편집
  const slideIdxSelect = document.getElementById('cmsSlideIndex');
  const slideTitleInput = document.getElementById('cmsSlideTitle');
  const slideSubInput = document.getElementById('cmsSlideSubtitle');
  const slideImgInput = document.getElementById('cmsSlideUpload');

  slideIdxSelect?.addEventListener('change', syncCmsInputValues);
  slideTitleInput?.addEventListener('input', (e) => {
    const idx = Number(slideIdxSelect?.value || 0);
    if (siteConfig.slides[idx]) {
      siteConfig.slides[idx].title = e.target.value;
      renderHeroSlides();
      scheduleSaveSiteConfig();
    }
  });
  slideSubInput?.addEventListener('input', (e) => {
    const idx = Number(slideIdxSelect?.value || 0);
    if (siteConfig.slides[idx]) {
      siteConfig.slides[idx].subtitle = e.target.value;
      renderHeroSlides();
      scheduleSaveSiteConfig();
    }
  });
  slideImgInput?.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    const idx = Number(slideIdxSelect?.value || 0);
    if (!file || !siteConfig.slides[idx]) return;
    try {
      const url = await uploadCompressedImage(file);
      siteConfig.slides[idx].image = url;
      renderHeroSlides();
      scheduleSaveSiteConfig(true);
      showToast(`슬라이드 ${idx + 1} 이미지가 서버에 업로드·반영되었습니다.`);
    } catch (err) {
      showToast(`슬라이드 업로드 실패: ${err.message}`);
    }
  });

  // 카드 이미지 업로드
  const cardIdxSelect = document.getElementById('cmsCardIndex');
  document.getElementById('cmsCardUpload')?.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    const idx = Number(cardIdxSelect?.value || 0);
    if (!file || !siteConfig.cards[idx]) return;
    try {
      const url = await uploadCompressedImage(file);
      siteConfig.cards[idx].image = url;
      renderLineupCards();
      scheduleSaveSiteConfig(true);
      showToast(`라인업 카드 ${idx + 1} 이미지가 서버에 업로드·반영되었습니다.`);
    } catch (err) {
      showToast(`카드 업로드 실패: ${err.message}`);
    }
  });

  // 푸터/상호 정보 편집
  document.getElementById('cmsBizName')?.addEventListener('input', (e) => {
    siteConfig.brand.name = e.target.value;
    applyBrandAndFooter();
    scheduleSaveSiteConfig();
  });
  document.getElementById('cmsMainTel')?.addEventListener('input', (e) => {
    siteConfig.brand.mainPhone = e.target.value;
    applyBrandAndFooter();
    scheduleSaveSiteConfig();
  });
  document.getElementById('cmsSubTel')?.addEventListener('input', (e) => {
    siteConfig.brand.subPhone = e.target.value;
    applyBrandAndFooter();
    scheduleSaveSiteConfig();
  });
  document.getElementById('cmsAddress')?.addEventListener('input', (e) => {
    siteConfig.brand.address = e.target.value;
    applyBrandAndFooter();
    scheduleSaveSiteConfig();
  });
  document.getElementById('cmsCopyright')?.addEventListener('input', (e) => {
    siteConfig.brand.copyright = e.target.value;
    applyBrandAndFooter();
    scheduleSaveSiteConfig();
  });

  // 전체 선택 & 일괄 삭제
  document.getElementById('selectAllMembers')?.addEventListener('change', (e) => {
    document.querySelectorAll('.member-row-check').forEach((cb) => {
      cb.checked = e.target.checked;
    });
  });

  document.getElementById('selectAllInquiries')?.addEventListener('change', (e) => {
    document.querySelectorAll('.inquiry-row-check').forEach((cb) => {
      cb.checked = e.target.checked;
    });
  });

  document.getElementById('bulkDeleteMembersBtn')?.addEventListener('click', async () => {
    const ids = Array.from(document.querySelectorAll('.member-row-check:checked')).map((el) => Number(el.value));
    if (!ids.length) {
      showToast('삭제할 회원을 먼저 선택해 주세요.');
      return;
    }
    try {
      const res = await apiRequest('/api/admin/members/bulk-delete', {
        method: 'POST',
        body: JSON.stringify({ ids })
      });
      showToast(`${res.deletedCount}명의 회원 정보가 DB에서 일괄 삭제되었습니다.`);
      loadCmsTables();
    } catch (err) {
      showToast(err.message);
    }
  });

  document.getElementById('bulkDeleteInquiriesBtn')?.addEventListener('click', async () => {
    const ids = Array.from(document.querySelectorAll('.inquiry-row-check:checked')).map((el) => Number(el.value));
    if (!ids.length) {
      showToast('삭제할 문의 내역을 먼저 선택해 주세요.');
      return;
    }
    try {
      const res = await apiRequest('/api/admin/inquiries/bulk-delete', {
        method: 'POST',
        body: JSON.stringify({ ids })
      });
      showToast(`${res.deletedCount}건의 문의 내역이 DB에서 일괄 삭제되었습니다.`);
      loadCmsTables();
    } catch (err) {
      showToast(err.message);
    }
  });
}

// =========================================================================
// 7. 회원 인증 폼 (HttpOnly 세션 쿠키 기반)
// =========================================================================
function initAuthForms() {
  const openBtn = document.getElementById('openAuthModalBtn');
  const closeBtn = document.getElementById('closeAuthModalBtn');
  const modal = document.getElementById('authCmsModal');
  const tabLogin = document.getElementById('tabLoginBtn');
  const tabSignup = document.getElementById('tabSignupBtn');
  const loginForm = document.getElementById('loginForm');
  const signupForm = document.getElementById('signupForm');
  const logoutBtn = document.getElementById('logoutBtn');
  const signupPhoneInput = document.getElementById('signupPhone');

  signupPhoneInput?.addEventListener('input', (e) => {
    e.target.value = formatKoreanPhone(e.target.value);
  });

  openBtn?.addEventListener('click', () => {
    updateAuthUI();
    modal?.classList.remove('hidden');
  });
  closeBtn?.addEventListener('click', () => modal?.classList.add('hidden'));
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.add('hidden');
  });

  tabLogin?.addEventListener('click', () => {
    loginForm?.classList.remove('hidden');
    signupForm?.classList.add('hidden');
    tabLogin.classList.add('bg-[#1E3A2F]', 'text-[#F7F4EE]');
    tabSignup?.classList.remove('bg-[#1E3A2F]', 'text-[#F7F4EE]');
  });

  tabSignup?.addEventListener('click', () => {
    signupForm?.classList.remove('hidden');
    loginForm?.classList.add('hidden');
    tabSignup.classList.add('bg-[#1E3A2F]', 'text-[#F7F4EE]');
    tabLogin?.classList.remove('bg-[#1E3A2F]', 'text-[#F7F4EE]');
  });

  signupForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const userId = document.getElementById('signupUserId')?.value.trim() || '';
    const name = document.getElementById('signupName')?.value.trim() || '';
    const phone = document.getElementById('signupPhone')?.value.trim() || '';
    const password = document.getElementById('signupPassword')?.value.trim() || '';
    const errEl = document.getElementById('signupErrorMsg');

    try {
      const res = await apiRequest('/api/auth/signup', {
        method: 'POST',
        body: JSON.stringify({ userId, name, phone, password })
      });
      errEl?.classList.add('hidden');
      currentUser = res.user;
      signupForm.reset();
      updateAuthUI();
      showToast(`${currentUser.name}님, 암호화 보안 회원가입 및 로그인이 완료되었습니다.`);
    } catch (err) {
      if (errEl) {
        errEl.textContent = err.message;
        errEl.classList.remove('hidden');
      }
    }
  });

  loginForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const userId = document.getElementById('loginUserId')?.value.trim() || '';
    const password = document.getElementById('loginPassword')?.value.trim() || '';
    const errEl = document.getElementById('loginErrorMsg');

    try {
      const res = await apiRequest('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ userId, password })
      });
      errEl?.classList.add('hidden');
      currentUser = res.user;
      loginForm.reset();
      updateAuthUI();
      showToast(
        currentUser.role === 'admin'
          ? '관리자 권한으로 안전하게 로그인되었습니다.'
          : `${currentUser.name}님, 환영합니다.`
      );
    } catch (err) {
      if (errEl) {
        errEl.textContent = err.message;
        errEl.classList.remove('hidden');
      }
    }
  });

  logoutBtn?.addEventListener('click', async () => {
    try {
      await apiRequest('/api/auth/logout', { method: 'POST' });
    } catch {
      // 세션 만료 상태여도 클라이언트 상태 초기화
    }
    currentUser = null;
    updateAuthUI();
    showToast('안전하게 로그아웃되었습니다.');
  });
}

// =========================================================================
// 8. 애플리케이션 초기화 (서버 DB 설정 + 세션 조회)
// =========================================================================
document.addEventListener('DOMContentLoaded', async () => {
  // 서버에서 사이트 설정과 현재 로그인 세션 동시 로드
  try {
    const [siteRes, meRes] = await Promise.all([
      apiRequest('/api/site'),
      apiRequest('/api/auth/me')
    ]);
    if (siteRes?.data) siteConfig = siteRes.data;
    if (meRes?.user) currentUser = meRes.user;
    const summaryEl = document.getElementById('stageStatusSummary');
    if (summaryEl) {
      summaryEl.textContent = '풀스택 서버 연결 완료 · SQLite DB AES-256-GCM 암호화 활성화';
    }
  } catch (err) {
    console.warn('백엔드 서버 미연결 (정적 미리보기 모드):', err.message);
  }

  applyThemeColors();
  applyBrandAndFooter();
  renderHeroSlides();
  restartHeroAutoPlay();
  renderLineupCards();
  renderPhotoGallery();
  updateDiagnosisUI();

  // 히어로 슬라이더 이벤트
  const heroFrame = document.getElementById('heroSliderFrame');
  heroFrame?.addEventListener('mouseenter', () => clearInterval(slideInterval));
  heroFrame?.addEventListener('mouseleave', restartHeroAutoPlay);
  document.getElementById('heroPrevBtn')?.addEventListener('click', () => {
    prevHeroSlide();
    restartHeroAutoPlay();
  });
  document.getElementById('heroNextBtn')?.addEventListener('click', () => {
    nextHeroSlide();
    restartHeroAutoPlay();
  });

  let touchStartX = 0;
  heroFrame?.addEventListener(
    'touchstart',
    (e) => {
      touchStartX = e.changedTouches[0].screenX;
      clearInterval(slideInterval);
    },
    { passive: true }
  );
  heroFrame?.addEventListener(
    'touchend',
    (e) => {
      const diff = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(diff) > 45) {
        diff < 0 ? nextHeroSlide() : prevHeroSlide();
      }
      restartHeroAutoPlay();
    },
    { passive: true }
  );

  // 포토 갤러리 필터
  document.querySelectorAll('.gallery-filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentGalleryFilter = btn.getAttribute('data-gallery-filter');
      document.querySelectorAll('.gallery-filter-btn').forEach((b) => {
        b.className =
          'gallery-filter-btn px-4 py-2 rounded-xl text-xs sm:text-sm font-bold bg-[#F7F4EE] text-[#1C1B19] hover:bg-[#1E3A2F]/10 whitespace-nowrap transition';
      });
      btn.className =
        'gallery-filter-btn px-4 py-2 rounded-xl text-xs sm:text-sm font-bold bg-[#1E3A2F] text-[#F7F4EE] whitespace-nowrap transition';
      renderPhotoGallery();
    });
  });

  // 라이트박스 모달
  const lightboxModal = document.getElementById('galleryLightboxModal');
  document.getElementById('closeLightboxBtn')?.addEventListener('click', () => lightboxModal?.classList.add('hidden'));
  document.getElementById('lightboxPrevBtn')?.addEventListener('click', () => openGalleryLightbox(currentLightboxIdx - 1));
  document.getElementById('lightboxNextBtn')?.addEventListener('click', () => openGalleryLightbox(currentLightboxIdx + 1));
  lightboxModal?.addEventListener('click', (e) => {
    if (e.target === lightboxModal) lightboxModal.classList.add('hidden');
  });
  document.addEventListener('keydown', (e) => {
    if (!lightboxModal || lightboxModal.classList.contains('hidden')) return;
    if (e.key === 'Escape') lightboxModal.classList.add('hidden');
    if (e.key === 'ArrowLeft') openGalleryLightbox(currentLightboxIdx - 1);
    if (e.key === 'ArrowRight') openGalleryLightbox(currentLightboxIdx + 1);
  });

  // 1분 취향 진단 버튼
  document.querySelectorAll('.diag-taste-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedTaste = btn.getAttribute('data-taste');
      document.querySelectorAll('.diag-taste-btn').forEach((b) => {
        b.className =
          'diag-taste-btn p-3.5 rounded-2xl border-2 border-[#1E3A2F]/20 bg-[#F7F4EE] text-[#1C1B19] text-left hover:border-[#1E3A2F]/50 transition tap-target';
      });
      btn.className =
        'diag-taste-btn active-opt p-3.5 rounded-2xl border-2 border-[#1E3A2F] bg-[#1E3A2F] text-[#F7F4EE] text-left transition tap-target';
      updateDiagnosisUI();
    });
  });

  document.querySelectorAll('.diag-purpose-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedPurpose = btn.getAttribute('data-purpose');
      document.querySelectorAll('.diag-purpose-btn').forEach((b) => {
        b.className =
          'diag-purpose-btn p-3.5 rounded-2xl border-2 border-[#3B281E]/20 bg-[#F7F4EE] text-[#1C1B19] text-left hover:border-[#3B281E]/50 transition tap-target';
      });
      btn.className =
        'diag-purpose-btn active-opt p-3.5 rounded-2xl border-2 border-[#3B281E] bg-[#3B281E] text-[#F7F4EE] text-left transition tap-target';
      updateDiagnosisUI();
    });
  });

  // 라인업 상세 모달 닫기
  const lineupModal = document.getElementById('lineupDetailModal');
  document.getElementById('closeLineupModalBtn')?.addEventListener('click', () => lineupModal?.classList.add('hidden'));
  document.getElementById('closeLineupModalFooterBtn')?.addEventListener('click', () => lineupModal?.classList.add('hidden'));
  lineupModal?.addEventListener('click', (e) => {
    if (e.target === lineupModal) lineupModal.classList.add('hidden');
  });

  // 상담·B2B 문의 폼 제출 -> 백엔드 API (AES-256-GCM DB 저장)
  const inqPhone = document.getElementById('inqPhone');
  inqPhone?.addEventListener('input', (e) => {
    e.target.value = formatKoreanPhone(e.target.value);
  });

  document.getElementById('inquiryForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const payload = {
      name: document.getElementById('inqName')?.value.trim() || '',
      phone: document.getElementById('inqPhone')?.value.trim() || '',
      category: document.getElementById('inqCategory')?.value || '',
      preferred: document.getElementById('inqPreferred')?.value.trim() || '',
      message: document.getElementById('inqMessage')?.value.trim() || ''
    };
    if (!payload.name || !payload.phone || !payload.message) {
      showToast('성함, 연락처, 문의 내용을 모두 입력해 주세요.');
      return;
    }

    try {
      await apiRequest('/api/inquiries', {
        method: 'POST',
        body: JSON.stringify(payload)
      });
      e.target.reset();
      showToast('문의가 AES-256-GCM 암호화되어 서버 DB에 안전하게 접수되었습니다.');
      if (currentUser?.role === 'admin') loadCmsTables();
    } catch (err) {
      showToast(`문의 접수 오류: ${err.message}`);
    }
  });

  initAuthForms();
  initCmsControls();
  updateAuthUI();

  // 상단 3단계 바로가기 바
  document.querySelectorAll('.stage-step-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const step = Number(btn.getAttribute('data-stage-step'));
      const summaryEl = document.getElementById('stageStatusSummary');
      if (step === 1) {
        if (summaryEl) summaryEl.textContent = '1단계 확인: 실제 사진 5슬라이드 히어로 · 1분 취향 진단 · 3대 라인업 카드';
        document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' });
      } else if (step === 2) {
        if (summaryEl) summaryEl.textContent = '2단계 확인: 곽지 포토 갤러리(16종) · 후기 · 암호화 DB 문의 폼';
        document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' });
      } else if (step === 3) {
        if (summaryEl) summaryEl.textContent = '3단계 완료: HttpOnly 세션 인증 · SQLite 암호화 DB · 관리자 CMS';
        updateAuthUI();
        document.getElementById('authCmsModal')?.classList.remove('hidden');
      }
    });
  });
});
