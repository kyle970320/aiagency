import { useEffect, type CSSProperties, type ReactNode } from "react";
import builderImage from "../../assets/talents/builder.png";
import chatbotImage from "../../assets/talents/chatbot.png";
import crawlerImage from "../../assets/talents/crawler.png";
import dashboardImage from "../../assets/talents/dashboard.png";
import designerImage from "../../assets/talents/designer.png";
import mobileImage from "../../assets/talents/mobile.png";
import HeroSection from "./components/HeroSection";
import ParticleCanvas from "./components/ParticleCanvas";
import ParticleReverseCanvas from "./components/ParticleReverseCanvas";
import "./PageSketchers.css";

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
  label: string;
  mockup: ReactNode;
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
    tags: ["#Flutter", "#푸시알림", "#앱스토어"],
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
      "전달 후 30일간 유지보수",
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
    client: "소담 F&B",
    meta: ["매출 대시보드", "9일"],
    title: "전국 12개 매장의 매출을 한 화면에서.",
    description:
      "POS 데이터를 자동 수집해 점장이 매일 아침 매장별/메뉴별 매출과 재고 회전율을 한눈에 볼 수 있는 운영 대시보드를 만들었습니다.",
    tags: ["대시보드", "실시간", "Slack 알림"],
    label: "/dashboard — analytics view",
    mockup: <WindowMockup />,
  },
  {
    size: "sm",
    client: "루픽 셀렉트",
    meta: ["AI 상담 챗봇"],
    title: "상담 인원 80% 줄인 챗봇.",
    description:
      "자사몰 FAQ, 주문 데이터, 환불 정책을 학습한 챗봇이 1차 응대를 처리합니다.",
    tags: ["LLM", "RAG"],
    label: "/chat — support assistant",
    mockup: <ChatMockup />,
  },
  {
    size: "md",
    client: "스트레치존",
    meta: ["예약 모바일 앱", "14일"],
    title: "동네 필라테스 스튜디오의 첫 앱.",
    description:
      "수업 예약, 회원권 관리, 출석 체크를 하나의 앱으로 묶었습니다. 스토어 등록과 푸시까지 한 번에.",
    tags: ["Flutter", "결제", "예약"],
    label: "iOS/Android — class booking",
    thumbStyle: { background: "#ECECEC" },
    mockup: <MobileMockup />,
  },
  {
    size: "md",
    client: "민들레 사회적협동조합",
    meta: ["모금 랜딩페이지", "4일"],
    title: "2주 만에 1억 모금된 캠페인 페이지.",
    description:
      "스토리텔링 중심 1페이지 사이트와 결제 위젯, 메일 발송 자동화까지 한 번에 셋업했습니다.",
    tags: ["랜딩", "결제", "SEO"],
    label: "landing — fundraising page",
    thumbStyle: { background: "#E8E8E8" },
    mockup: <WindowMockup compact />,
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
      <a href="#" className="brand">
        <span className="b1">페이지</span>
        <span className="b2">스케쳐스</span>
      </a>
      <div className="nav-links">
        <a href="#how">어떻게 쓰나요</a>
        <a href="#talent">재능 둘러보기</a>
        <a href="#about">소개</a>
      </div>
      <div className="nav-right">
        <button className="pill" type="button">
          무료로 시작하기
        </button>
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
          <div className="right">
            <a className="pill ghost" href="#">
              전체 포트폴리오 보기 →
            </a>
          </div>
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
  return (
    <article className={`case size-${caseStudy.size} reveal`}>
      <div className="case-thumb" style={caseStudy.thumbStyle}>
        <div className="placeholder-stripe" />
        {caseStudy.mockup}
        <span className="ph-label">{caseStudy.label}</span>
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

function WindowMockup({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className="case-mock-window"
      style={compact ? { inset: 30 } : undefined}
    >
      <div className="bar">
        <i />
        <i />
        <i />
      </div>
      <div className="body">
        <div
          className="l t"
          style={compact ? { background: "var(--orange)" } : undefined}
        />
        {compact ? (
          <>
            <div className="l l" />
            <div className="l m" />
            <div className="row portfolio-row">
              <div className="cell" />
              <div className="cell accent-cell" />
            </div>
          </>
        ) : (
          <>
            <div className="l m dashboard-line" />
            <div className="row">
              <div className="cell on" />
              <div className="cell" />
              <div className="cell" />
            </div>
            <div className="row">
              <div className="cell" />
              <div className="cell" />
            </div>
            <div className="l o" />
          </>
        )}
      </div>
    </div>
  );
}

function ChatMockup() {
  return (
    <div className="case-mock-chat">
      <div className="msg you">반품 신청 어떻게 해요?</div>
      <div className="msg bot">주문번호 알려주시면 바로 도와드릴게요 🙂</div>
      <div className="msg you">20240412-A91</div>
      <div className="typing">
        <i />
        <i />
        <i />
      </div>
    </div>
  );
}

function MobileMockup() {
  return (
    <div className="case-mock-mobile">
      <div className="screen">
        <div className="nav">
          <i className="on" />
          <i />
          <i />
        </div>
        <div className="card hi" />
        <div className="card" />
        <div className="card" />
      </div>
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
      "페이지 스케쳐스의 엔지니어가 모든 코드를 리뷰하고 손봐요. AI가 빠르게 짜고, 사람이 끝까지 다듬는 방식입니다.",
    ],
    [
      "↗",
      "코드와 디자인 모두 당신 것",
      "전달 직후 깃허브와 디자인 파일을 통째로 이전해 드려요. 이후에 누가 이어가도 부담 없어요.",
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
          <Stat value="240" unit="+" label="진행 중·완료 프로젝트" />
          <Stat value="98" unit="%" label="고객 재의뢰율" />
          <Stat value="1/3" label="기존 외주 대비 비용" />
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
      <button className="price-cta" type="button">
        {plan.cta}
      </button>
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
          <button className="pill" type="button">
            무료로 의뢰서 작성하기 →
          </button>
          <a className="pill ghost" href="#">
            먼저 상담받기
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
            <span className="b1">페이지</span>
            <span className="b2">스케쳐스</span>
          </span>
          <p>
            AI 팀과 사람 엔지니어가 함께 만드는, 빠르고 정직한 외주 에이전시.
          </p>
        </div>
        <FooterColumn
          title="서비스"
          links={[
            ["어떻게 쓰나요", "#how"],
            ["재능 둘러보기", "#talent"],
            ["포트폴리오", "#cases"],
            ["요금", "#pricing"],
          ]}
        />
        <FooterColumn
          title="회사"
          links={[
            ["소개", "#"],
            ["블로그", "#"],
            ["채용", "#"],
            ["언론보도", "#"],
          ]}
        />
        <FooterColumn
          title="연락처"
          links={[
            ["hi@pagesketchers.kr", "mailto:hi@pagesketchers.kr"],
            ["카카오톡 채널", "#"],
            ["평일 10–19시", "#"],
          ]}
        />
      </div>
      <div className="foot-bottom">
        <span>
          © 2026 페이지 스케쳐스 주식회사 · 서울 성동구 성수일로 12 · 사업자
          123-45-67890
        </span>
        <span className="links">
          <a href="#">이용약관</a>
          <a href="#">개인정보처리방침</a>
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
            <a href={href}>{label}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default PageSketchers;
