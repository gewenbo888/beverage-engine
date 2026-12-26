"use client";

import { ReactNode } from "react";
import { LangProvider, LangToggle, T, useLang } from "./lang";
import { SECTIONS, FUTURES, BIG_QUESTIONS } from "./content";
import DrinkCards from "./DrinkCards";
import BeverageFamilyTree from "./BeverageFamilyTree";
import BeverageTimeline from "./BeverageTimeline";
import TeaOxidation from "./TeaOxidation";
import CoffeeJourney from "./CoffeeJourney";
import FermentationSim from "./FermentationSim";
import DistillationStill from "./DistillationStill";
import MoleculeViewer from "./MoleculeViewer";
import TasteBiology from "./TasteBiology";
import TradeRoutes from "./TradeRoutes";
import BeverageAtlas from "./BeverageAtlas";
import DrinkGenome from "./DrinkGenome";
import BeverageGuide from "./BeverageGuide";

const FAMILY_HEX: Record<string, string> = {
  gold: "#e3b341",
  water: "#3aa8b8",
  tea: "#4fa86b",
  coffee: "#c9863f",
  wine: "#b23a5b",
  cocoa: "#8a5a3c",
};

const VIS: Record<string, ReactNode> = {
  what: <BeverageFamilyTree />,
  water: <DrinkCards set="water" />,
  history: <BeverageTimeline />,
  tea: <TeaOxidation />,
  coffee: <CoffeeJourney />,
  cocoa: <DrinkCards set="cocoa" />,
  fermented: <FermentationSim />,
  spirits: <DistillationStill />,
  juice: <DrinkCards set="juice" />,
  soft: <DrinkCards set="soft" />,
  energy: <DrinkCards set="energy" />,
  functional: <DrinkCards set="functional" />,
  chemistry: <MoleculeViewer />,
  taste: <TasteBiology />,
  economics: <TradeRoutes />,
  culture: <DrinkCards set="culture" />,
  future: <DrinkCards set="future" />,
};

function Header() {
  return (
    <header className="fixed left-0 right-0 top-0 z-50 flex items-center justify-between border-b border-gold-500/12 bg-ink-950/80 px-5 py-3 backdrop-blur md:px-9">
      <div className="flex items-center gap-3">
        <svg viewBox="0 0 32 32" className="h-8 w-8">
          <path d="M10 7 h12 l-1.6 16.5 a4.4 4.4 0 0 1 -8.8 0 Z" fill="none" stroke="#e3b341" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M11 14 h10 l-1 9.5 a4.4 4.4 0 0 1 -8 0 Z" fill="#b23a5b" opacity="0.9" />
          <ellipse cx="16" cy="14" rx="5" ry="0.9" fill="#f0c860" />
        </svg>
        <div className="leading-tight">
          <div className="display text-base text-cream-50">Beverage Engine</div>
          <div className="zh text-[0.6rem] text-cream-300">饮料引擎</div>
        </div>
      </div>
      <nav className="hidden gap-5 font-mono text-[0.56rem] uppercase tracking-[0.18em] text-cream-300 xl:flex">
        <a href="#what" className="hover:text-gold-400">Drink</a>
        <a href="#history" className="hover:text-gold-400">History</a>
        <a href="#tea" className="hover:text-gold-400">Tea</a>
        <a href="#coffee" className="hover:text-gold-400">Coffee</a>
        <a href="#fermented" className="hover:text-gold-400">Ferment</a>
        <a href="#chemistry" className="hover:text-gold-400">Chemistry</a>
        <a href="#genome" className="hover:text-gold-400">Genome</a>
        <a href="#atlas" className="hover:text-gold-400">Atlas</a>
      </nav>
      <div className="flex items-center gap-3">
        <LangToggle />
        <a href="https://psyverse.fun" className="hidden font-mono text-[0.56rem] uppercase tracking-[0.18em] text-tea-400 hover:text-gold-400 sm:block">← Psyverse</a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-24">
      <div className="pointer-events-none absolute inset-0 z-0 grid-map opacity-40" />
      {/* rising bubbles */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        {[12, 28, 44, 61, 77, 90].map((left, i) => (
          <span
            key={i}
            className="absolute bottom-24 rounded-full"
            style={{
              left: `${left}%`,
              width: `${6 + (i % 3) * 4}px`,
              height: `${6 + (i % 3) * 4}px`,
              background: ["#e3b341", "#b23a5b", "#3aa8b8", "#4fa86b", "#c9863f", "#f0c860"][i],
              opacity: 0.5,
              animation: `rise ${7 + i}s ease-in ${i * 0.8}s infinite`,
            }}
          />
        ))}
      </div>
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-ink-950/20 via-transparent to-ink-950" />
      <div className="relative z-20 mx-auto w-full max-w-6xl px-6 md:px-12">
        <div className="label-mono">Psyverse · An atlas of everything humanity drinks</div>
        <div className="mt-2 font-mono text-[0.6rem] uppercase tracking-[0.3em] text-cream-300">
          EN · 中文 · water → tea → coffee → wine → cola → the future
        </div>
        <h1 className="display mt-6 text-5xl leading-[0.95] text-cream-50 md:text-8xl">
          Beverage <span className="gold-text">Engine</span>
        </h1>
        <h2 className="zh mt-3 text-3xl text-cream-200 md:text-5xl">饮料引擎</h2>

        <p className="mt-9 max-w-2xl text-lg leading-relaxed text-cream-100 md:text-xl">
          <T v={{
            en: "Every civilization has a drink, and every drink tells a story. From the first cupped river water to lab-grown wine, the things humanity has chosen to swallow are a hidden history of safety, pleasure, chemistry, commerce and ritual. This is an atlas of all of it — the leaf, the bean, the grape, the bubble — read as the secret biography of civilization itself.",
            zh: "每一个文明都有一种饮品，每一种饮品都讲述一个故事。从河边第一捧水，到实验室培养的葡萄酒，人类所选择吞咽之物，是一部关于安全、愉悦、化学、商业与仪式的隐秘历史。这是这一切的地图集——叶、豆、葡萄、气泡——被当作文明本身的秘密传记来阅读。",
          }} />
        </p>

        <div className="mt-10 max-w-2xl glass rounded-lg p-6">
          <div className="label-mono">Central thesis · 核心论点</div>
          <p className="mt-3 text-xl leading-relaxed text-cream-50 md:text-2xl">
            <T v={{
              en: "Water sustains life — but beverages are how humanity turned mere thirst into culture, commerce, chemistry and identity.",
              zh: "水维系生命——而饮品，是人类把单纯的口渴，变成文化、商业、化学与身份的方式。",
            }} />
          </p>
        </div>

        <div className="mt-12 flex flex-wrap gap-x-8 gap-y-2 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-cream-300">
          <span>17 chapters · 十七章</span>
          <span>drink genome · beverage atlas · 10,000-year timeline</span>
          <span>thirst → civilization</span>
        </div>
      </div>
    </section>
  );
}

function SectionBlock({ s, vis }: { s: (typeof SECTIONS)[number]; vis?: ReactNode }) {
  const hex = FAMILY_HEX[s.family] ?? "#e3b341";
  return (
    <section id={s.id} className="relative border-t border-gold-500/8 px-6 py-24 md:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-baseline gap-4">
          <span className="display text-5xl" style={{ color: hex, opacity: 0.32 }}>{s.num}</span>
          <div>
            <h2 className="display text-4xl text-cream-50 md:text-5xl"><T v={s.title} /></h2>
            <h3 className="mt-1 text-lg" style={{ color: hex }}><T v={s.sub} /></h3>
          </div>
        </div>
        <div className="mt-5 h-px rule-liquid opacity-50" />
        <p className="mt-8 max-w-3xl text-lg leading-relaxed text-cream-200"><T v={s.body} /></p>
        {vis && <div className="mt-12">{vis}</div>}
      </div>
    </section>
  );
}

function FuturesGrid() {
  const { lang } = useLang();
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {FUTURES.map((f, i) => (
        <div key={i} className="glass rounded-xl p-5" style={{ borderTopColor: f.accent, borderTopWidth: 2 }}>
          <div className="flex items-center justify-between">
            <span className={`display text-base text-cream-50 ${lang === "zh" ? "zh" : ""}`}><T v={f.name} /></span>
            <span className="font-mono text-[0.55rem] uppercase tracking-wider" style={{ color: f.accent }}><T v={f.horizon} /></span>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-cream-300"><T v={f.desc} /></p>
        </div>
      ))}
    </div>
  );
}

function QuestionsGrid() {
  const { lang } = useLang();
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {BIG_QUESTIONS.map((q, i) => (
        <div key={i} className="glass flex gap-4 rounded-xl p-5">
          <span className="mono shrink-0 text-2xl text-gold-400/60">{String(i + 1).padStart(2, "0")}</span>
          <div>
            <div className={`text-base leading-snug text-cream-50 ${lang === "zh" ? "zh" : "display"}`}><T v={q.q} /></div>
            <p className="mt-2 font-mono text-[0.68rem] leading-relaxed text-tea-400/80">{q.lens.en}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function FlagshipSection({ id, kicker, title, body, children }: { id: string; kicker: Bi2; title: Bi2; body: Bi2; children: ReactNode }) {
  return (
    <section id={id} className="relative border-t border-gold-500/8 px-6 py-24 md:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="label-mono">{kicker.en} · {kicker.zh}</div>
        <h2 className="display mt-3 text-4xl text-cream-50 md:text-5xl"><T v={title} /></h2>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-cream-200"><T v={body} /></p>
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}
type Bi2 = { en: string; zh: string };

function Body() {
  const { lang } = useLang();
  return (
    <main className="relative bg-ink-950 text-cream-100">
      <Header />
      <Hero />

      <div className="grid-fine border-y border-gold-500/12 bg-ink-900/60 py-2.5 overflow-hidden">
        <div className="whitespace-nowrap font-mono text-[0.65rem] uppercase tracking-[0.3em] text-tea-400/70 ticker inline-block">
          {(lang === "zh"
            ? "水 · 茶 · 咖啡 · 可可 · 葡萄酒 · 啤酒 · 蜂蜜酒 · 清酒 · 威士忌 · 白酒 · 朗姆 · 金酒 · 可乐 · 能量饮料 · 康普茶 · 马黛茶 · 马萨拉茶 · 椰子水 · "
            : "WATER · TEA · COFFEE · COCOA · WINE · BEER · MEAD · SAKE · WHISKY · BAIJIU · RUM · GIN · COLA · ENERGY · KOMBUCHA · MATÉ · CHAI · COCONUT · ").repeat(2)}
        </div>
      </div>

      {SECTIONS.map((s) => (
        <SectionBlock key={s.id} s={s} vis={VIS[s.id]} />
      ))}

      {/* Flagship — Drink Genome */}
      <FlagshipSection
        id="genome"
        kicker={{ en: "Drink genome", zh: "饮品基因组" }}
        title={{ en: "Decode any drink into ten dimensions", zh: "把任何饮品解码为十个维度" }}
        body={{
          en: "Every beverage, however different its culture, can be written as the same ten-number signature: water, sugar, acidity, bitterness, alcohol, caffeine, nutrients, aroma, body and carbonation. Plot two drinks on the same wheel and their kinship and contrast appear at a glance — whisky and water are nearly opposites; green tea and kombucha are cousins. This is the periodic table of what we drink.",
          zh: "每一种饮品，无论文化多么不同，都能被写成同样的十数签名：水分、糖、酸度、苦度、酒精、咖啡因、营养、香气、酒体与碳酸。把两种饮品画在同一个轮盘上，它们的亲缘与对比便一目了然——威士忌与水几近相反；绿茶与康普茶是表亲。这是我们所饮之物的元素周期表。",
        }}
      >
        <DrinkGenome />
      </FlagshipSection>

      {/* Flagship — Beverage Atlas */}
      <FlagshipSection
        id="atlas"
        kicker={{ en: "Beverage atlas", zh: "饮品地图集" }}
        title={{ en: "Every drink, mapped to its homeland", zh: "每一种饮品，都被绘回它的故土" }}
        body={{
          en: "Drinks are geography you can taste. Tea is a hillside in Fujian; coffee, a forest in Ethiopia; tequila, a field of blue agave in Jalisco. Each beverage is rooted in a place, a plant and a climate — and the map of what the world drinks is also a map of soil, trade and empire. Explore the globe by the glass.",
          zh: "饮品是你能尝到的地理。茶是福建的一面山坡；咖啡，是埃塞俄比亚的一片森林；特基拉，是哈利斯科的一畦蓝色龙舌兰。每一种饮品都扎根于一处地方、一种植物与一种气候——而世界所饮之物的地图，也是一张土壤、贸易与帝国的地图。以杯为单位，探索地球。",
        }}
      >
        <BeverageAtlas />
      </FlagshipSection>

      {/* AI Beverage Guide */}
      <FlagshipSection
        id="guide"
        kicker={{ en: "AI beverage guide", zh: "AI 饮品向导" }}
        title={{ en: "Ask the drink four ways at once", zh: "同时以四种方式向饮品发问" }}
        body={{
          en: "A food historian, a flavor chemist, a nutritionist and a cultural anthropologist read the same question from four angles. Where they agree is settled knowledge; where they diverge is exactly where a drink is most interesting.",
          zh: "一位饮食史学家、一位风味化学家、一位营养学家与一位文化人类学家，从四个角度阅读同一个问题。他们一致之处，是定论；他们分歧之处，恰是一种饮品最有趣之处。",
        }}
      >
        <BeverageGuide />
      </FlagshipSection>

      {/* Futures + questions */}
      <section className="relative border-t border-gold-500/8 px-6 py-24 md:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="label-mono">The cup ahead · 未来之杯</div>
          <h2 className="display mt-3 text-4xl text-cream-50 md:text-5xl">
            <T v={{ en: "What we will drink next", zh: "我们接下来将喝什么" }} />
          </h2>
          <div className="mt-10"><FuturesGrid /></div>
          <div className="mt-6"><QuestionsGrid /></div>
        </div>
      </section>

      {/* Closing */}
      <section className="relative border-t border-gold-500/8 px-6 py-32 md:px-12">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="display text-4xl leading-snug text-cream-50 md:text-6xl">
            <T v={{ en: "Water sustains life. But beverages tell the story of civilization.", zh: "水维系生命。但饮品，讲述着文明的故事。" }} />
          </h2>
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-cream-300">
            <T v={{
              en: "Through tea and coffee, wine and beer, cocoa and juice and a thousand engineered fizzes, humanity transformed simple hydration into culture, commerce, chemistry, ritual and identity. Each drink began as a solution to thirst and became a solution of meaning — a chosen chemistry carrying a chosen story into the most intimate act there is. To read the history of beverages is to read a hidden history of civilization itself: what we feared, what we worshipped, what we traded empires for, and what, in the end, we simply could not put down.",
              zh: "通过茶与咖啡、葡萄酒与啤酒、可可与果汁、以及千百种被设计的气泡，人类把单纯的补水，转化为文化、商业、化学、仪式与身份。每一种饮品都始于对口渴的一个解答，而成为一个意义的溶液——一种被选择的化学，把一个被选择的故事，带进那最亲密之举。阅读饮品的历史，就是阅读文明本身的一部隐秘历史：我们曾畏惧什么、崇拜什么、用帝国交换什么，以及最终，什么是我们再也放不下的。",
            }} />
          </p>
          <div className="mx-auto mt-10 max-w-xl rounded-lg border border-tea-500/25 bg-ink-900/60 p-5">
            <p className="text-xs leading-relaxed text-cream-300">
              <T v={{
                en: "An educational synthesis of beverage history, food chemistry, sensory biology, trade economics and cultural anthropology. Figures are order-of-magnitude; tasting notes and scores are illustrative, not laboratory measurements. It reads drinks by their molecules, their makers and their meanings — and states open questions as open.",
                zh: "一份关于饮品历史、食品化学、感官生物学、贸易经济学与文化人类学的教育性综述。文中数字为数量级估计；品鉴笔记与评分为示意，而非实验室测量。它以分子、制作者与意义来阅读饮品，并把悬而未决的问题，如实陈述为悬而未决。",
              }} />
            </p>
          </div>
          <div className="mx-auto mt-12 h-px w-40 rule-liquid" />
          <p className="mt-6 font-mono text-[0.6rem] uppercase tracking-[0.4em] text-tea-400/70">
            Beverage Engine · 饮料引擎 · Psyverse · 2026
          </p>
        </div>
      </section>

      
      <section id="psyverse-sovereign-funnel" className="mx-auto my-12 max-w-5xl px-6">
        <div className="rounded-2xl border border-white/15 bg-white/[0.03] p-6 md:p-8 text-left">
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] opacity-65 mb-2">
            {lang === "zh" ? "主权数字底座" : "Sovereign Infrastructure"}
          </div>
          <h2 className="text-2xl md:text-3xl font-semibold mb-2">
            {lang === "zh" ? "别再让 12% 平台抽成吞噬你的现金流" : "Stop Losing $400+/mo on 12% Platform Fees"}
          </h2>
          <p className="text-sm opacity-80 leading-relaxed mb-5 max-w-3xl">
            {lang === "zh"
              ? "经过 29 天 180 轮实测 83 款在线工具，所以第 1 步是把收银台收归自有：83 个 MCP/x402 接口与 81 套自托管源码包（$59 对比 $1,739）加《现实主权》数字版（¥99 / $29），利润 100% 归你。"
              : "After 29 days testing 83 live x402 APIs, however, step 1 is owning checkout: 81 self-hosted kits ($59 vs $1,739) + 180k-word Reality Sovereignty OS ($29), 0% platform cut."}
          </p>
          <div className="grid sm:grid-cols-2 gap-3 mb-4">
            <a href="https://psyverse.fun/pay?src=beverage-engine&sku=master" target="_blank" rel="noopener noreferrer" className="block rounded-xl border border-white/15 bg-white/[0.02] p-4 hover:bg-white/[0.06] transition-colors">
              <div className="font-mono text-[10px] uppercase tracking-wider opacity-65">{lang === "zh" ? "旗舰著作 · ¥99 / $29" : "FLAGSHIP TREATISE · $29 / ¥99"}</div>
              <div className="text-sm md:text-base font-semibold mt-1">{lang === "zh" ? "《现实主权》五卷本数字自贩机 →" : "Reality Sovereignty Digital Edition →"}</div>
            </a>
            <a href="https://psyverse.fun/pay?src=beverage-engine&sku=sovereign-ai#arsenal" target="_blank" rel="noopener noreferrer" className="block rounded-xl border border-white/15 bg-white/[0.02] p-4 hover:bg-white/[0.06] transition-colors">
              <div className="font-mono text-[10px] uppercase tracking-wider opacity-65">{lang === "zh" ? "生产源码合辑 · $59 对比 $1,739" : "PRODUCTION BUNDLE · $59 VS $1,739"}</div>
              <div className="text-sm md:text-base font-semibold mt-1">{lang === "zh" ? "Sovereign AI Hub（83 工具 · 81 源码包）→" : "Sovereign AI Hub (83 Tools · 81 Kits) →"}</div>
            </a>
          </div>
          <div className="flex flex-wrap gap-5 font-mono text-xs opacity-75">
            <a href="https://sovereign-ai.psyverse.fun/?src=beverage-engine" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{lang === "zh" ? "Sovereign AI 83 工具 ↗" : "Sovereign AI 83 Tools ↗"}</a>
            <a href="https://ai-for-money.psyverse.fun/?src=beverage-engine" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{lang === "zh" ? "AI 搞钱实战配方库 ↗" : "AI for Money Playbooks ↗"}</a>
            <a href="https://psyverse.fun/payment?src=beverage-engine" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{lang === "zh" ? "官方收款通道（微信 · 支付宝 · USDC · PayPal）↗" : "Official Settlement (WeChat · Alipay · USDC · PayPal) ↗"}</a>
          </div>
        </div>
      </section>

      <footer className="border-t border-gold-500/12 bg-ink-950 px-6 py-16 md:px-12">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 md:grid-cols-3">
          <div>
            <div className="display text-xl text-cream-50">Beverage Engine</div>
            <div className="zh mt-1 text-sm text-cream-300">饮料引擎</div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream-300">
              <T v={{ en: "Water, tea, coffee, cocoa, ferments, spirits, soft and energy and functional drinks — the chemistry of flavor, the biology of taste, the economics of trade, and the future of what we drink, told bilingually.", zh: "水、茶、咖啡、可可、发酵物、烈酒、软饮、能量与功能饮品——风味的化学、味觉的生物学、贸易的经济学、与饮品的未来，双语讲述。" }} />
            </p>
          </div>
          <div>
            <div className="label-mono">Chapters · 章节</div>
            <ul className="mt-4 space-y-1.5 font-mono text-[0.65rem] uppercase tracking-[0.15em] text-cream-300">
              {SECTIONS.slice(0, 8).map((s) => (
                <li key={s.id}><a href={`#${s.id}`} className="hover:text-gold-400">{s.num} · <T v={s.title} /></a></li>
              ))}
            </ul>
          </div>
          <div>
            <div className="label-mono">Companion archives</div>
            <ul className="mt-4 space-y-1.5 text-sm text-cream-300">
              <li><a href="https://additive-manufacturing.psyverse.fun" className="hover:text-gold-300">Additive Manufacturing · 增材制造</a></li>
              <li><a href="https://vertical-farming-engine.psyverse.fun" className="hover:text-gold-300">Vertical Farming · 垂直农业</a></li>
              <li><a href="https://product-engine.psyverse.fun" className="hover:text-gold-300">Product Engine · 产品引擎</a></li>
              <li><a href="https://civilization-engine.psyverse.fun" className="hover:text-gold-300">Civilization Engine · 文明引擎</a></li>
              <li className="pt-3"><a href="https://psyverse.fun" className="text-tea-400 hover:text-gold-300">↩ All Psyverse archives</a></li>
            </ul>
          </div>
        </div>
        <div className="mx-auto mt-12 h-px max-w-7xl rule-liquid" />
        <div className="mx-auto mt-6 flex max-w-7xl items-center justify-between text-[0.58rem] uppercase tracking-[0.3em] text-cream-300">
          <div>© 2026 Gewenbo · Psyverse</div>
          <div>EN · 中文 · educational</div>
        </div>
      </footer>
    </main>
  );
}

export default function BeverageEngine() {
  return (
    <LangProvider>
      <Body />
    </LangProvider>
  );
}
