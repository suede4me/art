import React, { useEffect, useMemo, useState } from 'https://esm.sh/react@19.1.0';
import { AnimatePresence, motion } from 'https://esm.sh/framer-motion@12.6.2';
import htm from 'https://esm.sh/htm@3.1.1';

const html = htm.bind(React.createElement);
const m = motion;

const slideVariants = {
  enter: (direction) => ({ opacity: 0, x: direction > 0 ? 56 : -56, y: 20 }),
  center: { opacity: 1, x: 0, y: 0 },
  exit: (direction) => ({ opacity: 0, x: direction > 0 ? -56 : 56, y: -20 }),
};

const staggerWrap = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
};

const iconMap = {
  search: '⌕', phone: '◫', sound: '◉', group: '◎', speak: '✦', target: '✓',
  body: '◌', scene: '▣', walk: '→', sit: '∪', rise: '↑', wave: '〰',
  door: '⊣', lift: '⬒', hold: '⌂', frame: '□', slow: '◔', short: '▭',
  demo: '▶', mic: '⏺', learn: '✧', next: '➜',
};

function SlideLayout({ children }) {
  return html`<div className="h-full">${children}</div>`;
}

function IconBubble({ icon, tone = 'coral', small = false }) {
  const tones = {
    coral: 'bg-coral/15 text-coral border-coral/30',
    mint: 'bg-mint/15 text-mint border-mint/30',
  };
  return html`<span className=${`inline-flex ${small ? 'h-10 w-10 text-base' : 'h-14 w-14 text-2xl'} items-center justify-center rounded-2xl border ${tones[tone]} font-semibold`}>${iconMap[icon] ?? '•'}</span>`;
}

function GlowOrb({ className }) {
  return html`<div className=${`pointer-events-none absolute rounded-full blur-3xl ${className}`}></div>`;
}

function NavButton({ label, onClick, primary = false }) {
  return html`<button type="button" onClick=${onClick} className=${`rounded-full px-5 py-3 text-lg font-medium transition ${primary ? 'bg-white text-slate-950 hover:bg-slate-200' : 'border border-white/10 bg-white/5 text-white hover:bg-white/10'}`}>${label}</button>`;
}

function GraphicPanel({ children }) {
  return html`<${m.div} variants=${fadeUp} className="relative rounded-[2rem] border border-white/10 bg-gradient-to-b from-white/10 to-white/5 p-6 shadow-glow">${children}</${m.div}>`;
}

function PhoneFrame({ children, recLabel = 'REC' }) {
  return html`
    <div className="mx-auto w-full max-w-[23rem] rounded-[3rem] border border-white/10 bg-slate-950 p-3 shadow-glow">
      <div className="mb-3 flex items-center justify-between rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300">
        <span className="flex items-center gap-2"><span className="h-2.5 w-2.5 animate-pulse rounded-full bg-coral"></span> ${recLabel}</span>
        <span>16:9</span>
      </div>
      <div className="h-[31rem] rounded-[2.4rem] border border-white/10 bg-slate-900 p-4">${children}</div>
    </div>`;
}

function Waveform({ bars = 20, accent = 'bg-coral', tall = false }) {
  return html`<div className="flex h-20 items-end justify-between gap-1">${Array.from({ length: bars }).map((_, idx) => {
    const height = [28, 52, 38, 64, 44, 70, 34][idx % 7];
    return html`<${m.span}
      key=${idx}
      className=${`block w-full rounded-full ${accent}`}
      animate=${{ height: tall ? [height, height + 24, height] : [height, height + 10, height] }}
      transition=${{ duration: 1.6, delay: idx * 0.04, repeat: Infinity, ease: 'easeInOut' }}
      style=${{ height, opacity: 0.9 }}
    />`;
  })}</div>`;
}

function ChecklistItem({ text, icon = 'target' }) {
  return html`<${m.div} variants=${fadeUp} className="flex items-start gap-4 rounded-3xl border border-white/10 bg-white/5 px-5 py-4 shadow-glow"><${IconBubble} icon=${icon} tone="mint" small /><p className="text-xl leading-relaxed text-white md:text-2xl">${text}</p></${m.div}>`;
}
function StepCard({ index, label, icon }) {
  return html`<${m.div} variants=${fadeUp} className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-glow"><div className="mb-4 flex items-center justify-between"><${IconBubble} icon=${icon} tone=${index % 2 === 0 ? 'mint' : 'coral'} /><span className="text-slate-500">${`0${index}`}</span></div><p className="text-2xl font-semibold leading-snug text-white">${label}</p></${m.div}>`;
}
function SelectCard({ label, icon }) {
  return html`<${m.div} variants=${fadeUp} className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/10 to-white/5 p-5 shadow-glow transition hover:border-mint/30 hover:bg-white/10"><div className="mb-6 flex items-center justify-between"><${IconBubble} icon=${icon} /><span className="rounded-full border border-white/10 px-3 py-1 text-sm text-slate-400">선택 가능</span></div><p className="text-2xl font-semibold text-white">${label}</p></${m.div}>`;
}
function QuestionCard({ question }) {
  return html`<${m.div} variants=${fadeUp} className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-glow"><div className="mb-4 flex items-center gap-3 text-coral"><${IconBubble} icon="sound" tone="coral" small /><span className="text-sm uppercase tracking-[0.25em]">question</span></div><p className="text-2xl font-semibold leading-snug text-white">${question}</p></${m.div}>`;
}
function SimpleCard({ title, icon }) {
  return html`<${m.div} variants=${fadeUp} className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-glow"><div className="mb-4"><${IconBubble} icon=${icon} tone="coral" /></div><p className="text-2xl font-semibold text-white">${title}</p></${m.div}>`;
}
function AchievementCard({ text }) {
  return html`<${m.div} variants=${fadeUp} className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/10 to-white/5 p-6 shadow-glow"><div className="mb-5 flex items-center justify-between"><${IconBubble} icon="learn" tone="mint" /><span className="rounded-full border border-mint/30 bg-mint/10 px-3 py-1 text-sm text-mint">오늘의 성취</span></div><p className="text-2xl font-semibold leading-snug text-white">${text}</p></${m.div}>`;
}

const slides = [
  {
    title: '스마트폰 영화제작 프로그램', subtitle: '2차시. 첫 촬영과 소리 인식', description: '내가 자주 하는 행동을 찍고 움직일 때 들리는 소리를 들어봅니다',
    render: () => html`<div className="flex h-full flex-col items-center justify-center text-center"><${GlowOrb} className="left-[14%] top-[18%] h-48 w-48 bg-coral/20" /><${GlowOrb} className="bottom-[18%] right-[12%] h-56 w-56 bg-mint/15" /><${m.div} variants=${fadeUp} className="mb-8 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm text-slate-200 shadow-glow backdrop-blur"><span className="h-2.5 w-2.5 animate-pulse rounded-full bg-coral"></span>REC · CINEMATIC CLASS PRESENTATION</${m.div}><${m.h1} variants=${fadeUp} className="max-w-5xl text-5xl font-semibold leading-tight tracking-tight text-white md:text-7xl">스마트폰 영화제작 프로그램</${m.h1}><${m.p} variants=${fadeUp} className="mt-5 text-2xl font-medium text-mint md:text-3xl">2차시. 첫 촬영과 소리 인식</${m.p}><${m.p} variants=${fadeUp} className="mt-6 max-w-3xl text-lg leading-relaxed text-slate-300 md:text-2xl">내가 자주 하는 행동을 찍고 움직일 때 들리는 소리를 들어봅니다</${m.p}><${m.div} variants=${fadeUp} className="mt-14 w-full max-w-3xl rounded-3xl border border-white/10 bg-white/5 px-6 py-5 shadow-glow backdrop-blur"><${Waveform} bars=${28} accent="bg-coral" /></${m.div}></div>`,
  },
  {
    title: '오늘은 이렇게 해봐요', subtitle: '활동 순서를 한눈에 보고 차근차근 따라갑니다',
    render: () => html`<div className="grid gap-5 md:grid-cols-5">${[['내가 자주 하는 행동 찾기','search'],['스마트폰으로 짧게 찍기','phone'],['소리 들어보기','sound'],['함께 영상 보기','group'],['느낌 말하기','speak']].map(([label, icon], index) => html`<${StepCard} key=${label} index=${index + 1} label=${label} icon=${icon} />`)}</div>`,
  },
  {
    title: '오늘의 목표', subtitle: '짧고 분명한 목표를 알고 시작해요',
    render: () => html`<div className="grid items-center gap-8 md:grid-cols-[1.1fr_0.9fr]"><div className="space-y-4">${['스마트폰으로 내 행동을 찍어봐요','움직일 때 나는 소리를 들어봐요','내 몸의 움직임을 영상으로 봐요','행동과 소리가 함께 장면이 될 수 있다는 것을 알아봐요'].map((item) => html`<${ChecklistItem} key=${item} text=${item} />`)}</div><${GraphicPanel}><div className="space-y-4">${[['행동','body'],['소리','sound'],['장면','scene']].map(([label, icon]) => html`<div key=${label} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-5 py-4"><div className="flex items-center gap-4"><${IconBubble} icon=${icon} /><span className="text-xl font-medium text-white">${label}</span></div><span className="text-mint">연결되기</span></div>`)}</div></${GraphicPanel}></div>`,
  },
  {
    title: '어떤 행동을 찍어볼까요?', subtitle: '편안하게 할 수 있는 행동을 하나 골라봅니다', description: '내가 고른 행동: __________',
    render: () => html`<div className="space-y-7"><div className="grid gap-4 md:grid-cols-3">${[['걷기','walk'],['앉기','sit'],['일어나기','rise'],['손 흔들기','wave'],['문 열기','door'],['물건 들기','lift']].map(([label, icon]) => html`<${SelectCard} key=${label} label=${label} icon=${icon} />`)}</div><div className="rounded-3xl border border-dashed border-white/20 bg-white/5 px-6 py-5 text-2xl text-slate-200 shadow-glow">내가 고른 행동: <span className="text-mint">__________</span></div></div>`,
  },
  {
    title: '촬영하기 전에 기억해요', subtitle: '잘 찍는 것보다 먼저 해보는 것이 중요해요',
    render: () => html`<div className="grid items-center gap-8 md:grid-cols-[0.95fr_1.05fr]"><${GraphicPanel}><${PhoneFrame} recLabel="준비 완료"><div className="flex h-full flex-col justify-between rounded-[2rem] bg-gradient-to-b from-slate-800 to-slate-900 p-5"><div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-slate-300">두 손으로 잡기</div><div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-slate-300">몸이 잘 보이게 하기</div><div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-slate-300">천천히 짧게 찍기</div></div></${PhoneFrame}></${GraphicPanel}><div className="space-y-4">${[['스마트폰은 두 손으로 잡아요','hold'],['화면 안에 몸이 잘 보이게 해요','frame'],['천천히 찍어요','slow'],['짧게 찍어도 괜찮아요','short']].map(([text, icon]) => html`<${ChecklistItem} key=${text} text=${text} icon=${icon} />`)}<div className="rounded-3xl border border-coral/30 bg-coral/10 px-6 py-5 text-2xl font-semibold text-coral shadow-glow">잘 찍는 것보다 해보는 것이 더 중요해요</div></div></div>`,
  },
  {
    title: '먼저 시범을 봐요', subtitle: '어떻게 찍는지 보고 나서 편안하게 따라해요',
    render: () => html`<div className="grid items-center gap-8 md:grid-cols-[1.1fr_0.9fr]"><${GraphicPanel}><${PhoneFrame} recLabel="시범 보기"><div className="flex h-full flex-col justify-between rounded-[2rem] bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 p-5"><div className="h-44 rounded-[1.5rem] border border-white/10 bg-white/5"></div><${Waveform} bars=${18} accent="bg-mint" /></div></${PhoneFrame}></${GraphicPanel}><div className="space-y-4">${['걷는 장면 찍기','앉는 장면 찍기','같은 행동 다시 찍기'].map((text) => html`<${SimpleCard} key=${text} title=${text} icon="demo" />`)}<div className="rounded-3xl border border-white/10 bg-white/5 px-6 py-5 text-xl text-slate-200 shadow-glow">어떻게 찍는지 먼저 보고 따라해요</div></div></div>`,
  },
  {
    title: '나의 첫 촬영', subtitle: '한 번 찍고, 다시 찍고, 함께 확인해봐요',
    render: () => html`<div className="grid gap-5 md:grid-cols-[0.85fr_1.15fr]"><${GraphicPanel}><${PhoneFrame} recLabel="REC"><div className="flex h-full flex-col justify-between rounded-[2rem] bg-gradient-to-b from-slate-800 via-slate-900 to-slate-950 p-5"><div className="flex items-center justify-between text-sm text-slate-300"><span>00:12</span><span>HD</span></div><div className="h-48 rounded-[1.5rem] border border-coral/20 bg-coral/10"></div><${Waveform} bars=${16} accent="bg-coral" /></div></${PhoneFrame}></${GraphicPanel}><div className="grid gap-4 md:grid-cols-3">${[['1차 촬영','내가 고른 행동을 찍어요'],['2차 촬영','한 번 더 찍으며 다르게 느껴봐요'],['다시 보기','천천히 보며 내 움직임을 확인해요']].map(([title, desc]) => html`<div key=${title} className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-glow"><div className="mb-4 inline-flex rounded-full border border-coral/30 bg-coral/10 px-3 py-1 text-sm text-coral">${title}</div><p className="text-2xl font-semibold text-white">${desc}</p></div>`)}<div className="md:col-span-3 rounded-3xl border border-mint/20 bg-mint/10 px-6 py-5 text-2xl font-semibold text-mint shadow-glow">직접 해보는 것이 가장 중요해요</div></div></div>`,
  },
  {
    title: '움직일 때 어떤 소리가 들리나요?', subtitle: '영상은 보는 것과 함께 듣는 경험이기도 해요',
    render: () => html`<div className="grid items-center gap-8 md:grid-cols-[1fr_1fr]"><${GraphicPanel}><div className="space-y-5"><div className="flex items-center gap-4"><${IconBubble} icon="mic" tone="mint" /><span className="text-3xl font-semibold text-white">소리를 들어봐요</span></div><${Waveform} bars=${32} accent="bg-mint" tall=${true} /><div className="grid grid-cols-2 gap-3">${['발소리','옷 스치는 소리','의자 소리','주변 소리'].map((item) => html`<div key=${item} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-lg text-slate-200">${item}</div>`)}</div></div></${GraphicPanel}><div className="space-y-4"><${QuestionCard} question="걸을 때 어떤 소리가 났나요?" /><${QuestionCard} question="앉을 때 어떤 소리가 들렸나요?" /></div></div>`,
  },
  {
    title: '내 장면을 함께 봐요', subtitle: '질문을 따라 보면서 장면과 소리를 함께 느껴봐요', description: '친구의 장면도 함께 봐요',
    render: () => html`<div className="grid gap-8 md:grid-cols-[1.05fr_0.95fr]"><${GraphicPanel}><div className="space-y-4"><div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-300"><span>PLAYER</span><span className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-coral"></span> 함께 보기</span></div><div className="flex h-72 items-center justify-center rounded-[2rem] border border-white/10 bg-gradient-to-br from-slate-800 to-slate-950 text-slate-400">영상 재생 자리</div><${Waveform} bars=${22} accent="bg-coral" /></div></${GraphicPanel}><div className="space-y-4"><${QuestionCard} question="무엇을 하고 있나요?" /><${QuestionCard} question="어떤 소리가 들렸나요?" /><${QuestionCard} question="다시 보니 어떤 느낌인가요?" /><div className="rounded-3xl border border-white/10 bg-white/5 px-6 py-4 text-lg text-slate-300 shadow-glow">친구의 장면도 함께 봐요</div></div></div>`,
  },
  {
    title: '오늘 우리는', subtitle: '오늘 해낸 것을 차분히 정리해봅니다',
    render: () => html`<div className="grid gap-5 md:grid-cols-3">${['내 행동을 영상으로 찍어봤어요','움직일 때 나는 소리를 들어봤어요','몸과 소리가 함께 장면이 된다는 것을 알았어요'].map((text) => html`<${AchievementCard} key=${text} text=${text} />`)}</div>`,
  },
  {
    title: '다음 시간에는', subtitle: '다음 단계로 천천히 이어집니다',
    render: () => html`<div className="space-y-6"><div className="grid gap-4 md:grid-cols-3">${['장면을 더 자세히 찍어봐요','표정과 움직임을 더 잘 살펴봐요','이야기가 될 수 있는 장면을 찾아봐요'].map((item, index) => html`<div key=${item} className="relative rounded-3xl border border-white/10 bg-white/5 p-6 shadow-glow"><div className="mb-5 flex items-center justify-between"><${IconBubble} icon="next" tone=${index === 1 ? 'mint' : 'coral'} /><span className="text-slate-500">${`0${index + 1}`}</span></div><p className="text-2xl font-semibold text-white">${item}</p></div>`)}</div><div className="rounded-3xl border border-white/10 bg-gradient-to-r from-white/5 to-white/10 px-6 py-5 shadow-glow"><div className="flex flex-wrap items-center gap-4 text-lg text-slate-300"><span>장면</span><span className="text-coral">→</span><span>표정</span><span className="text-coral">→</span><span>이야기</span><span className="ml-auto rounded-full border border-mint/30 bg-mint/10 px-4 py-1 text-mint">다음 차시 예고</span></div></div></div>`,
  },
  {
    title: '몸의 움직임도 영화가 되고', subtitle: '생활 속 소리도 장면이 됩니다', description: '오늘 우리는 나의 일상을 처음으로 다시 보았습니다',
    render: () => html`<div className="flex h-full flex-col items-center justify-center text-center"><${GlowOrb} className="left-[18%] top-[26%] h-40 w-40 bg-coral/15" /><${GlowOrb} className="bottom-[20%] right-[20%] h-52 w-52 bg-mint/10" /><${m.h2} variants=${fadeUp} className="max-w-4xl text-4xl font-semibold leading-tight text-white md:text-6xl">몸의 움직임도 영화가 되고<br />생활 속 소리도 장면이 됩니다</${m.h2}><${m.p} variants=${fadeUp} className="mt-8 max-w-3xl text-xl leading-relaxed text-slate-300 md:text-2xl">오늘 우리는 나의 일상을 처음으로 다시 보았습니다</${m.p}><${m.div} variants=${fadeUp} className="mt-12 w-full max-w-2xl opacity-80"><${Waveform} bars=${24} accent="bg-white" /></${m.div}></div>`,
  },
];

function PresentationCore() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const total = slides.length;
  const slide = slides[index];
  const progress = useMemo(() => `${index + 1} / ${total}`, [index, total]);

  const navigate = (nextIndex) => {
    const bounded = (nextIndex + total) % total;
    setDirection(nextIndex > index || (index === total - 1 && bounded === 0) ? 1 : -1);
    setIndex(bounded);
  };

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'ArrowRight') navigate(index + 1);
      if (event.key === 'ArrowLeft') navigate(index - 1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [index]);

  return html`
    <div className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top,_rgba(124,228,217,0.08),_transparent_28%),linear-gradient(135deg,_#050816,_#0D1526_55%,_#111827)] text-white">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:80px_80px] opacity-20"></div>
      <div className="relative flex min-h-screen flex-col px-6 py-6 md:px-10 md:py-8">
        <header className="flex items-center justify-between gap-4">
          <div><p className="text-sm uppercase tracking-[0.35em] text-slate-400">smartphone filmmaking</p><p className="mt-2 text-lg text-slate-200">장애인 대상 스마트폰 영화제작 프로그램</p></div>
          <div className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300 shadow-glow backdrop-blur">${progress}</div>
        </header>
        <main className="relative mt-6 flex-1 overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-glow backdrop-blur md:p-10">
          <${AnimatePresence} custom=${direction} mode="wait">
            <${m.section} key=${index} custom=${direction} variants=${slideVariants} initial="enter" animate="center" exit="exit" transition=${{ duration: 0.5, ease: 'easeInOut' }} className="flex h-full flex-col">
              <${m.div} variants=${staggerWrap} initial="hidden" animate="show" className="flex h-full flex-col">
                <div className="mb-8 max-w-4xl">
                  <${m.p} variants=${fadeUp} className="text-sm uppercase tracking-[0.35em] text-coral/80">${`slide ${String(index + 1).padStart(2, '0')}`}</${m.p}>
                  <${m.h1} variants=${fadeUp} className="mt-4 text-4xl font-semibold leading-tight text-white md:text-6xl">${slide.title}</${m.h1}>
                  ${slide.subtitle && html`<${m.p} variants=${fadeUp} className="mt-4 text-xl leading-relaxed text-slate-300 md:text-2xl">${slide.subtitle}</${m.p}>`}
                  ${slide.description && html`<${m.p} variants=${fadeUp} className="mt-4 text-lg leading-relaxed text-slate-400 md:text-xl">${slide.description}</${m.p}>`}
                </div>
                <${m.div} variants=${fadeUp} className="flex-1">${slide.render()}</${m.div}>
              </${m.div}>
            </${m.section}>
          </${AnimatePresence}>
        </main>
        <footer className="mt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="h-2 w-full overflow-hidden rounded-full bg-white/10 md:max-w-md"><${m.div} className="h-full rounded-full bg-gradient-to-r from-coral via-orange-300 to-mint" animate=${{ width: `${((index + 1) / total) * 100}%` }} transition=${{ duration: 0.4, ease: 'easeOut' }} /></div>
          <div className="flex items-center gap-3 self-end md:self-auto"><${NavButton} label="이전" onClick=${() => navigate(index - 1)} /><${NavButton} label="다음" primary=${true} onClick=${() => navigate(index + 1)} /></div>
        </footer>
      </div>
    </div>`;
}

export default function PresentationApp() {
  return html`<${SlideLayout}><${PresentationCore} /></${SlideLayout}>`;
}
