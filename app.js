const categories = [
  "전체",
  "인지훈련",
  "기억력 향상",
  "두뇌운동",
  "언어·문해력",
  "디지털 생활지원",
  "건강관리",
  "운동신경 자극",
  "마음챙김",
];

const megaCategories = [
  ["Cognitive Care", "인지훈련, 기억력, 두뇌운동을 묶은 핵심 브레인케어"],
  ["Digital Wellness", "건강관리, 걷기, 생활지원을 연결한 일상 케어"],
  ["Mindfulness Care", "명상, 정서 안정, 수면과 휴식 중심의 마음 케어"],
  ["Creative Brain Therapy", "글쓰기, 음악, 회상 활동 기반의 창작형 자극"],
  ["AI Senior Platform", "데이터 분석, AI 리포트, 기관 관리 대시보드"],
];

const apps = [
  ["BTx 01", "9988 Memory", "기억력 향상", "기억 저장 · 회상", "image8.png"],
  ["BTx 02", "9988 지남력 트레이닝", "기억력 향상", "날짜와 시간 기억 훈련", "image7.png"],
  ["BTx 03", "순간 기억훈련", "기억력 향상", "단기기억 · 작업기억 훈련", ""],
  ["BTx 04", "9988 도형 매칭 두뇌트레이닝", "인지훈련", "도형 인식 · 패턴 분석", "image20.png"],
  ["BTx 05", "시니어 언어학교", "언어·문해력", "외국어 학습 · 언어 자극", "image6.png"],
  ["BTx 06", "단어 찾기 놀이", "언어·문해력", "어휘 탐색 · 문해력 훈련", "image19.png"],
  ["BTx 07", "9988 브레인 운동 시계 보기", "두뇌운동", "시간 인지 · 시계 읽기", "image9.png"],
  ["BTx 08", "시니어 메모비서", "디지털 생활지원", "일정 · 메모 관리", "image5.png"],
  ["BTx 09", "시니어 건강비서", "건강관리", "건강 모니터링 · 생활 관리", "image4.png"],
  ["DTx 10", "9988 혈당관리", "건강관리", "혈당 기록 · 건강 데이터 관리", "image3.png"],
  ["BTx 11", "인지기능 자가진단", "인지훈련", "디지털 스크리닝 · 자가 점검", "image2.png"],
  ["DTx 12", "어르신 음성 메모비서", "디지털 생활지원", "음성 메모 · 말 기반 기록", "image1.png"],
  ["BTx 13", "가위바위보 노인훈련 앱", "두뇌운동", "즉각 반응 · 판단 훈련", "image18.png"],
  ["BTx 14", "9988 글자 색상 맞히기", "두뇌운동", "전환주의력 · 색상 인지", "image16.png"],
  ["DTx 15", "9988 도넛 모양 기억", "기억력 향상", "시각 기억 · 모양 회상", "image17.png"],
  ["DTx 16", "9988 인지훈련 숫자 운동", "인지훈련", "숫자 인지 · 집중력", "image11.png"],
  ["BTx 17", "9988 인지훈련 공 던지기", "인지훈련", "반응속도 · 운동인지", "image15.png"],
  ["BTx 18", "시니어 자서전 에디터", "디지털 생활지원", "생애 기록 · 회상 글쓰기", "image10.png"],
  ["BTx 19", "시니어 윷놀이 두뇌트레이닝", "인지훈련", "전략적 사고 · 전통 놀이", "image13.png"],
  ["BTx 20", "테트리스 두뇌훈련", "두뇌운동", "공간 인지 · 순발력 · 집중력", "image12.png"],
  ["BTx 21", "직소퍼즐 브레인 트레이닝", "인지훈련", "공간지각 · 퍼즐 해결", "image14.png"],
  ["BTx 23", "한글 블록 매칭 놀이", "언어·문해력", "언어 매칭 · 한글 인지훈련", "image21.png"],
  ["BTx 24", "끝말잇기", "언어·문해력", "언어 회상 · 단어 연결", "image22.png"],
  ["BTx 25", "땅밟이 놀이", "인지훈련", "사고력 · 판단력", "image23.png"],
  ["BTx 26", "주사위 놀이", "인지훈련", "계산 · 확률 사고", "image24.png"],
  ["BTx 27", "흑백 왕국 대전쟁", "인지훈련", "전략 게임 · 판단 훈련", "image25.png"],
  ["BTx 28", "음계 맞추기", "기억력 향상", "청각 음계기억 · 음악 자극", "image26.png"],
  ["BTx 29", "포켓볼", "운동신경 자극", "집중력 · 조준훈련", "image27.png"],
  ["BTx 30", "AI와 테니스", "운동신경 자극", "집중력 · 조준훈련", "image28.png"],
  ["BTx 31", "양궁 쇼다운", "운동신경 자극", "집중력 · 조준훈련", "image29.png"],
  ["BTx 32", "매일 1만 걸음 걷기", "건강관리", "운동 관리 · 걷기 습관", "image30.png"],
  ["BTx 33", "약도 그리기", "기억력 향상", "공간 기억 · 경로 회상", "image31.png"],
  ["BTx 34", "마음챙김 명상 01", "마음챙김", "호흡 명상 · 정서 안정", "image32.png"],
  ["BTx 35", "명상 02", "마음챙김", "정서 안정 · 스트레스 완화", "image33.png"],
  ["BTx 36", "명상 03", "마음챙김", "수면 · 휴식 · 심리 치유", "image34.png"],
  ["BTx 37", "유튜브 플레이어", "디지털 생활지원", "영상 콘텐츠 이용 · 디지털 적응", "image35.png"],
];

let activeCategory = "전체";

const megaGrid = document.querySelector("#megaGrid");
const filterTabs = document.querySelector("#filterTabs");
const appGrid = document.querySelector("#appGrid");
const searchInput = document.querySelector("#searchInput");
const resultCount = document.querySelector("#resultCount");

function renderMegaCategories() {
  megaGrid.innerHTML = megaCategories
    .map(
      ([title, body]) => `
        <article class="mega-card">
          <strong>${title}</strong>
          <span>${body}</span>
        </article>
      `,
    )
    .join("");
}

function renderTabs() {
  filterTabs.innerHTML = categories
    .map(
      (category) => `
        <button type="button" role="tab" aria-selected="${category === activeCategory}" data-category="${category}">
          ${category}
        </button>
      `,
    )
    .join("");
}

function getFilteredApps() {
  const query = searchInput.value.trim().toLowerCase();
  return apps.filter(([code, name, category, feature]) => {
    const matchesCategory = activeCategory === "전체" || category === activeCategory;
    const haystack = `${code} ${name} ${category} ${feature}`.toLowerCase();
    return matchesCategory && (!query || haystack.includes(query));
  });
}

function renderApps() {
  const filtered = getFilteredApps();
  resultCount.textContent = `${filtered.length}개 앱`;
  appGrid.innerHTML = filtered
    .map(([code, name, category, feature, image]) => {
      const media = image
        ? `<img src="./assets/apps/${image}" alt="${name} 대표 이미지" loading="lazy" />`
        : `<div class="image-fallback">${name}</div>`;

      return `
        <article class="app-card">
          <figure>${media}</figure>
          <div class="app-body">
            <div class="app-meta">
              <span>${code}</span>
              <span class="app-tag">${category}</span>
            </div>
            <h3>${name}</h3>
            <p>${feature}</p>
          </div>
        </article>
      `;
    })
    .join("");
}

filterTabs.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  renderTabs();
  renderApps();
});

searchInput.addEventListener("input", renderApps);

renderMegaCategories();
renderTabs();
renderApps();
