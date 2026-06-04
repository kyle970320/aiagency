import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import builderImage from "../../assets/talents/builder.png";
import chatbotImage from "../../assets/talents/chatbot.png";
import crawlerImage from "../../assets/talents/crawler.png";
import dashboardImage from "../../assets/talents/dashboard.png";
import designerImage from "../../assets/talents/designer.png";
import mobileImage from "../../assets/talents/mobile.png";
import kioskImage from "../../assets/portfolio/kiosk/kiosk.png";
import kioskWave1 from "../../assets/portfolio/kiosk/kiosk-wave-1.png";
import kioskWave2 from "../../assets/portfolio/kiosk/kiosk-wave-2.png";
import kioskWave3 from "../../assets/portfolio/kiosk/kiosk-wave-3.png";
import contest1 from "../../assets/portfolio/contest/contest-1.png";
import contest2 from "../../assets/portfolio/contest/contest-2.png";
import contest3 from "../../assets/portfolio/contest/contest-3.png";
import contest4 from "../../assets/portfolio/contest/contest-4.png";
import webBuilder1 from "../../assets/portfolio/webBuilder/webBuilder-1.png";
import webBuilder2 from "../../assets/portfolio/webBuilder/webBuilder-2.png";
import webBuilder3 from "../../assets/portfolio/webBuilder/webBuilder-3.png";
import webBuilder4 from "../../assets/portfolio/webBuilder/webBuilder-4.png";
import overnight1 from "../../assets/portfolio/overnight/overnight-1.png";
import overnight2 from "../../assets/portfolio/overnight/overnight-2.png";
import overnight3 from "../../assets/portfolio/overnight/overnight-3.png";
import overnight4 from "../../assets/portfolio/overnight/overnight-4.png";
import overnight5 from "../../assets/portfolio/overnight/overnight-5.png";
import overnight6 from "../../assets/portfolio/overnight/overnight-6.png";
import pageSketchersLogo from "../../assets/page_sketchers_logo.png";
import HeroSection from "./components/HeroSection";
import ParticleCanvas from "./components/ParticleCanvas";
import ParticleReverseCanvas from "./components/ParticleReverseCanvas";
import "./PageSketchers.css";

const kioskWaveFrames = [kioskWave1, kioskWave2, kioskWave3];
const contestWaveFrames = [contest2, contest3, contest4];
const webBuilderWaveFrames = [webBuilder2, webBuilder3, webBuilder4];
const overnightWaveFrames = [
  overnight2,
  overnight3,
  overnight4,
  overnight5,
  overnight6,
];
const requestFormUrl =
  "https://docs.google.com/forms/d/e/1FAIpQLSdwCqDDpZAP6NikaXRagMDjIn2KU0pFBgtd59SpRVmD26KB8Q/viewform?usp=publish-editor";

type Talent = {
  accent: string;
  image: string;
  name: string;
  role: string;
  description: string;
  tags: string[];
  id: string;
};

type CaseStudy = {
  size: "lg" | "md" | "sm";
  client: string;
  meta: string[];
  title: string;
  description: string;
  tags: string[];
  label?: string;
  clickUrl?: string;
  mockup: (isHovered: boolean) => ReactNode;
  thumbStyle?: CSSProperties;
};

type PricePlan = {
  name: string;
  featured?: boolean;
  flag?: string;
  from?: string;
  amount: string;
  unit?: string;
  note: string;
  items: string[];
  cta: string;
};

const talents: Talent[] = [
  {
    accent: "#E8E8E8",
    image: designerImage,
    name: "랜딩페이지 디자이너",
    role: "Landing & Marketing site",
    description: "한 페이지로 끝내는 매끈한 랜딩페이지. 도메인 연결과 SEO까지.",
    tags: ["#반응형", "#Webflow급", "#3일 완성"],
    id: "No. 001 · PGSK",
  },
  {
    accent: "#E4E4E4",
    image: builderImage,
    name: "자동화 빌더",
    role: "Internal Tool · Automation",
    description: "엑셀, 메일, 슬랙으로 새는 시간을 코드 한 번에 정리해 드려요.",
    tags: ["#사내툴", "#스크립트", "#API연동"],
    id: "No. 002 · PGSK",
  },
  {
    accent: "#ECECEC",
    image: chatbotImage,
    name: "챗봇 트레이너",
    role: "AI Customer Assistant",
    description:
      "우리 회사 자료만 학습한 24시간 상담 챗봇. 카카오·웹·인앱 모두 가능.",
    tags: ["#LLM", "#RAG", "#카카오연동"],
    id: "No. 003 · PGSK",
  },
  {
    accent: "#E6E6E6",
    image: dashboardImage,
    name: "대시보드 메이커",
    role: "Analytics & Dashboard",
    description:
      "매출, 트래픽, 운영 지표 — 흩어진 데이터를 한 화면에 모아드려요.",
    tags: ["#실시간", "#리포트", "#Notion연동"],
    id: "No. 004 · PGSK",
  },
  {
    accent: "#E2E2E2",
    image: mobileImage,
    name: "모바일 앱 셰프",
    role: "iOS & Android",
    description:
      "한 번의 의뢰로 iOS·Android 양쪽 빌드. 스토어 등록까지 도와드려요.",
    tags: ["#RN", "#푸시알림", "#앱스토어"],
    id: "No. 005 · PGSK",
  },
  {
    accent: "#EEEEEE",
    image: crawlerImage,
    name: "크롤러 엔지니어",
    role: "Scraping & Data Pipeline",
    description: "필요한 데이터를 정기적으로 모아 정돈된 표로 보내드려요.",
    tags: ["#스케줄러", "#정제", "#CSV/Sheet"],
    id: "No. 006 · PGSK",
  },
];

const pricePlans: PricePlan[] = [
  {
    name: "라이트",
    from: "FROM",
    amount: "30",
    unit: "만원~",
    note: "랜딩페이지·간단 자동화 / 평균 3–5일",
    items: [
      "1페이지 랜딩 사이트 / 도메인 연결",
      "간단한 자동화 스크립트 1건",
      "모바일 반응형 / SEO 기본 셋업",
      "전달 후 7일간 무상 수정",
      "전달 후 50일간 유지보수",
    ],
    cta: "의뢰 시작",
  },
  {
    name: "스탠다드",
    featured: true,
    flag: "인기",
    from: "FROM",
    amount: "150",
    unit: "만원~",
    note: "웹앱·대시보드·챗봇 / 평균 7–14일",
    items: [
      "로그인이 있는 풀스택 웹앱",
      "실시간 데이터 대시보드",
      "AI 챗봇 / 사내 자동화 도구",
      "스테이징 환경 + 배포 자동화",
      "전달 후 100일간 유지보수",
    ],
    cta: "의뢰 시작",
  },
  {
    name: "프로",
    amount: "별도 상담",
    note: "SaaS·모바일 앱·AI 풀스택 / 2주 이상",
    items: [
      "SaaS 프로덕트 / 모바일 앱",
      "RAG·에이전트 등 고급 AI 통합",
      "전담 PM + 엔지니어 2명 이상",
      "주간 데모 미팅",
      "월 단위 유지보수 계약 가능",
    ],
    cta: "상담 신청",
  },
];

const faqs = [
  {
    question: "AI만 쓰면 품질이 정말 괜찮을까요?",
    answer:
      "페이지 스케쳐스는 AI 단독으로 끝내지 않아요. AI가 빠른 1차 결과를 만들고, 사람 엔지니어가 모든 코드와 디자인을 검수·수정합니다. 결과물의 품질 기준은 일반 외주 회사와 동일하거나 그 이상이에요.",
  },
  {
    question: "완성된 코드는 누가 소유하나요?",
    answer:
      "100% 의뢰하신 분의 것입니다. 전달과 동시에 깃허브 저장소와 디자인 파일 전체를 이전해드려요. 페이지 스케쳐스는 사용권을 가지지 않습니다.",
  },
  {
    question: "의뢰서를 어떻게 쓰는지 모르겠어요.",
    answer:
      '"이런 게 있으면 좋겠다" 정도면 충분해요. 첨부 파일, 음성 메모, 손그림도 환영합니다. 정리는 페이지 스케쳐스 팀이 해드리고, 시작 전에 한 번 더 함께 다듬는 시간을 가집니다.',
  },
  {
    question: "유지보수도 맡길 수 있나요?",
    answer:
      "스탠다드 플랜은 전달 후 30일, 프로 플랜은 월 단위 유지보수 계약이 가능합니다. 라이트 플랜은 7일 무상 수정 후, 필요 시 시간 단위로 별도 청구합니다.",
  },
  {
    question: "중간에 요구사항이 바뀌면요?",
    answer:
      "초기 합의 범위 안의 변경은 추가 비용 없이 반영합니다. 범위를 벗어나는 변경은 그 자리에서 견적을 다시 드리고, 동의하신 만큼만 진행합니다.",
  },
  {
    question: "환불 정책이 어떻게 되나요?",
    answer:
      "1차 산출물 확인 후 합의에 이르지 못한 경우, 착수금의 100%를 환불해드립니다. 진행 중인 작업은 작업률에 따라 정산합니다.",
  },
];

const cases: CaseStudy[] = [
  {
    size: "lg",
    client: "SK AX",
    meta: ["카지노 키오스크 운영", "연간 SM 계약"],
    title: "SK AX와 연간 계약까지",
    description:
      "설립 6개월, 5명짜리 팀이 카지노 워커힐 키오스크 운영 이슈를 맡아 작은 대응과 꾸준한 리포트로 신뢰를 쌓았고, 결국 SK AX의 연간 SM 계약으로 이어졌습니다.",
    tags: ["SM 운영", "온콜 대응", "정기 리포트"],
    clickUrl: "https://data-sketchers.com/blog/sk-ax-contract",
    mockup: (isHovered) => (
      <ImageMockup
        src={kioskImage}
        alt="카지노 키오스크 화면"
        waveFrames={kioskWaveFrames}
        isHovered={isHovered}
      />
    ),
  },
  {
    size: "sm",
    client: "비즈니스",
    meta: ["예비 창업 패키지", "초기 창업 패키지"],
    title: "예비 창업자에서 딥테크 창업자로",
    description:
      "예비 창업 패키지로 아이디어를 검증하고, 초기 창업 패키지로 기술 PoC와 사업화 전략을 구체화해 딥테크 창업의 출발점을 만들었습니다.",
    tags: ["LLM", "RAG"],
    clickUrl: "https://data-sketchers.com/about#history",
    mockup: (isHovered) => (
      <ImageMockup
        src={contest1}
        alt="예비 창업자에서 딥테크 창업자로 이어지는 포트폴리오 이미지"
        waveFrames={contestWaveFrames}
        isHovered={isHovered}
      />
    ),
  },
  {
    size: "md",
    client: "데이터 스케쳐스",
    meta: ["D-SKET"],
    title: "누구나 쉽게 접근하는 나만의 웹사이트",
    description:
      "굳이 돈 쓰시지 않아도 간단한 웹사이트 정도는 바로 만드실 수 있어요",
    tags: ["웹사이트", "결제", "공유"],
    thumbStyle: { background: "#ECECEC" },
    mockup: (isHovered) => (
      <ImageMockup
        src={webBuilder1}
        alt="웹 빌더 포트폴리오 이미지"
        waveFrames={webBuilderWaveFrames}
        isHovered={isHovered}
      />
    ),
  },
  {
    size: "md",
    client: "청년창업마루",
    meta: ["오버나이트"],
    title: "원터치로 불편함을 해소한 어플 - 오버나이트",
    description:
      "매일매일 작성해야 하는 불편한 구글 폼을 원터치로 해결했습니다",
    tags: ["어플", "웹앱", "구글폼 연동"],
    thumbStyle: { background: "#E8E8E8" },
    clickUrl: "https://data-sketchers.com/blog/overtime-management-system",
    mockup: (isHovered) => (
      <ImageMockup
        src={overnight1}
        alt="오버나이트 이미지"
        waveFrames={overnightWaveFrames}
        frameInterval={30}
        isHovered={isHovered}
      />
    ),
  },
];

function PageSketchers() {
  usePageInteractions();

  return (
    <>
      <Nav />
      <Hero />
      <HowItWorks />
      <TalentSection />
      <CasesSection />
      <WhySection />
      <PricingSection />
      <FaqSection />
      <FinalCta />
      <Footer />
    </>
  );
}

function usePageInteractions() {
  useEffect(() => {
    const nav = document.getElementById("nav");
    const onScroll = () => {
      if (!nav) return;
      nav.classList.toggle("scrolled", window.scrollY > 24);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    let revealTimer: number | undefined;
    let observer: IntersectionObserver | undefined;

    if ("IntersectionObserver" in window) {
      document.documentElement.classList.add("js-anim");
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("in");
              observer?.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
      );

      document
        .querySelectorAll(".reveal")
        .forEach((element) => observer?.observe(element));
      revealTimer = window.setTimeout(() => {
        document
          .querySelectorAll(".reveal:not(.in)")
          .forEach((element) => element.classList.add("in"));
      }, 2000);
    }

    const anchorRemovers = Array.from(
      document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')
    ).map((anchor) => {
      const handler = (event: MouseEvent) => {
        const href = anchor.getAttribute("href");
        if (!href || href.length <= 1) return;

        const target = document.querySelector(href);
        if (!target) return;

        event.preventDefault();
        const y = target.getBoundingClientRect().top + window.scrollY - 20;
        window.scrollTo({ top: y, behavior: "smooth" });
      };

      anchor.addEventListener("click", handler);
      return () => anchor.removeEventListener("click", handler);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer?.disconnect();
      if (revealTimer) window.clearTimeout(revealTimer);
      anchorRemovers.forEach((remove) => remove());
      document.documentElement.classList.remove("js-anim");
    };
  }, []);
}

function Nav() {
  return (
    <nav className="nav" id="nav">
      <span className="brand">
        <img src={pageSketchersLogo} alt="페이지 스케쳐스" />
      </span>
      <div className="nav-links">
        <a href="#how">어떻게 쓰나요</a>
        <a href="#talent">동료 둘러보기</a>
        <a href="#pricing">요금</a>
      </div>
      <div className="nav-right">
        <a
          className="pill"
          href={requestFormUrl}
          target="_blank"
          rel="noreferrer"
        >
          의뢰하기
        </a>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <header className="hero" data-screen-label="01 Hero">
      <ParticleCanvas theme="light" density={220} particlesScale={0.9} />
      <HeroSection />
      <div className="scroll-hint">
        <span>SCROLL</span>
        <span className="line" />
      </div>
    </header>
  );
}

function HowItWorks() {
  return (
    <section id="how" data-screen-label="02 How it works">
      <div className="wrap">
        <div className="section-head reveal">
          <span className="eyebrow">How it works</span>
          <h2 className="section-title">
            아이디어만 있으면,
            <br />
            일주일 안에 손에 잡혀요.
          </h2>
          <p className="section-lead">
            페이지 스케쳐스는 어려운 기획서나 개발 지식이 없어도, 만들고 싶은 걸
            말하기만 하면 동작하는 제품으로 돌려드려요. 모든 과정에 사람이
            함께해요.
          </p>
        </div>

        <div className="steps">
          <StepCard
            number="STEP 01"
            title="의뢰서, 편하게 적어주세요"
            description="메모장, 노션 링크, 음성 녹음, 손 그림 — 무엇이든 좋아요. 전공자가 아니어도 괜찮아요. 5분이면 충분합니다."
          >
            <DocIllustration />
          </StepCard>
          <StepCard
            number="STEP 02"
            title="AI 팀이 24시간 안에 설계"
            description="페이지 스케쳐스의 AI가 기획·디자인·개발을 동시에 돌려, 다음 날이면 클릭 가능한 1차 프로토타입을 받아보실 수 있어요."
          >
            <AiIllustration />
          </StepCard>
          <StepCard
            number="STEP 03"
            title="사람이 다듬어 전달"
            description="페이지 스케쳐스 엔지니어가 함께 리뷰하고, 디테일을 끝까지 끌어올려요. 코드까지 100% 통째로 드립니다."
          >
            <DeliverIllustration />
          </StepCard>
        </div>
      </div>
    </section>
  );
}

function StepCard({
  number,
  title,
  description,
  children,
}: {
  number: string;
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <article className="step-card reveal">
      <span className="step-num">{number}</span>
      <div className="step-illust">{children}</div>
      <h3 className="step-title">{title}</h3>
      <p className="step-desc">{description}</p>
    </article>
  );
}

function DocIllustration() {
  return (
    <div className="illust-doc">
      <div className="ln l" />
      <div className="ln m" />
      <div className="ln s" />
      <div className="ln l" />
      <div className="ln m" />
      <div className="cursor" />
    </div>
  );
}

function AiIllustration() {
  return (
    <div className="illust-ai">
      <span className="ring">
        <span className="dot d1" />
        <span className="dot d2" />
        <span className="dot d3" />
      </span>
      <span className="ring r2" />
      <span className="core">AI</span>
    </div>
  );
}

function DeliverIllustration() {
  return (
    <div className="illust-deliver">
      <div className="box" />
      <div className="check">✓</div>
    </div>
  );
}

function TalentSection() {
  return (
    <section id="talent" data-screen-label="03 Talent">
      <div className="wrap">
        <div className="section-head row reveal">
          <div>
            <span className="eyebrow">Browse Talent</span>
            <h2 className="section-title">
              이런 재능들이
              <br />
              모여 있어요
            </h2>
          </div>
          <div className="right">
            <p className="section-lead talent-lead">
              각 명찰의 AI 동료가 당신의 프로젝트에 곧장 투입돼요. 카테고리는
              계속 늘어납니다.
            </p>
          </div>
        </div>

        <div className="talent-grid">
          {talents.map((talent) => (
            <TalentCard key={talent.id} talent={talent} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TalentCard({ talent }: { talent: Talent }) {
  return (
    <div className="talent-card reveal">
      <span className="strap" />
      <span className="clip" />
      <div className="badge">
        <div
          className="badge-photo"
          style={{ "--accent": talent.accent } as CSSProperties}
        >
          <img src={talent.image} alt={`${talent.name} 이미지`} />
        </div>
        <h3 className="badge-name">{talent.name}</h3>
        <p className="badge-role">{talent.role}</p>
        <p className="badge-desc">{talent.description}</p>
        <div className="badge-tags">
          {talent.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <span className="badge-id">{talent.id}</span>
      </div>
    </div>
  );
}

function CasesSection() {
  return (
    <section id="cases" data-screen-label="04 Cases">
      <div className="wrap">
        <div className="section-head row reveal">
          <div>
            <span className="eyebrow">Recent Work</span>
            <h2 className="section-title">
              최근 페이지 스케쳐스가
              <br />
              만든 것들
            </h2>
          </div>
          {/* <div className="right">
            <a className="pill ghost" href="#">
              전체 포트폴리오 보기 →
            </a>
          </div> */}
        </div>

        <div className="case-grid">
          {cases.map((caseStudy) => (
            <CaseCard key={caseStudy.title} caseStudy={caseStudy} />
          ))}
        </div>
      </div>
    </section>
  );
}

function CaseCard({ caseStudy }: { caseStudy: CaseStudy }) {
  const [isHovered, setIsHovered] = useState(false);
  const isClickable = Boolean(caseStudy.clickUrl);

  const openClickUrl = () => {
    if (!caseStudy.clickUrl) return;
    window.open(caseStudy.clickUrl, "_blank", "noopener,noreferrer");
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (!caseStudy.clickUrl || (event.key !== "Enter" && event.key !== " ")) {
      return;
    }
    event.preventDefault();
    openClickUrl();
  };

  return (
    <article
      className={`case size-${caseStudy.size} reveal${
        isClickable ? " is-clickable" : ""
      }`}
      onClick={openClickUrl}
      onKeyDown={handleKeyDown}
      onPointerEnter={() => setIsHovered(true)}
      onPointerLeave={() => setIsHovered(false)}
      role={isClickable ? "link" : undefined}
      tabIndex={isClickable ? 0 : undefined}
    >
      <div className="case-thumb" style={caseStudy.thumbStyle}>
        <div className="placeholder-stripe" />
        {caseStudy.mockup(isHovered)}
        {caseStudy.label && <span className="ph-label">{caseStudy.label}</span>}
      </div>
      <div className="case-meta">
        <span className="client">{caseStudy.client}</span>
        {caseStudy.meta.map((item) => (
          <span className="meta-fragment" key={item}>
            <span className="dot" />
            <span>{item}</span>
          </span>
        ))}
      </div>
      <h3 className="case-title">{caseStudy.title}</h3>
      <p className="case-desc">{caseStudy.description}</p>
      <div className="case-tags">
        {caseStudy.tags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
    </article>
  );
}

function ImageMockup({
  src,
  alt,
  waveFrames,
  frameInterval = 45,
  isHovered = false,
}: {
  src: string;
  alt: string;
  waveFrames?: string[];
  frameInterval?: number;
  isHovered?: boolean;
}) {
  const [activeFrame, setActiveFrame] = useState(-1);
  const hasPlayedRef = useRef(false);
  const waveTimersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      waveTimersRef.current.forEach((timer) => window.clearTimeout(timer));
    };
  }, []);

  const setFrame = (frame: number) => {
    setActiveFrame(frame);
  };

  const clearWaveTimers = () => {
    waveTimersRef.current.forEach((timer) => window.clearTimeout(timer));
    waveTimersRef.current = [];
  };

  useEffect(() => {
    if (!waveFrames) return;
    clearWaveTimers();

    if (!isHovered) {
      if (!hasPlayedRef.current) return;

      const frames = waveFrames.map((_, index) => index).reverse();
      frames.forEach((frame, index) => {
        waveTimersRef.current.push(
          window.setTimeout(() => setFrame(frame), index * frameInterval)
        );
      });
      waveTimersRef.current.push(
        window.setTimeout(() => setFrame(-1), frames.length * frameInterval)
      );
      return;
    }

    hasPlayedRef.current = true;
    waveFrames.forEach((_, index) => {
      waveTimersRef.current.push(
        window.setTimeout(() => setFrame(index), index * frameInterval)
      );
    });
  }, [frameInterval, isHovered, waveFrames]);

  return (
    <div
      className={`case-mock-image${waveFrames ? " has-wave" : ""}${
        activeFrame >= 0 ? " is-animating" : ""
      }`}
    >
      <img className="mock-image-frame base-frame" src={src} alt={alt} />
      {waveFrames?.map((frame, index) => (
        <img
          aria-hidden="true"
          alt=""
          className={`mock-image-frame wave-frame${
            activeFrame === index ? " is-active" : ""
          }`}
          key={frame}
          src={frame}
        />
      ))}
    </div>
  );
}

function WhySection() {
  const cells = [
    [
      "⚡",
      "7일이면 손에 잡힙니다",
      "기획 한 달, 디자인 한 달, 개발 두 달 — 이제 그만. AI 팀이 동시에 돌려 1차 결과를 일주일 안에 보여드려요.",
    ],
    [
      "✓",
      "사람이 모든 줄을 검수합니다",
      "페이지 스케쳐스의 엔지니어가 직접 리뷰해요. AI만 믿지 않고, 사람이 끝까지 다듬는 방식입니다.",
    ],
    [
      "↗",
      "코드와 디자인 모두 당신 것",
      "전달 직후 모든 파일을 통째로 이전해 드려요. 이후에 누가 이어가도 부담 없어요.",
    ],
    [
      "₩",
      "고정 금액제, 숨은 비용 없음",
      "의뢰 단계에서 합의한 금액 그대로. 추가 요구는 따로 견적, 안 하면 0원. 정직하게 적는 청구서.",
    ],
  ];

  return (
    <section id="why" data-screen-label="05 Why us">
      <div className="wrap">
        <div className="section-head reveal">
          <span className="eyebrow">Why 페이지 스케쳐스</span>
          <h2 className="section-title">
            왜 다들 외주를
            <br />
            페이지 스케쳐스로 옮길까요?
          </h2>
          <p className="section-lead">
            속도는 AI, 신뢰는 사람이라는 새로운 방식. 가격은 절반, 결과는 두
            배의 만족도.
          </p>
        </div>

        <div className="stats reveal">
          <Stat value="7.4" unit="일" label="평균 1차 산출물 전달" />
          <Stat value="1 / N" label="기존 외주 대비 비용" />
        </div>

        <div className="why-grid reveal">
          {cells.map(([icon, title, description]) => (
            <div className="why-cell" key={title}>
              <div className="why-icon">{icon}</div>
              <h3 className="why-h">{title}</h3>
              <p className="why-p">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stat({
  value,
  unit,
  label,
}: {
  value: string;
  unit?: string;
  label: string;
}) {
  return (
    <div className="stat">
      <div className="num">
        {value}
        {unit && <span className="unit">{unit}</span>}
      </div>
      <div className="label">{label}</div>
    </div>
  );
}

function PricingSection() {
  return (
    <section id="pricing" data-screen-label="06 Pricing">
      <div className="wrap">
        <div className="section-head reveal center-head">
          <span className="eyebrow">Pricing</span>
          <h2 className="section-title">
            규모에 맞춰
            <br />세 가지로 준비했어요
          </h2>
          <p className="section-lead">
            고정 금액제예요. 추가 요구가 없으면 추가 금액도 없습니다. 첫
            의뢰서는 무료로 봐드려요.
          </p>
        </div>

        <div className="price-grid">
          {pricePlans.map((plan) => (
            <PriceCard key={plan.name} plan={plan} />
          ))}
        </div>
      </div>
    </section>
  );
}

function PriceCard({ plan }: { plan: PricePlan }) {
  return (
    <div className={`price-card reveal${plan.featured ? " feat" : ""}`}>
      <div className="price-tier">
        <h3>{plan.name}</h3>
        {plan.flag && <span className="price-flag">{plan.flag}</span>}
      </div>
      <div className="price-amount">
        {plan.from && <span className="from">{plan.from}</span>}
        <span className="big">{plan.amount}</span>
        {plan.unit && <span className="unit">{plan.unit}</span>}
      </div>
      <p className="price-mute">{plan.note}</p>
      <ul>
        {plan.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      {plan.cta === "의뢰 시작" ? (
        <a
          className="price-cta"
          href={requestFormUrl}
          target="_blank"
          rel="noreferrer"
        >
          {plan.cta}
        </a>
      ) : (
        <a className="price-cta" href="mailto:mk.park@data-sketchers.com">
          {plan.cta}
        </a>
      )}
    </div>
  );
}

function FaqSection() {
  return (
    <section id="faq" data-screen-label="07 FAQ">
      <div className="wrap">
        <div className="reveal">
          <span className="eyebrow">FAQ</span>
          <h2 className="section-title faq-title">
            먼저 받는
            <br />
            질문들
          </h2>
          <p className="section-lead">
            여기에 없는 질문은 채팅으로 편하게 물어봐주세요.
          </p>
        </div>

        <div className="faq-list reveal">
          {faqs.map((faq) => (
            <details className="faq-item" key={faq.question}>
              <summary className="faq-q">
                <span>{faq.question}</span>
                <span className="plus" />
              </summary>
              <div className="faq-a">{faq.answer}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section id="cta">
      <div className="cta-box reveal">
        <ParticleReverseCanvas
          theme="dark"
          density={220}
          particlesScale={0.9}
        />
        <div>
          <h2>
            이번 주에
            <br />
            시작해볼까요?
          </h2>
          <p className="cta-sub">
            의뢰서 작성은 5분이면 끝나요. 첫 미팅은 무료고, 결정하는 건 그
            다음입니다.
          </p>
        </div>
        <div className="cta-actions">
          <a
            className="pill"
            href={requestFormUrl}
            target="_blank"
            rel="noreferrer"
          >
            무료로 의뢰서 작성하기 →
          </a>
          <a className="pill ghost" href="mailto:mk.park@data-sketchers.com">
            이메일로 먼저 상담받기
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <div className="foot">
        <div className="col brand-col">
          <span className="brand">
            <img src={pageSketchersLogo} alt="페이지 스케쳐스" />
          </span>
          <p>
            AI 팀과 사람 엔지니어가 함께 만드는, 빠르고 정직한 외주 에이전시.
          </p>
        </div>
        <FooterColumn
          title="서비스"
          links={[
            ["어떻게 쓰나요", "#how"],
            ["동료 둘러보기", "#talent"],
            ["포트폴리오", "#cases"],
            ["요금", "#pricing"],
          ]}
        />
        <FooterColumn
          title="회사"
          links={[
            ["소개", "https://data-sketchers.com/about"],
            ["블로그", "https://data-sketchers.com/blog"],
            ["고객사", "https://data-sketchers.com/clients"],
            ["제품군", "https://data-sketchers.com/products/webbuilder"],
          ]}
        />
        <FooterColumn
          title="연락처"
          links={[
            ["mk.park@data-sketchers.com", "mailto:mk.park@data-sketchers.com"],
          ]}
        />
      </div>
      <div className="foot-bottom">
        <span>
          © 2026 데이터 스케쳐스 주식회사 · 서울 성동구 성수일로 12 · 사업자
          349-81-03411
        </span>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: [string, string][];
}) {
  return (
    <div className="col">
      <h4>{title}</h4>
      <ul>
        {links.map(([label, href]) => (
          <li key={label}>
            <a href={href} target="_blank">
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default PageSketchers;
