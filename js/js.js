
gsap.registerPlugin(ScrollTrigger);

const experience = document.querySelector('.experience');

const leftPanel = document.querySelector('.panel_left');
const rightPanel = document.querySelector('.panel_right');
const leftImage = document.querySelector('.panel_left .image_wrap');
const rightImage = document.querySelector('.panel_right .image_wrap');
const title = document.querySelector('.wave_text');
const progress = document.querySelector('.progress_line span');
const exploreBtn = document.querySelector('.explore_btn');
const displacement = document.querySelector('#displacement');


// 물결 강도
const wave = { value: 0 };

// 메인 애니메이션
const mainTimeline = gsap.timeline({
  scrollTrigger: {
    trigger: experience,
    start: 'top top',
    end: 'bottom bottom',
    scrub: 1,
    invalidateOnRefresh: true,

    onUpdate: (self) => {
      gsap.set(displacement, {
        attr: {
          scale: wave.value
        }
      });

      gsap.set(progress, {
        scaleX: self.progress,
        transformOrigin: 'left center'
      });

      // 스크롤 진행에 따라 글씨 물결 강도 변화
      wave.value = Math.sin(self.progress * Math.PI) * 30;
    }
  }
});


// 1. 왼쪽 이미지는 위로
mainTimeline.to(leftPanel, {
  yPercent: -110,
  ease: 'none'
}, 0);


// 2. 오른쪽 이미지는 아래로
mainTimeline.to(rightPanel, {
  yPercent: 110,
  ease: 'none'
}, 0);


// 3. 왼쪽 이미지 내부 움직임
mainTimeline.to(leftImage, {
  yPercent: 8,
  ease: 'none'
}, 0);


// 4. 오른쪽 이미지 내부 움직임
mainTimeline.to(rightImage, {
  yPercent: -8,
  ease: 'none'
}, 0);


// 5. 중앙 글씨 물결 + 확대
mainTimeline.to(title, {
  scale: 1.5,
  rotation: -8,
  letterSpacing: '10px',
  opacity: 0,
  ease: 'power2.in'
}, 0.45);


// 6. 다음 화면 확대
gsap.fromTo('.next_bg',
  {
    scale: 1.15
  },
  {
    scale: 1,
    ease: 'none',
    scrollTrigger: {
      trigger: experience,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1
    }
  }
);


// 클릭하면 다음 화면으로 이동
exploreBtn.addEventListener('click', () => {

  const destination =
    experience.offsetTop + window.innerHeight;

  window.scrollTo({
    top: destination,
    behavior: 'smooth'
  });

});


// 이미지 및 화면 크기 변경 대응
window.addEventListener('load', () => {
  ScrollTrigger.refresh();
});

const stage = document.querySelector('.main_stage');

stage.addEventListener('click', (e) => {

  // 기존 버튼과 링크는 개별 동작 유지
  if (e.target.closest('a, button')) return;

  const destination =
    experience.offsetTop + window.innerHeight;

  window.scrollTo({
    top: destination,
    behavior: 'smooth'
  });

});





