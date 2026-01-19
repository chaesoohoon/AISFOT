import { SlideContent } from './types';

// vCard Data for QR Code
const vCardData = `BEGIN:VCARD
VERSION:3.0
N:채;수훈;;;
FN:채수훈
ORG:국제직업전문학교
TITLE:디자인
TEL;TYPE=CELL:010-6274-6860
END:VCARD`;

const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(vCardData)}&bgcolor=ffffff&color=000000&margin=10`;

export const SLIDE_CONTENT: SlideContent[] = [
  {
    id: 1,
    layout: 'finale',
    title: "THE KUKJE CINEMA",
    subtitle: "당신의 감각이 세상의 트렌드가 되는 곳.\nAI 숏폼 크리에이터 마스터 클래스에 오신 것을 환영합니다.",
    mentorComment: "오늘부터 여러분은 관객이 아니라, 이 스크린의 주인공입니다.",
    extraData: { subTitle2: "SCENE #1 : PREMIERE NIGHT" }
  },
  {
    id: 2,
    layout: 'hero',
    title: "THE POWER OF VISUALS",
    subtitle: "평범한 일상이 비즈니스가 되는 시대.\n지금 가장 강력한 화폐는 사람들의 '주의력(Attention)'입니다.",
    highlight: "ATTENTION ECONOMY LEADER",
    mentorComment: "여러분의 아이디어는 편집기를 거쳐 비로소 세상에 존재하는 가치가 됩니다."
  },
  {
    id: 3,
    layout: 'center',
    title: "BEYOND LIMITS",
    subtitle: "우리는 단순히 툴을 배우러 오지 않았습니다.\n우리는 '표현의 자유'를 획득하기 위해 모였습니다.",
    highlight: "THINK DIFFERENT, EDIT BETTER",
    mentorComment: "기술은 도구일 뿐입니다. 중요한 것은 당신이 무엇을 말하고 싶은가입니다."
  },
  {
    id: 4,
    layout: 'center',
    title: "ACT 1: THE DESIGN",
    subtitle: "모든 훌륭한 영상은 단 한 장의 완벽한 레이아웃에서 시작됩니다.\n비주얼의 근본, 시각 디자인을 정복합니다.",
    highlight: "FOUNDATION OF ALL VISUALS",
    mentorComment: "디자인은 재능이 아니라, 시선의 법칙을 배우는 훈련의 결과물입니다."
  },
  {
    id: 5,
    layout: 'grid',
    title: "PHOTOSHOP MASTERY",
    subtitle: "디지털 이미지의 재구성과 예술적 합성",
    items: [
      "디지털 이미지 프로세싱: 픽셀과 해상도의 완벽 이해",
      "Advanced Masking: 경계가 느껴지지 않는 정교한 합성",
      "Cinematic Grading: 영상미를 결정짓는 필터와 보정",
      "Click-bait Thumbnail: 0.1초 만에 시선을 잡는 배치",
      "Adobe Firefly AI: 생성형 채우기를 활용한 무한 배경 확장"
    ],
    mentorComment: "포토샵을 다룬다는 것은 상상의 경계를 현실로 끌어오는 법을 배우는 것입니다."
  },
  {
    id: 6,
    layout: 'grid',
    title: "ILLUSTRATOR VECTOR",
    subtitle: "선명하고 세련된 브랜딩 리소스 제작",
    items: [
      "Vector Graphics: 어떤 크기에서도 깨지지 않는 선명함",
      "Typography Design: 메시지의 성격에 맞는 폰트 설계",
      "Iconography: 복잡한 정보를 한눈에 보여주는 심볼",
      "Brand Identity: 나만의 고유한 엠블럼과 로고 드로잉",
      "Motion Assets: 에프터 이펙트 애니메이션을 위한 레이어 설계"
    ],
    mentorComment: "일러스트레이터는 영상의 '뼈대'를 만드는 가장 견고한 설계도입니다."
  },
  {
    id: 7,
    layout: 'text-left',
    title: "VISUAL LOGIC",
    subtitle: "보는 눈을 바꾸면 만드는 것이 바뀝니다.",
    items: [
      "Composition: 시청자의 시선을 유도하는 3등분 법칙",
      "Color Psychology: 브랜드의 온도를 결정하는 색채 심리학",
      "Visual Hierarchy: 정보의 우선순위를 정하는 대비의 원리",
      "Minimalism: 불필요한 요소를 제거하는 편집의 미학"
    ],
    mentorComment: "전문가처럼 보이는 가장 빠른 길은 기본 디자인 원칙을 지키는 것입니다."
  },
  {
    id: 8,
    layout: 'hero',
    title: "DESIGN IS SOUL",
    subtitle: "편집 기술은 시간이 해결해주지만,\n디자인 감각은 이 교육의 평생 가는 자산이 될 것입니다.",
    highlight: "VISUAL SENSE COMPLETE",
    mentorComment: "탄탄한 기초 디자인이 있어야 화려한 효과가 비로소 빛을 발합니다."
  },
  {
    id: 9,
    layout: 'center',
    title: "ACT 2: AI SYNERGY",
    subtitle: "기술에 압도당할 것인가, 기술을 지배할 것인가.\n생성형 AI는 이제 창작자의 가장 충성스러운 파트너입니다.",
    highlight: "NEXT-GEN CREATIVE WORKFLOW",
    mentorComment: "AI는 당신의 노동을 줄이고, 당신의 상상력을 확장시킵니다."
  },
  {
    id: 10,
    layout: 'grid',
    title: "AI IMAGE & ART",
    subtitle: "상상을 1초 만에 현실로 출력하다",
    items: [
      "Midjourney: 하이엔드 상업 아트워크 생성 전략",
      "Prompt Engineering: 정교한 결과물을 끌어내는 언어 설계",
      "DALL-E 3: 문맥과 유머를 이해하는 이미지 제작",
      "AI Upscaling: 저화질 리소스를 4K 시네마틱 화질로 복원",
      "Style Consistency: 일관된 브랜드 이미지 유지를 위한 학습법"
    ],
    mentorComment: "이제 '그림을 못 그려서' 못 만든다는 핑계는 역사가 되었습니다."
  },
  {
    id: 11,
    layout: 'grid',
    title: "AI AUDIO REVOLUTION",
    subtitle: "청각적 몰입감을 완성하는 인공지능",
    items: [
      "ElevenLabs: 감정이 살아있는 전문 성우급 나레이션",
      "Suno AI: 영상 분위기에 맞춤화된 BGM 작곡 및 생성",
      "Adobe Enhance: 스튜디오 품질로 복원하는 AI 음성 노이즈 제거",
      "Dynamic Sound SFX: 상황에 맞는 효과음 자동 매칭",
      "Multi-language Dubbing: 클릭 한 번으로 글로벌 시장 진출"
    ],
    mentorComment: "소리는 영상의 50%입니다. AI로 그 절반을 완벽하게 선점하세요."
  },
  {
    id: 12,
    layout: 'grid',
    title: "AI VIDEO GENERATION",
    subtitle: "텍스트에서 영상으로의 직접적인 진화",
    items: [
      "Runway Gen-3: 촬영 없이 영화 같은 영상 소스 생성",
      "Luma Dream Machine: 정교한 물리 법칙이 적용된 모션",
      "HeyGen: AI 아바타를 활용한 신뢰감 있는 정보 전달",
      "AI Frame Interpolation: 부드러운 슬로우 모션 구현",
      "In-painting: 영상 속 불필요한 피사체를 AI로 흔적 없이 제거"
    ],
    mentorComment: "카메라 없이도 대작을 만들 수 있는 시대, 당신의 지휘력이 곧 실력입니다."
  },
  {
    id: 13,
    layout: 'list',
    title: "CREATIVE EFFICIENCY",
    subtitle: "AI가 바꾸는 제작 현장의 압도적 생산성",
    items: [
      "ChatGPT: 기획 시간을 90% 단축하는 지능형 대본 작성",
      "Vrew: AI 자동 자막과 빠른 컷 편집의 결합",
      "지루한 단순 반복은 AI에게, 창의적인 고민은 당신에게",
      "1인 프로덕션으로 대형 에이전시급 아웃풋 도출",
      "작업 시간 단축으로 확보하는 진정한 창작의 자유"
    ],
    mentorComment: "AI를 다루는 1명은 과거의 10명 규모 팀보다 강력합니다."
  },
  {
    id: 14,
    layout: 'hero',
    title: "AI IS YOUR WING",
    subtitle: "AI는 당신의 자리를 뺏지 않습니다.\nAI를 다루지 못하는 자가 AI를 다루는 자에게 밀려날 뿐입니다.",
    highlight: "FUTURE-PROOF CREATOR",
    mentorComment: "미래의 크리에이터는 AI를 다루는 디렉터가 될 것입니다."
  },
  {
    id: 15,
    layout: 'center',
    title: "ACT 3: THE MOTION",
    subtitle: "디자인과 AI 소스에 생명력을 불어넣을 시간입니다.\n리듬을 타고, 감정을 흔드는 편집의 마법.",
    highlight: "PREMIERE PRO & AFTER EFFECTS",
    mentorComment: "편집은 단순히 붙이는 것이 아니라, 감동의 시간을 조각하는 것입니다."
  },
  {
    id: 16,
    layout: 'grid',
    title: "PREMIERE PRO CORE",
    subtitle: "실전 영상 편집의 정석과 심화 테크닉",
    items: [
      "9:16 Vertical Optimization: 숏폼에 최적화된 프로젝트 설계",
      "Beat Editing: 음악의 박동과 하나가 되는 리드미컬 컷",
      "Lumetri Color: 영상의 온도와 감정을 조절하는 색보정",
      "Sound Layering: 현장감과 몰입감을 높이는 오디오 믹싱",
      "Dynamic Link: 에프터 이펙트와의 끊김 없는 실시간 협업"
    ],
    mentorComment: "매끄러운 편집은 시청자가 편집된 사실조차 잊게 만들어야 합니다."
  },
  {
    id: 17,
    layout: 'grid',
    title: "MOTION GRAPHICS",
    subtitle: "화면을 압도하는 화려한 시각적 효과",
    items: [
      "Keyframe Logic: 모든 움직임의 기초와 물리 법칙의 적용",
      "Shape Layers: 감각적이고 미니멀한 그래픽 애니메이션",
      "Kinetic Typography: 살아 움직이는 글자로 전달하는 메시지",
      "3D Camera: 평면의 이미지를 입체적인 공간으로 전환",
      "VFX Basic: 파티클과 특수 효과를 통한 시각적 쾌감 극대화"
    ],
    mentorComment: "모션 그래픽은 정적인 이미지에 생동감이라는 영혼을 불어넣는 작업입니다."
  },
  {
    id: 18,
    layout: 'list',
    title: "ALGORITHM SECRET",
    subtitle: "조회수를 폭발시키는 숏폼만의 공식",
    items: [
      "The 3-Second Hook: 시작하자마자 시청자를 결박하는 기법",
      "Looping Story: 무한 반복 시청을 부르는 결말 설계",
      "Micro-Content Strategy: 짧지만 강렬한 내러티브 구조",
      "Viral Patterns: 현재 유행하는 챌린지의 본질 분석",
      "Platform SEO: 유튜브, 틱톡, 릴스 각 플랫폼별 최적화"
    ],
    mentorComment: "아무리 잘 만든 영상도 봐주는 사람이 없으면 의미가 없습니다."
  },
  {
    id: 19,
    layout: 'hero',
    title: "STORY IS EVERYTHING",
    subtitle: "화려한 기술보다 중요한 것은 가슴을 울리는 이야기입니다.\n우리는 기술을 넘어 '마음'을 움직이는 콘텐츠를 만듭니다.",
    highlight: "CONTENT MASTER",
    mentorComment: "편집기가 아니라 당신의 진정성이 컷을 결정하게 하세요."
  },
  {
    id: 20,
    layout: 'center',
    title: "ACT 4: THE PORTFOLIO",
    subtitle: "이제 결과로 당신을 증명해야 할 시간입니다.\n취업과 창업의 문을 열어줄 단 하나의 마스터피스.",
    highlight: "YOUR PRO DEBUT ASSET",
    mentorComment: "수료증은 종이일 뿐이지만, 포트폴리오는 당신의 강력한 증거입니다."
  },
  {
    id: 21,
    layout: 'grid',
    title: "SHOWREEL STRATEGY",
    subtitle: "단 60초 만에 당신의 몸값을 결정하세요",
    items: [
      "Killer Intro: 가장 강력한 작업물을 첫 5초에 배치",
      "Versatility: 광고, 브이로그, 모션 등 다양한 스펙트럼 노출",
      "Personal Branding: 당신만의 독보적인 스타일과 색감 강조",
      "Device Optimization: 모바일 환경에서의 가독성 극대화",
      "Professional Feedback: 디렉터의 1:1 정밀 첨삭과 수정"
    ],
    mentorComment: "완벽함보다 중요한 것은 당신만의 '독창성'입니다."
  },
  {
    id: 22,
    layout: 'list',
    title: "CAREER BLUEPRINT",
    subtitle: "교육 이후 당신이 걷게 될 새로운 길",
    items: [
      "메이저 미디어 에이전시 및 광고 프로덕션 취업",
      "기업 사내 콘텐츠 제작 전담 전문가로의 커리어 전환",
      "독자적인 IP를 가진 파워 크리에이터로의 데뷔",
      "숏폼 전문 프리랜서 편집 디렉터로서의 창업",
      "글로벌 마켓을 타겟으로 한 디지털 노마드 크리에이터"
    ],
    mentorComment: "이 과정은 끝이 아닙니다. 당신의 새로운 인생 1장의 시작입니다."
  },
  {
    id: 23,
    layout: 'hero',
    title: "BECOME THE BRAND",
    subtitle: "남의 영상을 편집해주던 기술자에서,\n스스로 가치를 창조하는 브랜드의 주인이 되십시오.",
    highlight: "LEVEL UP YOUR LIFE",
    mentorComment: "당신의 이름 세 글자가 곧 가장 가치 있는 브랜드가 됩니다."
  },
  {
    id: 24,
    layout: 'center',
    title: "MISSION COMPLETE",
    subtitle: "80일간의 도전, 80개의 마스터피스.\n우리는 실전으로 증명합니다.",
    highlight: "NO MORE EXCUSES",
    mentorComment: "머릿속의 기획은 아이디어일 뿐입니다. 출력된 영상만이 진실입니다."
  },
  {
    id: 25,
    layout: 'profile',
    title: "CREATIVE DIRECTOR",
    subtitle: "CHAE SOO HOON",
    highlight: "리드 강사 / 메인 디렉터",
    items: [
      "[Credits]",
      "現 국제직업전문학교 미디어 콘텐츠 전임",
      "前 SBS아카데미 컴퓨터아트학원 전임",
      "광산구청 브랜딩 BI 제작 프로젝트 참여",
      "[Filmography]",
      "2024 대한민국 김치대전 메인 디자인 디렉팅",
      "2024 양동 통맥축제 비주얼 아이덴티티",
      "2023 해남 미남축제 / 광주MBC 지오마라톤",
      "삼성 디지털프라자 & LG가전 SNS 마케팅 디자인",
      "관공서 및 대기업 프로모션 디자인 다수"
    ],
    mentorComment: "여러분의 잠재력이 폭발하는 그 순간을 끝까지 함께하겠습니다."
  },
  {
    id: 26,
    layout: 'list',
    title: "PREMIUM SUPPORT",
    subtitle: "여러분의 성장에 최적화된 워크스테이션",
    items: [
      "Adobe Creative Cloud 전 제품군 라이선스 배정",
      "RTX 3060급 고사양 그래픽 워크스테이션 지원",
      "1인 1대 배정으로 여유로운 실습 환경 조성",
      "전문 취업 지원 및 이력서 비주얼 컨설팅 제공",
      "수강 기간 내 모든 교육 리소스 무제한 활용"
    ],
    mentorComment: "최고의 도구는 이미 준비되었습니다. 이제 여러분의 상상력만 있으면 됩니다."
  },
  {
    id: 27,
    layout: 'text-left',
    title: "THE PROMISE",
    subtitle: "우리는 최고의 결과를 위해 약속합니다.",
    items: [
      "Time: 09:10 정시 입실 (시간 엄수는 프로의 제1원칙입니다)",
      "Focus: 제작 실습 시간에는 오직 화면과 상상에만 집중하세요",
      "Network: 동료는 경쟁자가 아니라 당신의 미래 인맥입니다",
      "Finish: 아무리 작은 프로젝트라도 반드시 끝까지 완성합니다"
    ],
    mentorComment: "실력은 성실함이라는 토양 위에서만 자라는 나무입니다."
  },
  {
    id: 28,
    layout: 'center',
    title: "THE LOCATION",
    subtitle: "광주광역시 북구 설죽로 (LC타워) 3층",
    highlight: "쾌적한 주차 시설 및 최신식 전용 실습실",
    mentorComment: "최고의 환경이 최고의 작품을 만든다고 믿습니다."
  },
  {
    id: 29,
    layout: 'hero',
    title: "YOUR TIME IS NOW",
    subtitle: "80일간의 여정, 망설임은 기회를 편집할 뿐입니다.\n지금 이 순간, 당신의 액션 버튼을 누르세요.",
    highlight: "3, 2, 1... ACTION!",
    mentorComment: "가장 늦었다고 생각할 때가 가장 빠를 때입니다."
  },
  {
    id: 30,
    layout: 'center',
    title: "ARE YOU READY?",
    subtitle: "세상은 당신의 이야기를 기다리고 있습니다.\n우리는 그 이야기를 가장 아름답게 전해줄 것입니다.",
    highlight: "JOIN THE CREW",
    mentorComment: "두려움은 뒤로하고, 크리에이터의 길로 들어서십시오."
  },
  {
    id: 31,
    layout: 'center',
    title: "ONE MORE THING",
    subtitle: "이 교육은 단순히 기능을 가르치지 않습니다.\n여러분의 삶을 바라보는 프레임을 바꾸어 드릴 것입니다.",
    highlight: "LIFE CHANGING EXPERIENCE",
    mentorComment: "단순한 수강생이 아닌, 저의 동료 크리에이터로 환영합니다."
  },
  {
    id: 32,
    layout: 'finale',
    title: "ACTION & CUT!",
    subtitle: "국제직업전문학교 숏폼 마스터 클래스.\n당신의 찬란한 인생 2막, 엔딩 크레딧이 아닌 오프닝으로.",
    highlight: "010-6274-6860",
    mentorComment: "지금 이 전화를 끊는 순간, 당신의 새로운 커리어가 재생됩니다.",
    extraData: {
        qrCode: qrCodeUrl,
        subTitle2: "KUKJE CREATIVE STUDIO"
    }
  }
];