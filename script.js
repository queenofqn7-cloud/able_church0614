// =========================================================
// 에이블교회 — script.js
// =========================================================

document.addEventListener('DOMContentLoaded', () => {
  const header = document.getElementById('header');
  const menuToggle = document.getElementById('menuToggle');
  const nav = document.getElementById('nav');
  const navLinks = document.querySelectorAll('.nav-link');
  const toTopBtn = document.getElementById('toTop');
  const sections = document.querySelectorAll('section[id]');

  /* ---------------------------------------
     1. 헤더 스크롤 스타일 변경
  --------------------------------------- */
  const handleScroll = () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // 맨 위로 가기 버튼 표시
    if (window.scrollY > 480) {
      toTopBtn.classList.add('visible');
    } else {
      toTopBtn.classList.remove('visible');
    }

    // 스크롤 위치에 따른 활성 메뉴 표시
    updateActiveNav();
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  /* ---------------------------------------
     2. 모바일 메뉴 토글
  --------------------------------------- */
  menuToggle.addEventListener('click', () => {
    const isOpen = header.classList.toggle('menu-open');
    menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  /* ---------------------------------------
     3. 메뉴 클릭 시 부드러운 스크롤 + 모바일 메뉴 닫기
  --------------------------------------- */
  navLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');

      if (targetId && targetId.startsWith('#')) {
        const targetEl = document.querySelector(targetId);

        if (targetEl) {
          e.preventDefault();

          const offset = header.offsetHeight;
          const targetPosition =
            targetEl.getBoundingClientRect().top + window.pageYOffset - offset + 1;

          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }
      }

      // 모바일 메뉴 닫기
      if (header.classList.contains('menu-open')) {
        header.classList.remove('menu-open');
        menuToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    });
  });

  /* ---------------------------------------
     4. 맨 위로 이동 버튼
  --------------------------------------- */
  toTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------------------------------------
     5. 스크롤 위치에 따라 현재 섹션 메뉴 강조
  --------------------------------------- */
  function updateActiveNav() {
    const scrollPos = window.scrollY + header.offsetHeight + 40;
    let currentId = '';

    sections.forEach((section) => {
      if (section.offsetTop <= scrollPos) {
        currentId = section.id;
      }
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute('href').replace('#', '');
      link.classList.toggle('active', href === currentId);
    });
  }

  /* ---------------------------------------
     6. 스크롤 등장 애니메이션 (Intersection Observer)
  --------------------------------------- */
  const animatedTargets = document.querySelectorAll(
    '.nf-card, .worship-card, .community-card, .sermon-card, .location-grid > *'
  );

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  );

  animatedTargets.forEach((el) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(16px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });

  // in-view 클래스가 추가되면 원래 상태로 복원
  const styleObserver = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      const el = mutation.target;
      if (el.classList.contains('in-view')) {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }
    });
  });

  animatedTargets.forEach((el) => {
    styleObserver.observe(el, { attributes: true, attributeFilter: ['class'] });
  });
});
