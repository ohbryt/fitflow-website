import {
  Download,
  Dumbbell,
  Heart,
  MapPin,
  Utensils,
  Trophy,
  Smartphone,
  Shield,
  Star,
  ChevronRight,
  Activity,
  BarChart3,
  Users,
  Zap,
  Clock,
  Target,
  Play,
  CheckCircle,
  ArrowDown,
  Apple,
  Share,
  Plus,
  Globe,
} from "lucide-react";

export function App() {
  return (
    <div className="min-h-screen bg-surface">
      <Nav />
      <Hero />
      <Stats />
      <Features />
      <Exercises />
      <Screenshots />
      <HealthConnect />
      <NearbyGym />
      <DownloadSection />
      <Footer />
    </div>
  );
}

/* ─── Nav ──────────────────────────────────────────── */
function Nav() {
  return (
    <header className="fixed top-0 z-50 w-full border-b border-border-dim bg-surface/80 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-5">
        <a href="/" className="flex items-center gap-2 text-lg font-bold text-text-primary">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-brand to-brand-light">
            <Dumbbell className="h-4 w-4 text-white" />
          </div>
          <span>Fit<span className="text-brand">Flow</span></span>
        </a>
        <nav className="hidden md:flex items-center gap-6 text-sm text-text-secondary">
          <a href="#features" className="hover:text-text-primary transition-colors">기능</a>
          <a href="#exercises" className="hover:text-text-primary transition-colors">운동</a>
          <a href="#health" className="hover:text-text-primary transition-colors">헬스 연동</a>
          <a href="#nearby" className="hover:text-text-primary transition-colors">주변 헬스장</a>
        </nav>
        <a
          href="#download"
          className="rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-dark transition-colors"
        >
          다운로드
        </a>
      </div>
    </header>
  );
}

/* ─── Hero ─────────────────────────────────────────── */
function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 pb-16 md:pt-40 md:pb-28">
      <div className="hero-glow top-10 left-1/3" />
      <div className="accent-glow top-40 right-1/4" />
      <div className="relative mx-auto max-w-5xl px-5">
        <div className="flex flex-col md:flex-row items-center gap-12">
          {/* Text */}
          <div className="flex-1 text-center md:text-left">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand/10 px-4 py-1.5 text-sm text-brand">
              <Zap className="h-3.5 w-3.5" />
              무료 다운로드
            </div>

            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-text-primary sm:text-5xl lg:text-6xl">
              나만의 운동을
              <br />
              <span className="bg-gradient-to-r from-brand to-accent bg-clip-text text-transparent">
                스마트하게
              </span>
            </h1>

            <p className="mt-5 max-w-md text-lg leading-relaxed text-text-secondary">
              운동 루틴 만들기, 실시간 기록, AI 식단 분석,
              삼성헬스 연동, 주변 헬스장 찾기까지.
              FitFlow 하나로 전부 해결하세요.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center gap-3 md:justify-start justify-center">
              <a
                href="#download"
                className="flex items-center gap-2 rounded-xl bg-brand px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-brand/25 hover:bg-brand-dark transition-all"
              >
                <Download className="h-5 w-5" />
                Android 다운로드
              </a>
              <a
                href="#download-ios"
                className="flex items-center gap-2 rounded-xl border border-border-dim bg-surface-raised px-7 py-3.5 text-base font-medium text-text-primary hover:border-text-secondary/30 transition-colors"
              >
                <Apple className="h-5 w-5" />
                iPhone 설치
              </a>
            </div>
          </div>

          {/* Phone Mockup */}
          <div className="flex-shrink-0 float-anim">
            <div className="relative w-64 h-[520px] rounded-[3rem] border-4 border-white/10 bg-surface-raised shadow-2xl overflow-hidden">
              {/* Status bar */}
              <div className="flex items-center justify-between px-6 py-2 text-[10px] text-text-muted">
                <span>12:06</span>
                <div className="flex gap-1">
                  <Activity className="h-3 w-3" />
                  <span>100%</span>
                </div>
              </div>
              {/* App content mockup */}
              <div className="px-5 py-3">
                <p className="text-xs text-text-muted">오늘의 운동</p>
                <h3 className="text-lg font-bold text-text-primary mt-1">푸시 데이 🔥</h3>

                <div className="mt-4 space-y-2.5">
                  {[
                    { name: "벤치프레스", sets: "4x8", icon: "🏋️" },
                    { name: "인클라인 덤벨", sets: "3x10", icon: "💪" },
                    { name: "케이블 플라이", sets: "3x12", icon: "🎯" },
                    { name: "숄더 프레스", sets: "4x8", icon: "🔥" },
                    { name: "사이드 레터럴", sets: "3x15", icon: "⚡" },
                    { name: "트라이셉 딥스", sets: "3x12", icon: "💥" },
                  ].map((ex) => (
                    <div key={ex.name} className="flex items-center gap-3 rounded-xl bg-surface-card border border-border-dim p-3">
                      <span className="text-lg">{ex.icon}</span>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-text-primary">{ex.name}</p>
                        <p className="text-xs text-text-muted">{ex.sets}</p>
                      </div>
                      <CheckCircle className="h-4 w-4 text-success" />
                    </div>
                  ))}
                </div>
              </div>
              {/* Bottom nav */}
              <div className="absolute bottom-0 left-0 right-0 flex items-center justify-around border-t border-border-dim bg-surface-raised py-3 px-2">
                <Dumbbell className="h-5 w-5 text-brand" />
                <BarChart3 className="h-5 w-5 text-text-muted" />
                <Heart className="h-5 w-5 text-text-muted" />
                <MapPin className="h-5 w-5 text-text-muted" />
                <Users className="h-5 w-5 text-text-muted" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Stats ────────────────────────────────────────── */
function Stats() {
  const stats = [
    { value: "52+", label: "운동 종목", icon: Dumbbell },
    { value: "4가지", label: "트레이닝 스플릿", icon: Target },
    { value: "100%", label: "무료", icon: Star },
    { value: "24/7", label: "AI 코치", icon: Zap },
  ];
  return (
    <section className="border-y border-border-dim bg-surface-raised/50 py-10">
      <div className="mx-auto max-w-5xl px-5 grid grid-cols-2 sm:grid-cols-4 gap-6">
        {stats.map((s) => (
          <div key={s.label} className="text-center">
            <s.icon className="mx-auto h-5 w-5 text-brand mb-2" />
            <p className="text-2xl font-bold text-text-primary">{s.value}</p>
            <p className="text-sm text-text-secondary">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─── Features ─────────────────────────────────────── */
const features = [
  {
    icon: Dumbbell,
    title: "운동 루틴 관리",
    desc: "PPL, 상하체, 전신, 부위별 스플릿 등 원하는 루틴을 만들고 기록하세요.",
    color: "text-brand",
    bg: "bg-brand/10",
  },
  {
    icon: Utensils,
    title: "AI 식단 분석",
    desc: "주간 식단 계획, 칼로리 트래킹, 탄단지 비율 관리까지 AI가 도와드려요.",
    color: "text-accent",
    bg: "bg-accent/10",
  },
  {
    icon: Heart,
    title: "삼성헬스 연동",
    desc: "걸음 수, 심박수, 수면, 체중 데이터를 자동으로 동기화합니다.",
    color: "text-red-400",
    bg: "bg-red-400/10",
  },
  {
    icon: MapPin,
    title: "주변 헬스장 찾기",
    desc: "GPS 기반 가까운 헬스장, 필라테스, 요가, 수영장을 찾아보세요.",
    color: "text-success",
    bg: "bg-success/10",
  },
  {
    icon: BarChart3,
    title: "운동 통계 대시보드",
    desc: "운동 볼륨, 연속 기록, 근육 부위별 분포를 한눈에 확인하세요.",
    color: "text-accent-purple",
    bg: "bg-accent-purple/10",
  },
  {
    icon: Play,
    title: "운동 영상 & 음악",
    desc: "올바른 자세를 위한 영상 가이드와 운동에 최적화된 플레이리스트.",
    color: "text-amber-400",
    bg: "bg-amber-400/10",
  },
];

function Features() {
  return (
    <section id="features" className="py-20 md:py-28">
      <div className="mx-auto max-w-5xl px-5">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-text-primary sm:text-4xl">
            운동의 모든 것, 한 앱에서
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-text-secondary">
            운동 기록부터 식단, 건강 데이터, 주변 시설까지 — FitFlow가 관리합니다
          </p>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div
              key={f.title}
              className="rounded-2xl border border-border-dim bg-surface-raised p-6 hover:border-text-secondary/15 transition-all group"
            >
              <div className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${f.bg}`}>
                <f.icon className={`h-5 w-5 ${f.color}`} />
              </div>
              <h3 className="mt-4 text-base font-semibold text-text-primary">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Exercises ────────────────────────────────────── */
const exerciseList = [
  { name: "벤치프레스", muscle: "가슴", level: "중급", emoji: "🏋️" },
  { name: "스쿼트", muscle: "하체", level: "중급", emoji: "🦵" },
  { name: "데드리프트", muscle: "등", level: "상급", emoji: "💪" },
  { name: "숄더 프레스", muscle: "어깨", level: "중급", emoji: "🔥" },
  { name: "풀업", muscle: "등", level: "중급", emoji: "🎯" },
  { name: "바이셉 컬", muscle: "팔", level: "초급", emoji: "💥" },
  { name: "레그 프레스", muscle: "하체", level: "초급", emoji: "⚡" },
  { name: "플랭크", muscle: "코어", level: "초급", emoji: "🧘" },
];

const splits = [
  { name: "Push / Pull / Legs", days: "3-6일/주", level: "중급" },
  { name: "상체 / 하체", days: "4일/주", level: "초-중급" },
  { name: "전신 운동", days: "3일/주", level: "초급" },
  { name: "부위별 스플릿", days: "5일/주", level: "중-상급" },
];

function Exercises() {
  return (
    <section id="exercises" className="border-t border-border-dim bg-surface-raised/30 py-20 md:py-28">
      <div className="mx-auto max-w-5xl px-5">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-text-primary sm:text-4xl">
            52+ 운동 라이브러리
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-text-secondary">
            자세 가이드, 세트/횟수 추천, 대체 운동까지 상세하게
          </p>
        </div>

        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {exerciseList.map((ex) => (
            <div key={ex.name} className="flex items-center gap-3 rounded-xl border border-border-dim bg-surface-raised p-4 hover:border-brand/30 transition-colors">
              <span className="text-2xl">{ex.emoji}</span>
              <div>
                <p className="text-sm font-semibold text-text-primary">{ex.name}</p>
                <p className="text-xs text-text-muted">{ex.muscle} · {ex.level}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Training Splits */}
        <div className="mt-14">
          <h3 className="text-center text-xl font-bold text-text-primary mb-6">추천 트레이닝 스플릿</h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {splits.map((s) => (
              <div key={s.name} className="rounded-xl border border-border-dim bg-surface p-5 text-center hover:border-brand/30 transition-colors">
                <p className="text-sm font-semibold text-text-primary">{s.name}</p>
                <p className="mt-1 text-xs text-brand">{s.days}</p>
                <p className="mt-1 text-xs text-text-muted">{s.level}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Screenshots (App Preview) ────────────────────── */
function Screenshots() {
  const screens = [
    { title: "대시보드", desc: "운동 기록과 통계를 한눈에", gradient: "from-brand/20 to-accent-purple/20" },
    { title: "운동 모드", desc: "세트별 무게·횟수 실시간 기록", gradient: "from-accent/20 to-success/20" },
    { title: "식단 관리", desc: "주간 식단 + 칼로리 트래킹", gradient: "from-amber-400/20 to-brand/20" },
    { title: "건강 데이터", desc: "삼성헬스 자동 동기화", gradient: "from-red-400/20 to-accent-purple/20" },
  ];

  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-5xl px-5">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-text-primary sm:text-4xl">
            깔끔한 다크 UI
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-text-secondary">
            눈에 편안한 다크 테마로 운동에만 집중하세요
          </p>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {screens.map((s) => (
            <div key={s.title} className="rounded-2xl border border-border-dim overflow-hidden">
              <div className={`h-48 bg-gradient-to-br ${s.gradient} flex items-center justify-center`}>
                <Smartphone className="h-16 w-16 text-text-muted/30" />
              </div>
              <div className="bg-surface-raised p-4">
                <p className="text-sm font-semibold text-text-primary">{s.title}</p>
                <p className="text-xs text-text-secondary mt-0.5">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Health Connect ───────────────────────────────── */
function HealthConnect() {
  const dataTypes = [
    { name: "걸음 수", icon: Activity, value: "8,432 걸음" },
    { name: "심박수", icon: Heart, value: "72 BPM" },
    { name: "수면", icon: Clock, value: "7시간 23분" },
    { name: "체중", icon: BarChart3, value: "74.2 kg" },
  ];

  return (
    <section id="health" className="border-t border-border-dim bg-surface-raised/30 py-20 md:py-28">
      <div className="mx-auto max-w-5xl px-5">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-red-400/20 bg-red-400/10 px-4 py-1.5 text-sm text-red-400">
              <Heart className="h-3.5 w-3.5" />
              Health Connect
            </div>
            <h2 className="text-3xl font-bold text-text-primary sm:text-4xl">
              삼성헬스와<br />자동 연동
            </h2>
            <p className="mt-4 text-text-secondary leading-relaxed">
              Health Connect를 통해 삼성헬스, Google Fit 등의
              건강 데이터를 자동으로 동기화합니다.
              걸음 수, 심박수, 수면, 체중 데이터를
              FitFlow에서 통합 관리하세요.
            </p>
          </div>

          <div className="flex-shrink-0 w-full md:w-auto">
            <div className="grid grid-cols-2 gap-3 max-w-sm mx-auto">
              {dataTypes.map((d) => (
                <div key={d.name} className="rounded-xl border border-border-dim bg-surface p-4">
                  <d.icon className="h-5 w-5 text-red-400 mb-2" />
                  <p className="text-lg font-bold text-text-primary">{d.value}</p>
                  <p className="text-xs text-text-muted">{d.name}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Nearby Gym ───────────────────────────────────── */
function NearbyGym() {
  const gyms = [
    { name: "파워짐 피트니스", type: "헬스장", distance: "350m", price: "일일권 8,000원" },
    { name: "플로우 필라테스", type: "필라테스", distance: "520m", price: "체험 15,000원" },
    { name: "블루웨이브 수영장", type: "수영", distance: "1.2km", price: "자유수영 7,000원" },
    { name: "크로스핏 박스", type: "크로스핏", distance: "800m", price: "드랍인 20,000원" },
  ];

  return (
    <section id="nearby" className="py-20 md:py-28">
      <div className="mx-auto max-w-5xl px-5">
        <div className="flex flex-col md:flex-row items-center gap-12">
          {/* Map mockup */}
          <div className="flex-shrink-0 w-full md:w-auto order-2 md:order-1">
            <div className="rounded-2xl border border-border-dim bg-surface-raised p-5 max-w-sm mx-auto">
              <div className="flex items-center gap-2 mb-4">
                <MapPin className="h-5 w-5 text-success" />
                <span className="text-sm font-semibold text-text-primary">내 주변 시설</span>
              </div>
              <div className="space-y-3">
                {gyms.map((g) => (
                  <div key={g.name} className="flex items-center gap-3 rounded-xl border border-border-dim bg-surface p-3 hover:border-success/30 transition-colors">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-success/10">
                      <MapPin className="h-4 w-4 text-success" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-text-primary truncate">{g.name}</p>
                      <p className="text-xs text-text-muted">{g.type} · {g.distance}</p>
                    </div>
                    <span className="text-xs text-brand font-medium whitespace-nowrap">{g.price}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex-1 order-1 md:order-2">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-success/20 bg-success/10 px-4 py-1.5 text-sm text-success">
              <MapPin className="h-3.5 w-3.5" />
              GPS 기반
            </div>
            <h2 className="text-3xl font-bold text-text-primary sm:text-4xl">
              주변 헬스장을<br />바로 찾아보세요
            </h2>
            <p className="mt-4 text-text-secondary leading-relaxed">
              현재 위치 기반으로 가까운 헬스장, 필라테스, 요가,
              크로스핏, 수영장을 찾아보세요.
              일일권/체험권 가격과 거리 정보를 한눈에
              확인할 수 있습니다.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {["카카오맵", "네이버지도", "구글맵"].map((m) => (
                <span key={m} className="rounded-lg border border-border-dim px-3 py-1 text-xs text-text-secondary">
                  {m} 연동
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Download Section ─────────────────────────────── */
function DownloadSection() {
  return (
    <section id="download" className="relative border-t border-border-dim bg-surface-raised/30 py-24 md:py-32">
      <div className="hero-glow top-0 left-1/2 -translate-x-1/2" />
      <div className="relative mx-auto max-w-4xl px-5 text-center">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand/10 px-4 py-1.5 text-sm text-brand">
          <Star className="h-3.5 w-3.5" />
          v1.0 · 무료 · Android + iPhone
        </div>

        <h2 className="text-3xl font-bold text-text-primary sm:text-5xl">
          지금 바로 시작하세요
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-lg text-text-secondary">
          FitFlow는 완전 무료입니다. 광고 없이, 구독 없이.
        </p>

        {/* Two platform cards */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 max-w-2xl mx-auto">

          {/* Android */}
          <div className="rounded-2xl border border-border-dim bg-surface p-6 text-left">
            <div className="flex items-center gap-3 mb-5">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-success/10">
                <Download className="h-6 w-6 text-success" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-text-primary">Android</h3>
                <p className="text-xs text-text-muted">APK 직접 설치</p>
              </div>
            </div>

            <a
              href="/fitflow.apk"
              download
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand to-brand-light px-6 py-3.5 text-base font-bold text-white shadow-lg shadow-brand/25 hover:shadow-brand/40 transition-all hover:scale-[1.02]"
            >
              <Download className="h-5 w-5" />
              APK 다운로드
            </a>
            <p className="mt-2 text-center text-xs text-text-muted">19 MB · Android 5.0+</p>

            <div className="mt-5 space-y-2.5">
              {[
                "APK 파일 다운로드",
                "파일 열고 \"설치\" 탭",
                "\"출처를 알 수 없는 앱\" 허용",
                "완료! 앱을 실행하세요 🎉",
              ].map((step, i) => (
                <div key={i} className="flex items-start gap-2.5">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand/10 text-[10px] font-bold text-brand">
                    {i + 1}
                  </span>
                  <p className="text-xs text-text-secondary">{step}</p>
                </div>
              ))}
            </div>
          </div>

          {/* iPhone */}
          <div id="download-ios" className="rounded-2xl border border-border-dim bg-surface p-6 text-left">
            <div className="flex items-center gap-3 mb-5">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-text-primary/10">
                <Apple className="h-6 w-6 text-text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-text-primary">iPhone</h3>
                <p className="text-xs text-text-muted">홈 화면에 앱 추가</p>
              </div>
            </div>

            <a
              href="https://fitflow-production-86f2.up.railway.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-text-primary to-text-secondary px-6 py-3.5 text-base font-bold text-surface shadow-lg hover:opacity-90 transition-all hover:scale-[1.02]"
            >
              <Globe className="h-5 w-5" />
              Safari로 열기
            </a>
            <p className="mt-2 text-center text-xs text-text-muted">설치 없이 앱처럼 사용</p>

            <div className="mt-5 space-y-2.5">
              {[
                { text: "위 버튼으로 Safari에서 열기", icon: Globe },
                { text: "하단 공유 버튼 탭", icon: Share },
                { text: "\"홈 화면에 추가\" 선택", icon: Plus },
                { text: "완료! 네이티브 앱처럼 사용 🎉", icon: CheckCircle },
              ].map((step, i) => (
                <div key={i} className="flex items-start gap-2.5">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-text-primary/10 text-[10px] font-bold text-text-primary">
                    {i + 1}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <step.icon className="h-3 w-3 text-text-muted shrink-0" />
                    <p className="text-xs text-text-secondary">{step.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* iPhone PWA benefits */}
        <div className="mx-auto mt-8 max-w-2xl rounded-xl border border-accent/20 bg-accent/5 p-4">
          <p className="text-sm text-accent font-medium mb-2">💡 iPhone에서도 네이티브 앱처럼!</p>
          <p className="text-xs text-text-secondary leading-relaxed">
            FitFlow는 PWA(Progressive Web App)로 제작되어 iPhone에서 홈 화면에 추가하면
            앱스토어 앱과 동일하게 전체화면으로 실행됩니다. 오프라인 지원, 푸시 알림, 빠른 로딩 모두 가능합니다.
          </p>
        </div>

        {/* Trust signals */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-sm text-text-muted">
          <span className="flex items-center gap-1.5">
            <Shield className="h-4 w-4" /> 개인정보 보호
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle className="h-4 w-4" /> 광고 없음
          </span>
          <span className="flex items-center gap-1.5">
            <Star className="h-4 w-4" /> 100% 무료
          </span>
          <span className="flex items-center gap-1.5">
            <Smartphone className="h-4 w-4" /> Android + iPhone
          </span>
        </div>
      </div>
    </section>
  );
}

/* ─── Footer ───────────────────────────────────────── */
function Footer() {
  return (
    <footer className="border-t border-border-dim bg-surface py-10">
      <div className="mx-auto max-w-5xl px-5">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm text-text-muted">
            <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-gradient-to-br from-brand to-brand-light">
              <Dumbbell className="h-3 w-3 text-white" />
            </div>
            <span>&copy; {new Date().getFullYear()} FitFlow. Brown Bioteck Inc.</span>
          </div>
          <div className="flex items-center gap-5 text-sm text-text-muted">
            <a href="/privacy.html" className="hover:text-text-primary transition-colors">개인정보처리방침</a>
            <a href="mailto:fitflow.app@gmail.com" className="hover:text-text-primary transition-colors">문의</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
