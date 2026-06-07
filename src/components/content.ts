import { Bi } from "./lang";

/* ============================================================
   THE SECTIONS — 17 thematic parts (I–XVII)
   ============================================================ */
export type Section = { num: string; id: string; family: string; title: Bi; sub: Bi; body: Bi };

export const SECTIONS: Section[] = [
  {
    num: "01", id: "what", family: "gold",
    title: { en: "What Is a Beverage?", zh: "饮料，是什么？" },
    sub: { en: "Why humans drink far more than water", zh: "为何人类喝的，远不止水" },
    body: {
      en: "Every animal drinks water. Only humans drink stories. A beverage is any liquid we take into the body on purpose — but the word hides a strange fact: almost everything we choose to drink is more than hydration. We boil leaves for a bitter alertness, ferment grain for a warm forgetfulness, press fruit for a sweetness that will not keep, carbonate sugar-water for a jolt of novelty. Across cultures the same six impulses recur: pure water, infusions that extract a plant's chemistry, ferments that let microbes rewrite a liquid, stimulants that borrow a molecule's effect on the brain, medicines drunk for the body, and nutritional drinks that carry calories in liquid form. A beverage, then, is a small engineered experience — a way of putting a chosen chemistry, and a chosen meaning, into the most intimate act there is: swallowing. To map drinks is to map what humans have wanted, feared, worshipped and engineered, one mouthful at a time.",
      zh: "每一种动物都喝水。只有人类喝故事。饮料，是任何我们有意摄入身体的液体——但这个词藏着一个奇怪的事实：几乎我们所选择去喝的一切，都不止是补水。我们煮叶子，求一种苦涩的清醒；发酵谷物，求一种温暖的遗忘；榨取果实，求一种留不住的甜；给糖水充气，求一阵新奇的刺激。跨越文化，同样的六种冲动反复出现：纯水、萃取植物化学的浸泡物、让微生物改写液体的发酵物、借用分子对大脑之效的兴奋剂、为身体而饮的药物、以液体形式承载热量的营养饮品。于是，饮料是一段被微缩设计的体验——一种把被选择的化学、与被选择的意义，放进最亲密之举——吞咽——的方式。绘制饮品的地图，就是绘制人类曾欲求、畏惧、崇拜与设计之物，一口接一口。",
    },
  },
  {
    num: "02", id: "water", family: "water",
    title: { en: "The Story of Water", zh: "水的故事" },
    sub: { en: "Civilization is the management of thirst", zh: "文明，是对口渴的管理" },
    body: {
      en: "Before any drink, there was the problem of water. Where it flowed, cities grew; where it failed, empires died. The first great public works were not temples but aqueducts, wells and cisterns — the plumbing of thirst. But clean water is rare in nature, and for most of history a cup of river water was a gamble with cholera and dysentery. This is the quiet reason humans learned to boil, ferment and infuse: a beverage was often safer than the water it was made from. Tea boiled the pathogens away; beer's alcohol and acidity held them off; the very habit of drinking 'something else' was a survival technology. Only in the last century did purification, chlorination and bottling make plain water reliably safe — and then, strangely, we began to sell it back to ourselves in plastic, branded by mountain and spring. Water is the baseline against which every other drink defines itself: everything else is water plus a decision.",
      zh: "在任何饮品之前，先有水的问题。水流之处，城市生长；水竭之处，帝国死亡。最早的伟大公共工程不是神庙，而是渡槽、水井与蓄水池——口渴的管道系统。但洁净的水在自然中稀有，而历史的大部分时间里，一杯河水是与霍乱、痢疾的一场赌博。这正是人类学会煮沸、发酵与浸泡的安静原因：饮料常比制成它的水更安全。茶把病原煮去；啤酒的酒精与酸度把它们挡住；「喝点别的」这一习惯本身，就是一项求生技术。直到上个世纪，净化、氯化与瓶装，才让清水可靠地安全——而后，奇怪地，我们开始把它装进塑料、以高山与泉水为品牌，再卖回给自己。水是其他每一种饮品借以定义自身的基线：其余的一切，都是水，加上一个决定。",
    },
  },
  {
    num: "03", id: "history", family: "gold",
    title: { en: "The History of Drinks", zh: "饮品的历史" },
    sub: { en: "Ten thousand years, one rising glass", zh: "一万年，一只举起的杯" },
    body: {
      en: "Run the tape from the first cupped hands at a river to a vending machine glowing in a midnight station, and a pattern emerges. Each age added a layer rather than replacing the last. Neolithic farmers discovered that wet grain and fruit, left alone, turned into something intoxicating — fermentation, humanity's first biotechnology. Classical empires moved wine and the idea of the symposium. Tea swept out of China and coffee out of Arabia, and with them came the teahouse and the coffeehouse, engines of conversation and revolution. Distillation concentrated alcohol into spirits that could cross oceans without spoiling. The industrial age bottled sugar and bubbles and sold them as soft drinks; the late twentieth century weaponized caffeine into energy drinks; the twenty-first promises beverages engineered for the body's measured needs. The timeline of drinks is a timeline of civilization's appetites — for safety, then pleasure, then stimulation, then optimization — each a stage in our long negotiation with our own chemistry.",
      zh: "把录像从河边第一双捧起的手，快进到午夜车站里发光的自动售货机，一个模式浮现。每一个时代都是叠加一层，而非取代上一层。新石器时代的农人发现，湿润的谷物与果实，被搁置不管，会变成某种使人陶醉之物——发酵，人类的第一项生物技术。古典帝国运送葡萄酒，与「会饮」的理念。茶涌出中国，咖啡涌出阿拉伯，随之而来的是茶馆与咖啡馆，对话与革命的引擎。蒸馏把酒精浓缩成能跨越海洋而不腐坏的烈酒。工业时代把糖与气泡装瓶，作为软饮料出售；二十世纪晚期把咖啡因武器化为能量饮料；二十一世纪许诺为身体被测得的需求而设计的饮品。饮品的时间线，是文明胃口的时间线——先求安全，再求愉悦，再求刺激，再求优化——每一步都是我们与自身化学之间漫长协商中的一程。",
    },
  },
  {
    num: "04", id: "tea", family: "tea",
    title: { en: "Tea Civilization", zh: "茶的文明" },
    sub: { en: "One leaf, six colors, half the world", zh: "一片叶子，六种颜色，半个世界" },
    body: {
      en: "Every true tea — green, white, yellow, oolong, black, dark (pu-erh) — comes from a single plant, Camellia sinensis. The difference is not the leaf but what is done to it after picking: how much it is allowed to oxidize as its torn cells meet the air, and whether it is then fired, rolled, aged or fermented. Green tea is heat-fixed before it can brown; black tea is fully oxidized; oolong sits deliberately in between; pu-erh is aged for years like wine. From this one chemistry of oxidation grew a civilization — the Tang dynasty teahouse, the Japanese tea ceremony's choreographed stillness, the British empire's tea-and-opium trade that redrew the map of Asia. Tea is the most-consumed prepared drink on Earth after water, and its story is a lesson in how a single agricultural molecule — caffeine wrapped in tannins and aromatics — can organize economies, etiquette and entire afternoons.",
      zh: "每一种真正的茶——绿、白、黄、乌龙、红、黑（普洱）——都来自同一种植物，山茶。差别不在叶子，而在采摘之后对它做了什么：当撕裂的细胞遇上空气，让它氧化多少，以及是否随后被杀青、揉捻、陈放或发酵。绿茶在变褐之前以热定形；红茶被完全氧化；乌龙刻意停在两者之间；普洱像葡萄酒一样陈放数年。从这一种氧化的化学，生长出一个文明——唐代的茶肆、日本茶道被编排的静止、大英帝国以茶易鸦片、重绘亚洲地图的贸易。茶是地球上继水之后消耗最多的调制饮品，而它的故事是一课：一个单一的农业分子——被单宁与芳香物包裹的咖啡因——如何能组织起经济、礼仪与整个整个的下午。",
    },
  },
  {
    num: "05", id: "coffee", family: "coffee",
    title: { en: "Coffee Civilization", zh: "咖啡的文明" },
    sub: { en: "The drink that woke the modern world", zh: "唤醒了现代世界的饮品" },
    body: {
      en: "Coffee began as a goat-herd's legend in the Ethiopian highlands and a Sufi's aid to midnight prayer in Yemen, and became the fuel of the Enlightenment. When coffee arrived in Europe it displaced beer as the breakfast drink — and a population that had been mildly drunk from dawn became, instead, mildly wired. The coffeehouse was the result: a 'penny university' where, for the price of a cup, anyone could read the news, argue politics, trade shares and hatch companies. Lloyd's of London, the stock exchange and more than one revolution were incubated over coffee. The bean itself is a small engineering marvel — grown on tropical mountainsides, fermented and dried, roasted through a cascade of caramelization and pyrolysis reactions that build hundreds of aroma compounds, then extracted with hot water in a window of seconds. From cherry to cup, coffee is agriculture, chemistry and culture compressed into the most ritualized stimulant on Earth.",
      zh: "咖啡始于埃塞俄比亚高地一个牧羊人的传说、与也门一位苏菲派助力午夜祈祷之物，后来成为启蒙运动的燃料。当咖啡抵达欧洲，它取代啤酒成为早餐饮品——一群曾从黎明起就微醺的人，转而变得微微亢奋。咖啡馆是其结果：一所「便士大学」，只需一杯之价，任何人都能读新闻、争政治、交易股份、孵化公司。伦敦劳合社、证券交易所、以及不止一场革命，都在咖啡之上被孵化。咖啡豆本身是一个微小的工程奇迹——生长于热带山坡，被发酵与干燥，经一连串焦糖化与热解反应烘焙、构建出数百种香气化合物，再以热水在数秒的窗口内萃取。从果实到杯，咖啡是被压缩进地球上最仪式化之兴奋剂中的农业、化学与文化。",
    },
  },
  {
    num: "06", id: "cocoa", family: "cocoa",
    title: { en: "Cocoa & Chocolate Drinks", zh: "可可与巧克力饮品" },
    sub: { en: "From a sacred Mesoamerican bitter to a global sweet", zh: "从中美洲神圣的苦，到全球的甜" },
    body: {
      en: "Long before chocolate was a bar, it was a drink — and a god's. The Maya and Aztec whipped roasted, ground cacao into a frothy, bitter, often chili-spiked beverage reserved for priests, warriors and nobles; the beans served as money, and the drink as sacrament. Cacao crossed the Atlantic with the conquistadors and was reinvented by European sugar: the bitter ritual liquid became sweet, milky and warm, a luxury of courts and then, with industrial grinding and Dutch alkalization, a drink of the masses. The same plant chemistry that made cacao sacred — theobromine, a gentle cousin of caffeine, and a cocktail of mood-touching compounds — survives in every mug of cocoa. Its history is the template for the whole modern beverage economy: a ritual plant, taken from its homeland, sweetened, industrialized, branded, and sold back to the world as comfort.",
      zh: "早在巧克力成为一块板之前，它是一种饮品——且属于神。玛雅与阿兹特克人把烘烤、研磨的可可打成一种起泡、苦涩、常掺辣椒的饮料，专留给祭司、武士与贵族；豆子充当货币，而饮品充当圣礼。可可随征服者跨越大西洋，被欧洲的糖重新发明：苦涩的仪式之液变得香甜、奶润、温暖，先是宫廷的奢侈，继而随工业研磨与荷兰式碱化，成为大众的饮品。曾使可可神圣的同一种植物化学——可可碱，咖啡因温和的表亲，以及一系列触动情绪的化合物——存活于每一杯可可之中。它的历史是整个现代饮料经济的范本：一种仪式植物，被从故土带走，被加糖、被工业化、被打上品牌，再作为慰藉卖回给世界。",
    },
  },
  {
    num: "07", id: "fermented", family: "wine",
    title: { en: "Fermented Drinks", zh: "发酵饮品" },
    sub: { en: "Humanity's first, and most magical, biotechnology", zh: "人类第一项、也最神奇的生物技术" },
    body: {
      en: "Leave crushed grapes, soaked grain or diluted honey in a warm jar, and invisible yeasts begin to eat the sugar and breathe out alcohol and carbon dioxide. This is fermentation — the discovery that turned spoilage into a gift and made beer, wine, mead, sake and cider possible long before anyone knew a microbe existed. Fermented drinks were profound for three reasons at once: they were safer than water, they carried calories that kept, and they produced an altered state that humans built rituals, religions and economies around. Some archaeologists argue beer, not bread, is why we settled down to farm grain. Each ferment is a partnership with a specific organism under specific conditions — Saccharomyces in the wine vat, a tangle of yeasts and molds in sake's rice, wild cultures in a sour ale. To ferment is to farm the unseen: to hand a liquid to microbes and trust them to return it transformed.",
      zh: "把压碎的葡萄、浸泡的谷物或稀释的蜂蜜，留在温暖的罐中，看不见的酵母便开始吃糖，呼出酒精与二氧化碳。这就是发酵——把腐败变成馈赠的发现，让啤酒、葡萄酒、蜂蜜酒、清酒与苹果酒，早在任何人知道微生物存在之前，便成为可能。发酵饮品同时因三个原因而意义深远：它们比水安全，它们携带能保存的热量，它们产生一种被人类用以建立仪式、宗教与经济的改变状态。一些考古学家主张，是啤酒、而非面包，让我们定居下来种植谷物。每一次发酵，都是在特定条件下与一种特定生物的合伙——葡萄酒槽中的酿酒酵母，清酒米中酵母与霉菌的纠缠，酸啤里的野生菌群。发酵，是耕种那看不见之物：把一份液体交给微生物，并信任它们将它转化后归还。",
    },
  },
  {
    num: "08", id: "spirits", family: "gold",
    title: { en: "Distilled Spirits", zh: "蒸馏烈酒" },
    sub: { en: "When chemistry learned to concentrate fire", zh: "当化学学会浓缩火" },
    body: {
      en: "Fermentation has a hard ceiling: around 15% alcohol, the yeast poison themselves on their own waste. To go further you need distillation — heating a ferment until the alcohol, which boils before water, rises as vapor and is captured, cooled and collected far stronger than it began. Perfected by medieval alchemists chasing the 'water of life' (aqua vitae, the root of whisky, vodka and eau-de-vie alike), distillation turned every regional ferment into a spirit: grain into whisky and vodka, sugarcane into rum, grapes into brandy, agave into tequila, sorghum into baijiu, juniper-flavored grain into gin. Concentrated alcohol could survive long voyages, store value, anesthetize and disinfect — and it carried, in its strength, both the engine of global trade and the wreckage of addiction. A spirit is the same simple molecule as in beer, merely gathered: proof that to change a drink's meaning, sometimes you only have to change its dose.",
      zh: "发酵有一道硬上限：约 15% 的酒精，酵母会在自己的废物中毒死自己。要走得更远，你需要蒸馏——把发酵液加热，直到沸点低于水的酒精化作蒸气升起，被捕获、冷却、收集，比起初浓烈得多。由追寻「生命之水」（aqua vitae，威士忌、伏特加与生命之水的共同词根）的中世纪炼金术士所完善，蒸馏把每一种地方性发酵物变成烈酒：谷物成威士忌与伏特加，甘蔗成朗姆，葡萄成白兰地，龙舌兰成特基拉，高粱成白酒，杜松调味的谷物成金酒。浓缩的酒精能熬过漫长航程、储存价值、麻醉与消毒——而它在自身的烈度里，既携带着全球贸易的引擎，也携带着成瘾的残骸。一杯烈酒，与啤酒中是同一个简单分子，只是被聚集起来：一个证明——要改变一种饮品的意义，有时你只需改变它的剂量。",
    },
  },
  {
    num: "09", id: "juice", family: "coffee",
    title: { en: "Juices & Natural Drinks", zh: "果蔬汁与天然饮品" },
    sub: { en: "The vitamin, the harvest, and the problem of time", zh: "维生素、收成，与时间的问题" },
    body: {
      en: "Pressing fruit or steeping herbs is the most direct beverage of all: take the plant's water, sugars, acids and vitamins, and drink them. For most of history juice was a seasonal, local luxury — you drank an orange where oranges grew, in the weeks they ripened. The deep problem of natural drinks is time: the moment a fruit is cut, enzymes, microbes and oxygen begin to undo it. The history of juice is therefore a history of preservation technology — pasteurization, refrigeration, concentration, aseptic packaging, the frozen orange-juice concentrate that built Florida. Each method trades something: fresh vitamin C for shelf life, the living tang of the harvest for a standardized year-round product. Herbal infusions follow the same logic on the medicinal side, extracting a plant's active compounds for the body rather than the palate. Natural drinks are where beverage meets nutrition most directly — and where we confront how much of 'natural' survives the journey from field to carton.",
      zh: "榨取果实或浸泡草本，是最直接的饮品：取植物的水、糖、酸与维生素，喝下它们。历史的大部分时间里，果汁是季节性的、本地的奢侈——你在橙子生长之处、在它成熟的那几周喝橙子。天然饮品的深层问题是时间：果实被切开的那一刻，酶、微生物与氧气便开始拆解它。因此，果汁的历史，是一部保鲜技术的历史——巴氏杀菌、冷藏、浓缩、无菌包装、那建起佛罗里达的冷冻橙汁浓缩物。每一种方法都有所交换：以新鲜的维生素 C 换货架寿命，以收成鲜活的酸劲换一种标准化的全年产品。草本浸泡物在药用一侧遵循同样的逻辑，为身体、而非味蕾，萃取植物的活性化合物。天然饮品，是饮料与营养最直接相遇之处——也是我们直面「天然」有多少能熬过从田野到纸盒之旅的地方。",
    },
  },
  {
    num: "10", id: "soft", family: "wine",
    title: { en: "Soft Drinks", zh: "软饮料" },
    sub: { en: "Sugar, bubbles, and the invention of a craving", zh: "糖、气泡，与一种渴望的发明" },
    body: {
      en: "The soft drink was born when pharmacists learned to dissolve carbon dioxide into sweetened water, mimicking the prized fizz of natural mineral springs. What began as a health tonic at the soda fountain became, in the twentieth century, the most successful flavor-engineering project in history. A modern cola is a precisely tuned machine: sugar for reward, acid for brightness, caffeine for a mild lift, carbonation for the pleasurable sting, and a secret blend of aromatics for identity — all calibrated to a 'bliss point' that maximizes craving without satiety. Around it grew the apparatus of modern consumer capitalism: global brands, ubiquitous distribution, billion-dollar advertising, and a logo recognized in more places than any flag. Soft drinks proved that a beverage need not be safer, more nutritious or even natural to conquer the world — it need only be cheap, consistent, pleasurable and everywhere. They are the purest expression of the drink as designed desire.",
      zh: "软饮料诞生于药剂师学会把二氧化碳溶入加糖的水、模仿天然矿泉珍贵气泡之时。起初是汽水机旁的健康补剂，到了二十世纪，它成为历史上最成功的风味工程项目。一瓶现代可乐是一台被精确调校的机器：糖以奖赏，酸以明亮，咖啡因以微微提神，碳酸以愉悦的刺痛，一份秘密的芳香混合以身份——全部被校准到一个「极乐点」，在不致饱腻的前提下最大化渴望。围绕它，生长出现代消费资本主义的全套机器：全球品牌、无处不在的分销、十亿美元的广告、以及一个比任何旗帜都更被广泛认得的标志。软饮料证明：一种饮品无需更安全、更营养、甚至无需天然，便能征服世界——它只需便宜、一致、愉悦、且无处不在。它们是「饮品作为被设计之欲望」最纯粹的表达。",
    },
  },
  {
    num: "11", id: "energy", family: "tea",
    title: { en: "Energy Drinks", zh: "能量饮料" },
    sub: { en: "The biology of borrowed alertness", zh: "被借来的清醒之生物学" },
    body: {
      en: "An energy drink is a soft drink with a thesis: that alertness can be bought by the can. Its active idea is old — caffeine — but its dose and packaging are aggressively modern. Caffeine works by deception: it is shaped just like adenosine, the molecule that accumulates in your brain through the day and makes you feel tired, so it slips into adenosine's receptors and blocks the fatigue signal. You do not gain energy; you mute the perception of its absence, and the debt comes due later. Around this trick the energy-drink industry layered taurine, B-vitamins, sugar and herbal stimulants, and a marketing language of performance, extremity and the conquest of sleep. The category reveals something honest and slightly grim about modern life: a global market, worth tens of billions, built on selling people back the wakefulness that overwork, screens and short nights have taken from them. It is the beverage as performance-enhancing drug, sold without a prescription.",
      zh: "能量饮料是一种带论点的软饮料：清醒可以按罐购买。它的活性理念是古老的——咖啡因——但它的剂量与包装是激进地现代。咖啡因以欺骗运作：它的形状恰如腺苷，那个整天在你脑中累积、使你感到疲惫的分子，于是它溜进腺苷的受体，阻断疲劳信号。你并未获得能量；你只是让「能量缺席」的感知静音，而账，稍后到期。围绕这一把戏，能量饮料产业叠加了牛磺酸、B 族维生素、糖与草本兴奋剂，以及一套关于表现、极限与征服睡眠的营销语言。这个品类揭示了关于现代生活某种诚实而略显阴沉之事：一个价值数百亿、建立在「把过劳、屏幕与短夜从人们手中夺走的清醒，再卖回给他们」之上的全球市场。它是饮品作为增强表现的药物，无需处方便可出售。",
    },
  },
  {
    num: "12", id: "functional", family: "tea",
    title: { en: "Functional Beverages", zh: "功能饮品" },
    sub: { en: "When a drink becomes a health system", zh: "当一杯饮品成为一套健康系统" },
    body: {
      en: "The newest category of drink asks the body what it needs and tries to answer in a bottle. Functional beverages — protein shakes for muscle, probiotic and kombucha drinks for the gut, electrolyte mixes for sweat, nootropic blends for focus, adaptogen tonics for stress — treat the drink not as pleasure or hydration but as a delivery system for a measured effect. Some of this is real physiology: athletes genuinely need electrolytes and protein; the gut microbiome genuinely responds to live cultures. Much of it is hope and marketing wearing the language of science, selling vague 'wellness' at a premium. But the underlying ambition is serious and may define the next century of drinks: a beverage personalized to your biometrics, your microbiome, your deficiencies and your goals — nutrition as software, downloaded by the glass. The functional drink is where the ancient medicinal beverage meets the data of the quantified body, for better and for hype.",
      zh: "最新的一类饮品，会问身体需要什么，并试图用一只瓶子回答。功能饮品——为肌肉的蛋白奶昔、为肠道的益生菌与康普茶、为流汗的电解质、为专注的益智配方、为压力的适应原补剂——把饮品当作的不是愉悦或补水，而是一套递送被测量之效的系统。其中一些是真实的生理学：运动员确实需要电解质与蛋白；肠道微生物组确实对活菌有反应。其中很多则是穿着科学语言的希望与营销，以溢价兜售含糊的「养生」。但底层的野心是严肃的，并可能定义下一个世纪的饮品：一种因你的生物指标、你的微生物组、你的缺乏与你的目标而个性化的饮料——营养作为软件，一杯一杯地下载。功能饮品，是古老的药用饮品与被量化之身体的数据相遇之处——无论是为了更好，还是为了炒作。",
    },
  },
  {
    num: "13", id: "chemistry", family: "water",
    title: { en: "The Chemistry of Drinks", zh: "饮品的化学" },
    sub: { en: "The molecular architecture of flavor", zh: "风味的分子建筑" },
    body: {
      en: "Strip away the culture and a drink is a solution: water carrying a few classes of molecule, each doing a specific job on the tongue and brain. Sugars (sucrose, fructose, glucose) bind sweetness receptors and deliver reward and calories. Acids (citric, malic, acetic, carbonic) trigger sourness and a sensation of freshness. Ethanol — the only psychoactive macro-ingredient we routinely drink — carries warmth, body and intoxication. Caffeine and its cousins block fatigue. Bitter compounds, tannins and alkaloids, warn of toxins yet become acquired pleasures. And carbonation is itself a flavor: dissolved CO2 forms carbonic acid that the tongue reads as a sharp, prickling brightness. Above all this float the aromatics — hundreds of volatile molecules, present in mere parts per billion, that the nose reads as 'rose', 'roast', 'citrus', 'smoke'. Most of what we call taste is actually smell. A beverage is chemistry composed like music: a few bass notes of sugar and acid under a shimmering chord of aroma.",
      zh: "剥去文化，一杯饮品是一份溶液：水承载着几类分子，每一类都在舌头与大脑上做着一项特定的工作。糖（蔗糖、果糖、葡萄糖）结合甜味受体，递送奖赏与热量。酸（柠檬酸、苹果酸、乙酸、碳酸）触发酸味与一种新鲜之感。乙醇——我们唯一日常饮用的精神活性主成分——携带温暖、酒体与醉意。咖啡因及其表亲阻断疲劳。苦味化合物、单宁与生物碱，警告毒素，却成为后天习得的愉悦。而碳酸本身就是一种风味：溶解的二氧化碳形成碳酸，被舌头读作一种尖锐、刺麻的明亮。在这一切之上漂浮着芳香物——数百种挥发性分子，仅以十亿分之几存在，被鼻子读作「玫瑰」「焙烤」「柑橘」「烟熏」。我们称之为「味道」的大部分，其实是嗅觉。一杯饮品是被像音乐一样谱写的化学：几个糖与酸的低音，之下托着一段闪烁的香气和弦。",
    },
  },
  {
    num: "14", id: "taste", family: "wine",
    title: { en: "The Biology of Taste", zh: "味觉的生物学" },
    sub: { en: "Why a tongue likes what it likes", zh: "为何舌头偏爱它所偏爱的" },
    body: {
      en: "Taste is not a luxury sense; it is an ancient chemical alarm system repurposed for pleasure. The tongue reads only five basic tastes, and each is a verdict from evolution. Sweetness says 'energy, safe, eat' — which is why sugar is so hard to resist. Saltiness tracks the minerals the body must balance. Sourness flags acidity and unripeness, a useful caution that we have learned to enjoy in moderation. Bitterness is a blunt poison-detector — most plant toxins are bitter — which is why a child recoils from coffee, beer and dark greens, and why learning to love them is a cultural rite of passage. Umami, the savory taste of glutamate, signals protein. Onto these five, the nose layers thousands of aromas, and the brain adds temperature, texture, fizz, astringency and memory. We do not taste a drink so much as construct it, in the mind, from a flood of signals. To understand why humans love wine, coffee or cola is to understand a brain rewarding, and overriding, its own ancient warnings.",
      zh: "味觉不是一种奢侈的感官；它是一套古老的化学警报系统，被重新用于愉悦。舌头只读取五种基本味道，每一种都是来自演化的裁决。甜说「能量、安全、吃」——这正是糖如此难以抗拒的原因。咸追踪身体必须平衡的矿物质。酸标记酸度与未熟，一种有用的警告，我们已学会适度地享受它。苦是一个粗钝的毒物探测器——多数植物毒素是苦的——这正是孩子对咖啡、啤酒与深色蔬菜退避三舍、而学会爱上它们是一种文化成年礼的原因。鲜，谷氨酸的味道，信号着蛋白质。在这五者之上，鼻子叠加了数千种香气，大脑又加上温度、质地、气泡、涩感与记忆。我们与其说是尝一杯饮品，不如说是在心中、从一股信号的洪流里把它构建出来。要理解人类为何爱葡萄酒、咖啡或可乐，就是要理解一个大脑在奖赏、并凌驾于它自己古老的警告之上。",
    },
  },
  {
    num: "15", id: "economics", family: "gold",
    title: { en: "The Economics of Beverages", zh: "饮品的经济学" },
    sub: { en: "Drinks that drew the trade routes of the world", zh: "划出世界贸易路线的饮品" },
    body: {
      en: "Few forces have redrawn the map as ruthlessly as the demand for drinks. Sugar, tea, coffee and cocoa were the engines and the cargo of the colonial economy: plantations carved from rainforest, worked by enslaved and indentured millions, feeding a European craving that hardened into addiction and tax revenue. The British East India Company effectively ran a subcontinent to secure its tea; the Boston Tea Party was a tax revolt over a beverage; the Opium Wars were fought to balance the silver China earned selling tea. Today the same plants anchor vast global supply chains — beans graded and shipped from tropical highlands to roasters and bottlers, value multiplying at every step while the farmer at the origin often earns least. A handful of corporations command the soft-drink, beer and spirits markets worldwide. To follow a coffee bean or a tea leaf from mountainside to mug is to trace the wiring of globalization itself: drinks were never just refreshment, they were commodities that financed empires and still move oceans of money.",
      zh: "很少有力量像对饮品的需求那样冷酷地重绘地图。糖、茶、咖啡与可可，是殖民经济的引擎，也是它的货物：从雨林中开辟的种植园，由数百万被奴役与契约的人耕作，喂养着一种硬化为成瘾与税收的欧洲渴望。英国东印度公司实质上经营着一个次大陆，以确保它的茶；波士顿倾茶事件是一场围绕饮品的抗税；鸦片战争之所以开打，是为了平衡中国卖茶赚得的白银。今日，同样的植物锚定着庞大的全球供应链——豆子被分级、从热带高地运往烘焙者与装瓶者，价值在每一步翻倍，而源头的农民往往挣得最少。少数几家公司主宰着全球的软饮料、啤酒与烈酒市场。追随一颗咖啡豆或一片茶叶，从山坡到杯中，就是描摹全球化本身的接线：饮品从来不只是解渴，它们是资助过帝国、至今仍调动着汪洋金钱的商品。",
    },
  },
  {
    num: "16", id: "culture", family: "wine",
    title: { en: "Drinks & Culture", zh: "饮品与文化" },
    sub: { en: "The glass as a social technology", zh: "作为社会技术的杯子" },
    body: {
      en: "Almost no human gathering happens dry. We toast a marriage, pour a libation to the dead, share tea to make peace, buy a round to make friends, break a fast with sweet drinks, take wine as the literal blood of a god. A beverage is one of humanity's oldest social technologies: a shared cup lowers suspicion, marks a threshold, and turns strangers into guests. The form the drink takes encodes a culture's deepest values — the meditative precision of the Japanese tea ceremony, the boisterous democracy of the pub, the hospitality of Arabic coffee poured for a visitor, the communion wine that binds a congregation. Drinks also mark identity and exclusion: who may drink what, with whom, and when, has always been a map of class, gender, religion and age. To offer someone a drink is to offer a small contract of trust; to refuse one can be an insult. Long after the chemistry is forgotten, the ritual remains — because the real function of most drinking was never the liquid, but the bond it built.",
      zh: "几乎没有哪一场人类的聚会是干的。我们为婚姻举杯，为逝者奠酒，以共饮一茶来讲和，买一轮酒来交友，以甜饮开斋，以葡萄酒为一位神的字面之血。饮品是人类最古老的社会技术之一：一只共享的杯子降低猜疑，标记一道门槛，把陌生人变成宾客。饮品所取的形式，编码着一种文化最深的价值——日本茶道冥想般的精确，酒馆喧闹的民主，为访客斟上的阿拉伯咖啡之好客，把会众联结起来的圣餐之酒。饮品也标记身份与排斥：谁可以喝什么、与谁、何时，从来都是一张阶级、性别、宗教与年龄的地图。请某人喝一杯，是递上一份小小的信任契约；拒绝一杯，可能是一种侮辱。在化学早已被遗忘之后，仪式仍然留存——因为多数饮用真正的功能，从来不是那液体，而是它所建立的联结。",
    },
  },
  {
    num: "17", id: "future", family: "tea",
    title: { en: "The Future of Beverages", zh: "饮品的未来" },
    sub: { en: "What will humanity drink in a hundred years?", zh: "百年之后，人类将喝什么？" },
    body: {
      en: "The next century of drinks is being prototyped now, along four lines at once. Personalization: beverages tuned to your DNA, microbiome and real-time biometrics, dosing exactly the caffeine, electrolytes or nutrients your body reports it needs. Synthesis: flavors and even alcohols built molecule by molecule — lab-grown 'wine' aged in days, dealcoholized spirits that still taste of oak and smoke, sweetness without sugar's metabolic cost. AI design: models that read millions of flavor compounds and propose drinks no human would blend, optimizing a target sensation the way a chemist optimizes a reaction. Sustainability: the quiet emergency behind it all, as coffee and cocoa belts shrink under climate change and the water and land cost of every crop comes due — pushing cultured cacao, drought-resistant beans, and drinks engineered to need less of a warming planet. The open question is not whether these arrive, but what is lost: if a drink can be perfectly optimized and synthesized, does it still carry the terroir, the ritual and the story that made beverages matter in the first place?",
      zh: "饮品的下一个世纪正被原型化于此刻，同时沿着四条线。个性化：因你的 DNA、微生物组与实时生物指标而调校的饮料，精确配给你身体报告所需的咖啡因、电解质或营养。合成：风味、乃至酒精，被一个分子一个分子地构建——数日陈成的实验室「葡萄酒」，脱醇却仍尝得出橡木与烟熏的烈酒，没有糖之代谢代价的甜。AI 设计：阅读数百万种风味化合物、提出人类不会去调配之饮品的模型，像化学家优化一个反应那样优化一种目标感受。可持续：这一切背后安静的紧急状态，随着咖啡与可可带在气候变化下萎缩、每一种作物的水与土地代价到期——推动着培养可可、抗旱豆种、与被设计为更少索取一颗正在变暖之行星的饮品。悬而未决的问题不是这些是否到来，而是什么被失去：若一杯饮品能被完美地优化与合成，它是否仍承载着那最初使饮品重要的风土、仪式与故事？",
    },
  },
];

/* ============================================================
   DRINKCARDS — generic interactive card grids for 8 sections
   keyed by set name; engine passes <DrinkCards set="water" />
   ============================================================ */
export type DrinkCard = { key: string; name: Bi; tag: Bi; body: Bi; accent: string };
export const CARD_SETS: Record<string, { intro: Bi; items: DrinkCard[] }> = {
  water: {
    intro: { en: "Five forms of the one indispensable drink — and the engineering behind each.", zh: "唯一不可或缺之饮的五种形态——以及每一种背后的工程。" },
    items: [
      { key: "river", name: { en: "Rivers & rain", zh: "河流与雨水" }, tag: { en: "The first source", zh: "最初的水源" }, body: { en: "Surface water built every early city — and carried every early plague. Abundant, free, and dangerous.", zh: "地表水建起了每一座早期城市——也携带着每一场早期瘟疫。丰沛、免费，且危险。" }, accent: "#5fc9d6" },
      { key: "spring", name: { en: "Springs", zh: "泉水" }, tag: { en: "Filtered by stone", zh: "被岩石过滤" }, body: { en: "Groundwater pushed up clean and mineral-rich; revered, named, and later bottled as 'natural mineral water'.", zh: "地下水被推涌而出，洁净而富含矿物；被尊崇、被命名，后来作为「天然矿泉水」被装瓶。" }, accent: "#9fe0e8" },
      { key: "well", name: { en: "Wells & cisterns", zh: "水井与蓄水池" }, tag: { en: "Stored thirst", zh: "被储存的口渴" }, body: { en: "Digging and storing water freed settlements from the riverbank — the first infrastructure of thirst.", zh: "挖掘与储水，把聚落从河岸解放——口渴的第一项基础设施。" }, accent: "#3aa8b8" },
      { key: "purify", name: { en: "Purification", zh: "净化" }, tag: { en: "1850s →", zh: "1850 年代起" }, body: { en: "Filtration and chlorination broke the link between water and epidemic — among the greatest public-health wins ever.", zh: "过滤与氯化打断了水与流行病之间的联系——史上最伟大的公共卫生胜利之一。" }, accent: "#6fc08a" },
      { key: "bottled", name: { en: "Bottled water", zh: "瓶装水" }, tag: { en: "A $300B market", zh: "三千亿美元市场" }, body: { en: "Once tap water was safe, we re-sold it in plastic, branded by mountain and spring. The drink with the highest markup of all.", zh: "一旦自来水安全，我们便把它装进塑料、以高山与泉水为品牌再卖出。所有饮品中加价最高的一种。" }, accent: "#e3b341" },
    ],
  },
  cocoa: {
    intro: { en: "From a bitter Mesoamerican sacrament to the world's comfort drink.", zh: "从中美洲苦涩的圣礼，到世界的慰藉之饮。" },
    items: [
      { key: "xocolatl", name: { en: "Xocolātl", zh: "苦水（Xocolātl）" }, tag: { en: "Maya & Aztec", zh: "玛雅与阿兹特克" }, body: { en: "Roasted cacao whipped with water, chili and spice — frothy, bitter, sacred. Beans served as currency.", zh: "烘烤可可与水、辣椒、香料打成——起泡、苦涩、神圣。豆子充当货币。" }, accent: "#8a5a3c" },
      { key: "sweet", name: { en: "Sweetened cocoa", zh: "加糖可可" }, tag: { en: "17th-c. Europe", zh: "17 世纪欧洲" }, body: { en: "European sugar and milk turned the bitter ritual liquid into a warm courtly luxury.", zh: "欧洲的糖与牛奶，把苦涩的仪式之液变成温暖的宫廷奢侈。" }, accent: "#a87450" },
      { key: "dutch", name: { en: "Dutch process", zh: "荷兰式处理" }, tag: { en: "1828", zh: "1828" }, body: { en: "Alkalizing and pressing out cocoa butter made smooth, cheap, mass-market drinking chocolate.", zh: "碱化并压出可可脂，造出顺滑、廉价、大众市场的饮用巧克力。" }, accent: "#c9863f" },
      { key: "theobromine", name: { en: "Theobromine", zh: "可可碱" }, tag: { en: "The molecule", zh: "那个分子" }, body: { en: "Caffeine's gentle cousin, plus mood-touching compounds — the quiet chemistry behind cocoa's comfort.", zh: "咖啡因温和的表亲，加上触动情绪的化合物——可可慰藉背后安静的化学。" }, accent: "#f0c98a" },
    ],
  },
  juice: {
    intro: { en: "The plant's own water — and the long war against the clock.", zh: "植物自身的水——以及一场与时钟的漫长战争。" },
    items: [
      { key: "fruit", name: { en: "Fruit juice", zh: "果汁" }, tag: { en: "Sugar + vitamin C", zh: "糖 + 维生素 C" }, body: { en: "Direct, seasonal, perishable. The fresh tang of the harvest — gone within days of pressing.", zh: "直接、季节性、易腐。收成鲜活的酸劲——榨取后数日内消逝。" }, accent: "#e0a85f" },
      { key: "veg", name: { en: "Vegetable juice", zh: "蔬菜汁" }, tag: { en: "Savory & green", zh: "咸鲜与青翠" }, body: { en: "Lower sugar, higher minerals; a 20th-century health idea pressed from celery, tomato and leaf.", zh: "更低的糖，更高的矿物；一个 20 世纪的健康理念，从芹菜、番茄与叶片中榨出。" }, accent: "#6fc08a" },
      { key: "herbal", name: { en: "Herbal infusions", zh: "草本浸泡" }, tag: { en: "Medicine first", zh: "先是药" }, body: { en: "Steeping leaves, roots and flowers for the body, not the palate — the oldest pharmacy is a teapot.", zh: "为身体、而非味蕾，浸泡叶、根与花——最古老的药房是一只茶壶。" }, accent: "#4fa86b" },
      { key: "preserve", name: { en: "Preservation", zh: "保鲜" }, tag: { en: "The real industry", zh: "真正的产业" }, body: { en: "Pasteurization, concentration and aseptic packs trade fresh vitamins for a year-round shelf.", zh: "巴氏杀菌、浓缩与无菌包装，以新鲜的维生素换取全年的货架。" }, accent: "#e3b341" },
    ],
  },
  soft: {
    intro: { en: "Sugar, acid, fizz and a secret aroma — calibrated to a bliss point.", zh: "糖、酸、气泡与一份秘密香气——被校准到极乐点。" },
    items: [
      { key: "carbonation", name: { en: "Carbonation", zh: "碳酸化" }, tag: { en: "1767", zh: "1767" }, body: { en: "Dissolving CO2 mimicked prized mineral springs; the pleasurable sting is carbonic acid on the tongue.", zh: "溶入二氧化碳，模仿珍贵的矿泉；那愉悦的刺痛，是舌上的碳酸。" }, accent: "#5fc9d6" },
      { key: "cola", name: { en: "The cola formula", zh: "可乐配方" }, tag: { en: "Bliss point", zh: "极乐点" }, body: { en: "Sugar, acid, caffeine, carbonation and a secret aromatic blend, tuned to maximize craving without satiety.", zh: "糖、酸、咖啡因、碳酸与一份秘密香气混合，被调校以最大化渴望而不致饱腻。" }, accent: "#b23a5b" },
      { key: "brand", name: { en: "Global brands", zh: "全球品牌" }, tag: { en: "Logo > flag", zh: "标志胜过旗帜" }, body: { en: "Ubiquitous distribution and billion-dollar advertising made the bottle one of the most recognized objects on Earth.", zh: "无处不在的分销与十亿美元的广告，把瓶子变成地球上最被认得的物件之一。" }, accent: "#c9863f" },
      { key: "flavor", name: { en: "Flavor engineering", zh: "风味工程" }, tag: { en: "PPB precision", zh: "十亿分之一的精度" }, body: { en: "Modern labs blend hundreds of aroma compounds to design a craving — the drink as pure manufactured desire.", zh: "现代实验室调配数百种香气化合物，去设计一种渴望——饮品作为纯粹被制造的欲望。" }, accent: "#e3b341" },
    ],
  },
  energy: {
    intro: { en: "Alertness, sold by the can — and the debt that comes due later.", zh: "按罐出售的清醒——以及稍后到期的债。" },
    items: [
      { key: "caffeine", name: { en: "Caffeine", zh: "咖啡因" }, tag: { en: "Adenosine blocker", zh: "腺苷阻断剂" }, body: { en: "Shaped like adenosine, it slips into the fatigue receptor and mutes tiredness — borrowed, not made, energy.", zh: "形如腺苷，它溜进疲劳受体、让困倦静音——被借来的、而非被造出的能量。" }, accent: "#4fa86b" },
      { key: "taurine", name: { en: "Taurine & B-vitamins", zh: "牛磺酸与 B 族" }, tag: { en: "The supporting cast", zh: "配角" }, body: { en: "Added for a metabolic and marketing boost; the science is modest, the branding is not.", zh: "为代谢与营销的提振而添加；科学是温和的，品牌则不然。" }, accent: "#e3b341" },
      { key: "sugar", name: { en: "Sugar rush", zh: "糖的冲击" }, tag: { en: "Fast fuel", zh: "快速燃料" }, body: { en: "A heavy sugar dose delivers an immediate lift — and the crash that drives the next can.", zh: "重剂量的糖带来即时的提振——以及那驱动下一罐的崩落。" }, accent: "#c9863f" },
      { key: "performance", name: { en: "Performance myth", zh: "表现神话" }, tag: { en: "Selling sleep back", zh: "把睡眠卖回" }, body: { en: "A tens-of-billions market built on selling back the wakefulness overwork and screens have taken.", zh: "一个数百亿的市场，建立在把过劳与屏幕夺走的清醒、再卖回给人之上。" }, accent: "#b23a5b" },
    ],
  },
  functional: {
    intro: { en: "Nutrition as software — the drink as a delivery system for a measured effect.", zh: "营养作为软件——饮品作为递送被测量之效的系统。" },
    items: [
      { key: "protein", name: { en: "Protein drinks", zh: "蛋白饮品" }, tag: { en: "Muscle", zh: "肌肉" }, body: { en: "Whey, soy or pea protein in liquid form — real physiology for athletes, recovery in a bottle.", zh: "乳清、大豆或豌豆蛋白的液体形式——对运动员是真实的生理学，瓶中的恢复。" }, accent: "#e3b341" },
      { key: "probiotic", name: { en: "Probiotics & kombucha", zh: "益生菌与康普茶" }, tag: { en: "Gut", zh: "肠道" }, body: { en: "Live cultures that genuinely shift the microbiome — the oldest ferment, rebranded as wellness.", zh: "真正改变微生物组的活菌——最古老的发酵，被重新包装为养生。" }, accent: "#6fc08a" },
      { key: "nootropic", name: { en: "Nootropics", zh: "益智饮品" }, tag: { en: "Focus", zh: "专注" }, body: { en: "Adaptogens, L-theanine and stimulant blends promising clarity; part pharmacology, part hope.", zh: "适应原、茶氨酸与兴奋剂混合，许诺清醒；一半药理，一半希望。" }, accent: "#4fa86b" },
      { key: "personalized", name: { en: "Personalized nutrition", zh: "个性化营养" }, tag: { en: "The frontier", zh: "前沿" }, body: { en: "Drinks tuned to your biometrics and microbiome — nutrition downloaded by the glass.", zh: "因你的生物指标与微生物组而调校的饮品——一杯一杯下载的营养。" }, accent: "#5fc9d6" },
    ],
  },
  culture: {
    intro: { en: "The shared cup as one of humanity's oldest social technologies.", zh: "共享的杯子，作为人类最古老的社会技术之一。" },
    items: [
      { key: "ceremony", name: { en: "Ceremony", zh: "仪式" }, tag: { en: "Marking thresholds", zh: "标记门槛" }, body: { en: "The toast, the tea ceremony, the libation — a drink turns an ordinary moment into a marked one.", zh: "举杯、茶道、奠酒——一杯饮品把寻常的一刻变成被标记的一刻。" }, accent: "#b23a5b" },
      { key: "religion", name: { en: "Religion", zh: "宗教" }, tag: { en: "Sacred liquid", zh: "神圣之液" }, body: { en: "Communion wine, ritual cacao, sacramental water — the drink as the literal substance of belief.", zh: "圣餐酒、仪式可可、圣水——饮品作为信仰字面的实体。" }, accent: "#8f2a45" },
      { key: "hospitality", name: { en: "Hospitality", zh: "好客" }, tag: { en: "Welcome", zh: "欢迎" }, body: { en: "Arabic coffee for a guest, a shared round, tea to make peace — offering a drink is offering trust.", zh: "为客人的阿拉伯咖啡、共饮的一轮、讲和的一茶——请人喝一杯，是递上信任。" }, accent: "#c9863f" },
      { key: "identity", name: { en: "Identity & exclusion", zh: "身份与排斥" }, tag: { en: "Who drinks what", zh: "谁喝什么" }, body: { en: "Who may drink what, with whom and when has always mapped class, gender, age and faith.", zh: "谁可以喝什么、与谁、何时，从来都映射着阶级、性别、年龄与信仰。" }, accent: "#e591a8" },
    ],
  },
  future: {
    intro: { en: "Four lines along which the next century of drinks is being prototyped.", zh: "饮品的下一个世纪正被原型化的四条线。" },
    items: [
      { key: "personal", name: { en: "Personalized", zh: "个性化" }, tag: { en: "DNA + microbiome", zh: "DNA + 微生物组" }, body: { en: "Beverages dosed to your biometrics in real time — exactly the caffeine, electrolytes and nutrients you need.", zh: "实时按你的生物指标配给的饮料——恰好你所需的咖啡因、电解质与营养。" }, accent: "#5fc9d6" },
      { key: "synthetic", name: { en: "Synthetic & lab-grown", zh: "合成与实验室培养" }, tag: { en: "Molecule by molecule", zh: "逐分子" }, body: { en: "Wine aged in days, oak-and-smoke spirits without alcohol, sweetness without sugar's metabolic cost.", zh: "数日陈成的葡萄酒、无酒精却有橡木与烟熏的烈酒、无糖之代谢代价的甜。" }, accent: "#9bd9a8" },
      { key: "ai", name: { en: "AI-designed flavor", zh: "AI 设计的风味" }, tag: { en: "Beyond intuition", zh: "超越直觉" }, body: { en: "Models reading millions of compounds propose blends no human would dare, optimizing a target sensation.", zh: "阅读数百万种化合物的模型，提出人类不敢尝试的调配，优化一种目标感受。" }, accent: "#f0c860" },
      { key: "sustain", name: { en: "Sustainable", zh: "可持续" }, tag: { en: "The quiet emergency", zh: "安静的紧急状态" }, body: { en: "As coffee and cocoa belts shrink under climate change, drought-resistant and cultured crops become survival.", zh: "随着咖啡与可可带在气候变化下萎缩，抗旱与培养作物成为求生。" }, accent: "#4fa86b" },
    ],
  },
};

/* ============================================================
   BEVERAGE FAMILY TREE — §01 (BeverageFamilyTree)
   ============================================================ */
export type FamilyNode = { key: string; name: Bi; gloss: Bi; members: Bi; accent: string };
export const BEVERAGE_FAMILIES: FamilyNode[] = [
  { key: "water",   name: { en: "Water",                zh: "水" },       gloss: { en: "Pure hydration; the baseline every other drink is measured against", zh: "纯粹补水；其他每一种饮品借以衡量的基线" }, members: { en: "Spring · mineral · bottled · purified", zh: "泉水 · 矿泉 · 瓶装 · 净化" }, accent: "#5fc9d6" },
  { key: "infused", name: { en: "Infusions",            zh: "浸泡物" },   gloss: { en: "A plant's chemistry extracted into hot or cold water", zh: "植物的化学被萃取进热水或冷水" }, members: { en: "Tea · coffee · cocoa · herbal tisanes", zh: "茶 · 咖啡 · 可可 · 草本茶" }, accent: "#6fc08a" },
  { key: "fermented", name: { en: "Ferments",           zh: "发酵物" },   gloss: { en: "Microbes rewrite sugar into alcohol, acid and fizz", zh: "微生物把糖改写为酒精、酸与气泡" }, members: { en: "Beer · wine · mead · sake · cider · kombucha", zh: "啤酒 · 葡萄酒 · 蜂蜜酒 · 清酒 · 苹果酒 · 康普茶" }, accent: "#b23a5b" },
  { key: "distilled", name: { en: "Spirits",            zh: "烈酒" },     gloss: { en: "Fermentation concentrated by heat into high-proof alcohol", zh: "发酵被热浓缩成高度酒精" }, members: { en: "Whisky · vodka · rum · gin · baijiu · tequila", zh: "威士忌 · 伏特加 · 朗姆 · 金酒 · 白酒 · 特基拉" }, accent: "#c2941f" },
  { key: "stimulant", name: { en: "Stimulants",         zh: "兴奋剂饮品" }, gloss: { en: "Engineered around a molecule that acts on the brain", zh: "围绕一个作用于大脑的分子而设计" }, members: { en: "Soft drinks · energy drinks · cola", zh: "软饮料 · 能量饮料 · 可乐" }, accent: "#e3b341" },
  { key: "nutritional", name: { en: "Nutritional & functional", zh: "营养与功能" }, gloss: { en: "Calories, protein or measured effect delivered in liquid", zh: "以液体递送热量、蛋白或被测量之效" }, members: { en: "Juice · milk · protein · probiotic · electrolyte", zh: "果汁 · 奶 · 蛋白 · 益生菌 · 电解质" }, accent: "#e0a85f" },
];

/* ============================================================
   TIMELINE — §03 (BeverageTimeline) — 10,000 years
   ============================================================ */
export type TimelineEra = { key: string; year: Bi; name: Bi; gloss: Bi; accent: string };
export const TIMELINE_ERAS: TimelineEra[] = [
  { key: "water",     year: { en: "~10,000 BCE", zh: "约前 10000" }, name: { en: "Ancient water",        zh: "远古之水" }, gloss: { en: "Rivers, springs, the first cupped hands; thirst shapes where humans settle", zh: "河流、泉水、第一双捧起的手；口渴塑造人类定居何处" }, accent: "#5fc9d6" },
  { key: "ferment",   year: { en: "~7000 BCE",  zh: "约前 7000" },  name: { en: "Fermented drinks",     zh: "发酵饮品" }, gloss: { en: "Neolithic beer, wine and mead — humanity's first biotechnology; perhaps why we farmed", zh: "新石器的啤酒、葡萄酒与蜂蜜酒——人类第一项生物技术；或许是我们耕种的原因" }, accent: "#b23a5b" },
  { key: "tea",       year: { en: "~2700 BCE",  zh: "约前 2700" },  name: { en: "Tea",                  zh: "茶" },       gloss: { en: "Camellia sinensis brewed in China; teahouses, ceremony and a continent-spanning trade", zh: "中国冲泡的山茶；茶肆、茶道与一场横贯大陆的贸易" }, accent: "#6fc08a" },
  { key: "cocoa",     year: { en: "~1900 BCE",  zh: "约前 1900" },  name: { en: "Cacao",               zh: "可可" },     gloss: { en: "Mesoamerica whips a bitter sacred drink; beans become money and sacrament", zh: "中美洲打出一种苦涩的神圣饮品；豆子成为货币与圣礼" }, accent: "#8a5a3c" },
  { key: "coffee",    year: { en: "~1450 CE",   zh: "约 1450" },    name: { en: "Coffee",              zh: "咖啡" },     gloss: { en: "Brewed in Yemen, sweeping the world; the coffeehouse fuels the Enlightenment", zh: "在也门冲泡，席卷世界；咖啡馆为启蒙运动加燃料" }, accent: "#c9863f" },
  { key: "spirits",   year: { en: "~1100 CE",   zh: "约 1100" },    name: { en: "Distilled spirits",   zh: "蒸馏烈酒" }, gloss: { en: "Alchemists concentrate alcohol; spirits cross oceans, store value, and addict", zh: "炼金术士浓缩酒精；烈酒跨越海洋、储存价值、使人成瘾" }, accent: "#c2941f" },
  { key: "soft",      year: { en: "~1880 CE",   zh: "约 1880" },    name: { en: "Industrial soft drinks", zh: "工业软饮料" }, gloss: { en: "Carbonated sugar-water becomes the most successful flavor-engineering project in history", zh: "碳酸糖水成为历史上最成功的风味工程项目" }, accent: "#e3b341" },
  { key: "energy",    year: { en: "~1987 CE",   zh: "约 1987" },    name: { en: "Energy drinks",       zh: "能量饮料" }, gloss: { en: "Caffeine weaponized; a tens-of-billions market selling wakefulness by the can", zh: "咖啡因被武器化；一个按罐出售清醒的数百亿市场" }, accent: "#cf5a78" },
  { key: "functional",year: { en: "~2010 CE",   zh: "约 2010" },    name: { en: "Functional beverages", zh: "功能饮品" }, gloss: { en: "Protein, probiotic and nootropic drinks; the beverage as a delivery system", zh: "蛋白、益生菌与益智饮品；饮品作为递送系统" }, accent: "#4fa86b" },
  { key: "future",    year: { en: "203X →",     zh: "203X →" },     name: { en: "Future nutrition",    zh: "未来营养" }, gloss: { en: "Personalized, synthetic, AI-designed and sustainable drinks tuned to the body and the planet", zh: "因身体与行星而调校的个性化、合成、AI 设计与可持续饮品" }, accent: "#f0c860" },
];

/* ============================================================
   TEA OXIDATION SPECTRUM — §04 (TeaOxidation)
   ============================================================ */
export type TeaType = { key: string; name: Bi; oxidation: number; leaf: string; liquor: string; notes: Bi; chem: Bi };
export const TEA_TYPES: TeaType[] = [
  { key: "green",  name: { en: "Green tea",  zh: "绿茶" },   oxidation: 0.05, leaf: "#4fa86b", liquor: "#cfe08a", notes: { en: "Grassy, vegetal, fresh; heat-fixed to stop oxidation", zh: "青草、蔬菜、清新；以热杀青阻止氧化" }, chem: { en: "High catechins & L-theanine; bright, slightly astringent", zh: "高儿茶素与茶氨酸；明亮、略涩" } },
  { key: "white",  name: { en: "White tea",  zh: "白茶" },   oxidation: 0.15, leaf: "#9bd9a8", liquor: "#ecdfa8", notes: { en: "Delicate, sweet, barely processed buds", zh: "细腻、清甜、几乎未加工的芽" }, chem: { en: "Minimal handling; subtle, low-bitterness", zh: "最少处理；微妙、低苦" } },
  { key: "yellow", name: { en: "Yellow tea", zh: "黄茶" },   oxidation: 0.25, leaf: "#cab86a", liquor: "#e6c970", notes: { en: "Mellow, smooth; a slow 'sealed yellowing' step", zh: "醇和、顺滑；一道缓慢的「闷黄」工序" }, chem: { en: "Gentle warm oxidation softens the green edge", zh: "温和的氧化柔化了绿茶的锋芒" } },
  { key: "oolong", name: { en: "Oolong",     zh: "乌龙" },   oxidation: 0.5,  leaf: "#c9863f", liquor: "#d99a3f", notes: { en: "Floral to roasted; the deliberate in-between", zh: "从花香到焙烤；刻意的两者之间" }, chem: { en: "Partial oxidation builds complex aromatics", zh: "部分氧化构建复杂的芳香" } },
  { key: "black",  name: { en: "Black tea",  zh: "红茶" },   oxidation: 0.92, leaf: "#8f4a2a", liquor: "#a84a28", notes: { en: "Malty, brisk, full; fully oxidized", zh: "麦芽、爽利、饱满；完全氧化" }, chem: { en: "Catechins become theaflavins; bold, tannic", zh: "儿茶素转化为茶黄素；浓烈、单宁感强" } },
  { key: "puerh",  name: { en: "Pu-erh",     zh: "普洱" },   oxidation: 1.0,  leaf: "#5a3420", liquor: "#6b3a1f", notes: { en: "Earthy, deep; aged and microbially fermented for years", zh: "土质、深沉；陈放并经微生物发酵数年" }, chem: { en: "Post-fermentation by molds; mellows with age like wine", zh: "由霉菌后发酵；如葡萄酒般随年份醇化" } },
];

/* ============================================================
   COFFEE JOURNEY — §05 (CoffeeJourney)
   ============================================================ */
export type CoffeeOrigin = { key: string; name: Bi; profile: Bi; accent: string };
export const COFFEE_ORIGINS: CoffeeOrigin[] = [
  { key: "ethiopia", name: { en: "Ethiopia", zh: "埃塞俄比亚" }, profile: { en: "Floral, berry, tea-like; coffee's birthplace", zh: "花香、莓果、类茶；咖啡的诞生地" }, accent: "#cf5a78" },
  { key: "colombia", name: { en: "Colombia", zh: "哥伦比亚" }, profile: { en: "Balanced, caramel, nutty; the classic cup", zh: "平衡、焦糖、坚果；经典的一杯" }, accent: "#c9863f" },
  { key: "brazil",   name: { en: "Brazil",   zh: "巴西" },     profile: { en: "Chocolatey, low-acid, heavy body; the world's volume", zh: "巧克力、低酸、厚重酒体；世界的产量" }, accent: "#8a5a3c" },
  { key: "sumatra",  name: { en: "Sumatra",  zh: "苏门答腊" }, profile: { en: "Earthy, herbal, syrupy; wet-hulled funk", zh: "土质、草本、糖浆感；湿刨的独特风味" }, accent: "#6fc08a" },
];
export type RoastLevel = { key: string; name: Bi; level: number; color: string; gloss: Bi };
export const ROAST_LEVELS: RoastLevel[] = [
  { key: "light",  name: { en: "Light",  zh: "浅烘" }, level: 0.2, color: "#b9803f", gloss: { en: "Bright acidity, origin character, high caffeine", zh: "明亮的酸、产地特征、较高咖啡因" } },
  { key: "medium", name: { en: "Medium", zh: "中烘" }, level: 0.5, color: "#7a4a26", gloss: { en: "Balanced sweetness and body; the everyday roast", zh: "平衡的甜与酒体；日常的烘焙度" } },
  { key: "dark",   name: { en: "Dark",   zh: "深烘" }, level: 0.85, color: "#3a2114", gloss: { en: "Bittersweet, smoky, low acid; espresso and oils", zh: "苦甜、烟熏、低酸；意式与油脂" } },
];
export type BrewMethod = { key: string; name: Bi; ratio: Bi; gloss: Bi; accent: string };
export const BREW_METHODS: BrewMethod[] = [
  { key: "espresso", name: { en: "Espresso", zh: "意式浓缩" }, ratio: { en: "1:2, 9 bar, 25 s", zh: "1:2，9 巴，25 秒" }, gloss: { en: "Pressure-forced; intense, syrupy, crema-topped", zh: "高压强迫萃取；浓烈、糖浆感、带咖啡脂" }, accent: "#c9863f" },
  { key: "pourover", name: { en: "Pour-over", zh: "手冲" }, ratio: { en: "1:16, 92°C, 3 min", zh: "1:16，92°C，3 分钟" }, gloss: { en: "Gravity drip; clean, bright, articulate", zh: "重力滴滤；干净、明亮、清晰" }, accent: "#e0a85f" },
  { key: "french",   name: { en: "French press", zh: "法压壶" }, ratio: { en: "1:15, 96°C, 4 min", zh: "1:15，96°C，4 分钟" }, gloss: { en: "Full immersion; heavy body, oils retained", zh: "完全浸泡；厚重酒体、保留油脂" }, accent: "#8a5a3c" },
  { key: "coldbrew", name: { en: "Cold brew", zh: "冷萃" }, ratio: { en: "1:8, 20°C, 16 hr", zh: "1:8，20°C，16 小时" }, gloss: { en: "Slow cold extraction; smooth, sweet, low acid", zh: "缓慢冷萃；顺滑、香甜、低酸" }, accent: "#cf5a78" },
];

/* ============================================================
   FERMENTATION — §07 (FermentationSim)
   ============================================================ */
export type FermentDrink = { key: string; name: Bi; source: Bi; microbe: Bi; abv: number; accent: string };
export const FERMENT_DRINKS: FermentDrink[] = [
  { key: "beer",  name: { en: "Beer",   zh: "啤酒" }, source: { en: "Malted barley (grain)", zh: "麦芽大麦（谷物）" }, microbe: { en: "Brewer's yeast (Saccharomyces)", zh: "啤酒酵母（酿酒酵母属）" }, abv: 5, accent: "#e3b341" },
  { key: "wine",  name: { en: "Wine",   zh: "葡萄酒" }, source: { en: "Grape juice (fruit)", zh: "葡萄汁（果实）" }, microbe: { en: "Wine yeast on grape skins", zh: "葡萄皮上的酒酵母" }, abv: 13, accent: "#8f2a45" },
  { key: "mead",  name: { en: "Mead",   zh: "蜂蜜酒" }, source: { en: "Diluted honey", zh: "稀释的蜂蜜" }, microbe: { en: "Yeast in honey water", zh: "蜜水中的酵母" }, abv: 12, accent: "#f0c860" },
  { key: "sake",  name: { en: "Sake",   zh: "清酒" }, source: { en: "Polished rice (starch)", zh: "精米（淀粉）" }, microbe: { en: "Kōji mold + yeast (dual ferment)", zh: "曲霉 + 酵母（双重发酵）" }, abv: 16, accent: "#9bd9a8" },
  { key: "cider", name: { en: "Cider",  zh: "苹果酒" }, source: { en: "Apple juice (fruit)", zh: "苹果汁（果实）" }, microbe: { en: "Wild and cultured yeast", zh: "野生与培养酵母" }, abv: 6, accent: "#e0a85f" },
];

/* ============================================================
   DISTILLED SPIRITS — §08 (DistillationStill)
   ============================================================ */
export type Spirit = { key: string; name: Bi; base: Bi; region: Bi; abv: number; accent: string };
export const SPIRITS: Spirit[] = [
  { key: "whisky",  name: { en: "Whisky",  zh: "威士忌" }, base: { en: "Malted grain", zh: "麦芽谷物" }, region: { en: "Scotland · Ireland · USA · Japan", zh: "苏格兰 · 爱尔兰 · 美国 · 日本" }, abv: 43, accent: "#c2941f" },
  { key: "vodka",   name: { en: "Vodka",   zh: "伏特加" }, base: { en: "Grain or potato", zh: "谷物或马铃薯" }, region: { en: "Russia · Poland · Nordics", zh: "俄罗斯 · 波兰 · 北欧" }, abv: 40, accent: "#9fe0e8" },
  { key: "rum",     name: { en: "Rum",     zh: "朗姆酒" }, base: { en: "Sugarcane / molasses", zh: "甘蔗 / 糖蜜" }, region: { en: "Caribbean", zh: "加勒比" }, abv: 40, accent: "#c9863f" },
  { key: "gin",     name: { en: "Gin",     zh: "金酒" }, base: { en: "Neutral grain + juniper", zh: "中性谷物 + 杜松" }, region: { en: "England · Netherlands", zh: "英格兰 · 荷兰" }, abv: 42, accent: "#6fc08a" },
  { key: "baijiu",  name: { en: "Baijiu",  zh: "白酒" }, base: { en: "Sorghum (solid-state)", zh: "高粱（固态）" }, region: { en: "China", zh: "中国" }, abv: 52, accent: "#f0c98a" },
  { key: "tequila", name: { en: "Tequila", zh: "特基拉" }, base: { en: "Blue agave", zh: "蓝色龙舌兰" }, region: { en: "Mexico", zh: "墨西哥" }, abv: 40, accent: "#e0a85f" },
];

/* ============================================================
   MOLECULES — §13 (MoleculeViewer)
   atoms in a normalized 0..1 box; bonds index into atoms
   element drives color: C dark, O red, N blue, H pale
   ============================================================ */
export type Atom = { el: "C" | "O" | "N" | "H"; x: number; y: number };
export type Bond = { a: number; b: number; double?: boolean };
export type Molecule = {
  key: string; name: Bi; formula: string; role: Bi; taste: Bi;
  atoms: Atom[]; bonds: Bond[]; accent: string;
};
export const MOLECULES: Molecule[] = [
  {
    key: "caffeine", name: { en: "Caffeine", zh: "咖啡因" }, formula: "C8H10N4O2", accent: "#4fa86b",
    role: { en: "The stimulant of tea, coffee and cola — blocks the brain's fatigue signal", zh: "茶、咖啡与可乐的兴奋剂——阻断大脑的疲劳信号" },
    taste: { en: "Bitter", zh: "苦" },
    atoms: [
      { el: "N", x: 0.40, y: 0.30 }, { el: "C", x: 0.52, y: 0.24 }, { el: "N", x: 0.62, y: 0.34 },
      { el: "C", x: 0.58, y: 0.48 }, { el: "C", x: 0.45, y: 0.48 }, { el: "N", x: 0.36, y: 0.60 },
      { el: "C", x: 0.46, y: 0.70 }, { el: "N", x: 0.60, y: 0.66 }, { el: "O", x: 0.70, y: 0.20 },
      { el: "O", x: 0.42, y: 0.84 },
    ],
    bonds: [
      { a: 0, b: 1 }, { a: 1, b: 2 }, { a: 2, b: 3 }, { a: 3, b: 4 }, { a: 4, b: 0 },
      { a: 4, b: 5 }, { a: 5, b: 6 }, { a: 6, b: 7 }, { a: 7, b: 3 },
      { a: 1, b: 8, double: true }, { a: 6, b: 9, double: true },
    ],
  },
  {
    key: "ethanol", name: { en: "Ethanol", zh: "乙醇" }, formula: "C2H6O", accent: "#b23a5b",
    role: { en: "The alcohol in every fermented and distilled drink — warmth, body, intoxication", zh: "每一种发酵与蒸馏饮品中的酒精——温暖、酒体、醉意" },
    taste: { en: "Warm, slightly sweet", zh: "温暖、微甜" },
    atoms: [ { el: "C", x: 0.35, y: 0.55 }, { el: "C", x: 0.52, y: 0.45 }, { el: "O", x: 0.68, y: 0.55 }, { el: "H", x: 0.80, y: 0.47 } ],
    bonds: [ { a: 0, b: 1 }, { a: 1, b: 2 }, { a: 2, b: 3 } ],
  },
  {
    key: "sucrose", name: { en: "Sucrose", zh: "蔗糖" }, formula: "C12H22O11", accent: "#e3b341",
    role: { en: "Table sugar — the reward molecule, energy and the bliss point of soft drinks", zh: "蔗糖——奖赏分子、能量、软饮料的极乐点" },
    taste: { en: "Sweet", zh: "甜" },
    atoms: [
      { el: "C", x: 0.28, y: 0.40 }, { el: "C", x: 0.40, y: 0.32 }, { el: "C", x: 0.52, y: 0.40 },
      { el: "O", x: 0.46, y: 0.54 }, { el: "C", x: 0.34, y: 0.54 }, { el: "O", x: 0.62, y: 0.34 },
      { el: "C", x: 0.72, y: 0.44 }, { el: "C", x: 0.80, y: 0.58 }, { el: "O", x: 0.70, y: 0.66 },
      { el: "O", x: 0.22, y: 0.30 },
    ],
    bonds: [
      { a: 0, b: 1 }, { a: 1, b: 2 }, { a: 2, b: 3 }, { a: 3, b: 4 }, { a: 4, b: 0 },
      { a: 2, b: 5 }, { a: 5, b: 6 }, { a: 6, b: 7 }, { a: 7, b: 8 }, { a: 0, b: 9 },
    ],
  },
  {
    key: "citric", name: { en: "Citric acid", zh: "柠檬酸" }, formula: "C6H8O7", accent: "#f0c860",
    role: { en: "The sourness of juice and soft drinks — brightness and a sense of freshness", zh: "果汁与软饮料的酸——明亮与一种新鲜之感" },
    taste: { en: "Sour", zh: "酸" },
    atoms: [
      { el: "C", x: 0.50, y: 0.50 }, { el: "C", x: 0.34, y: 0.42 }, { el: "C", x: 0.66, y: 0.42 },
      { el: "C", x: 0.50, y: 0.68 }, { el: "O", x: 0.22, y: 0.34 }, { el: "O", x: 0.78, y: 0.34 },
      { el: "O", x: 0.50, y: 0.84 }, { el: "O", x: 0.38, y: 0.74 },
    ],
    bonds: [
      { a: 0, b: 1 }, { a: 0, b: 2 }, { a: 0, b: 3 }, { a: 1, b: 4, double: true },
      { a: 2, b: 5, double: true }, { a: 3, b: 6, double: true }, { a: 3, b: 7 },
    ],
  },
  {
    key: "co2", name: { en: "Carbon dioxide", zh: "二氧化碳" }, formula: "CO2", accent: "#5fc9d6",
    role: { en: "Dissolved as carbonic acid — the prickling bright sting of every fizzy drink", zh: "以碳酸溶解——每一种气泡饮品刺麻而明亮的刺痛" },
    taste: { en: "Sharp, prickling", zh: "尖锐、刺麻" },
    atoms: [ { el: "O", x: 0.28, y: 0.50 }, { el: "C", x: 0.50, y: 0.50 }, { el: "O", x: 0.72, y: 0.50 } ],
    bonds: [ { a: 0, b: 1, double: true }, { a: 1, b: 2, double: true } ],
  },
  {
    key: "ester", name: { en: "Aroma ester", zh: "芳香酯" }, formula: "≈C9H10O2", accent: "#cf5a78",
    role: { en: "One of hundreds of volatile aromatics — fruit, flower and roast read by the nose, not the tongue", zh: "数百种挥发性芳香之一——果、花与焙烤，由鼻而非舌读取" },
    taste: { en: "Aroma (smelled, not tasted)", zh: "香气（嗅到，而非尝到）" },
    atoms: [
      { el: "C", x: 0.26, y: 0.58 }, { el: "C", x: 0.40, y: 0.50 }, { el: "O", x: 0.52, y: 0.58 },
      { el: "C", x: 0.64, y: 0.50 }, { el: "O", x: 0.40, y: 0.36 }, { el: "C", x: 0.78, y: 0.58 },
    ],
    bonds: [
      { a: 0, b: 1 }, { a: 1, b: 2 }, { a: 2, b: 3 }, { a: 1, b: 4, double: true }, { a: 3, b: 5 },
    ],
  },
];

/* ============================================================
   TASTE BIOLOGY — §14 (TasteBiology + flavor wheel)
   ============================================================ */
export type BasicTaste = { key: string; name: Bi; signal: Bi; gloss: Bi; accent: string };
export const BASIC_TASTES: BasicTaste[] = [
  { key: "sweet",  name: { en: "Sweet",  zh: "甜" }, signal: { en: "Energy · safe · eat", zh: "能量 · 安全 · 吃" }, gloss: { en: "Sugars trigger reward; the hardest taste to resist because it meant survival", zh: "糖触发奖赏；最难抗拒的味道，因为它曾意味着生存" }, accent: "#e3b341" },
  { key: "sour",   name: { en: "Sour",   zh: "酸" }, signal: { en: "Acidity · unripe · caution", zh: "酸度 · 未熟 · 警惕" }, gloss: { en: "Acids flag unripeness or spoilage — a caution we learned to enjoy in moderation", zh: "酸标记未熟或腐败——一种我们学会适度享受的警惕" }, accent: "#9bd9a8" },
  { key: "salty",  name: { en: "Salty",  zh: "咸" }, signal: { en: "Minerals · balance", zh: "矿物 · 平衡" }, gloss: { en: "Tracks the sodium and electrolytes the body must keep in balance", zh: "追踪身体必须保持平衡的钠与电解质" }, accent: "#9fe0e8" },
  { key: "bitter", name: { en: "Bitter", zh: "苦" }, signal: { en: "Poison · toxin alarm", zh: "毒 · 毒素警报" }, gloss: { en: "A blunt toxin detector — which is why loving coffee, beer and greens is a learned rite", zh: "一个粗钝的毒物探测器——这正是爱上咖啡、啤酒与蔬菜是一种习得的成年礼之原因" }, accent: "#c9863f" },
  { key: "umami",  name: { en: "Umami",  zh: "鲜" }, signal: { en: "Protein · amino acids", zh: "蛋白 · 氨基酸" }, gloss: { en: "The savory taste of glutamate signals protein — broth, soy, aged and fermented depth", zh: "谷氨酸的咸鲜味信号着蛋白质——高汤、酱油、陈化与发酵的深度" }, accent: "#cf5a78" },
];
export type FlavorFamily = { key: string; name: Bi; examples: Bi; accent: string };
export const FLAVOR_FAMILIES: FlavorFamily[] = [
  { key: "fruity",  name: { en: "Fruity",   zh: "果香" }, examples: { en: "Berry · citrus · stone fruit · tropical", zh: "莓果 · 柑橘 · 核果 · 热带" }, accent: "#cf5a78" },
  { key: "floral",  name: { en: "Floral",   zh: "花香" }, examples: { en: "Jasmine · rose · orange blossom", zh: "茉莉 · 玫瑰 · 橙花" }, accent: "#e591a8" },
  { key: "sweet",   name: { en: "Sweet",    zh: "甜香" }, examples: { en: "Honey · caramel · vanilla · chocolate", zh: "蜂蜜 · 焦糖 · 香草 · 巧克力" }, accent: "#e3b341" },
  { key: "roasted", name: { en: "Roasted",  zh: "焙烤" }, examples: { en: "Toast · coffee · smoke · malt", zh: "烤面包 · 咖啡 · 烟熏 · 麦芽" }, accent: "#8a5a3c" },
  { key: "herbal",  name: { en: "Herbal",   zh: "草本" }, examples: { en: "Mint · grass · pine · tea", zh: "薄荷 · 青草 · 松 · 茶" }, accent: "#4fa86b" },
  { key: "earthy",  name: { en: "Earthy",   zh: "土质" }, examples: { en: "Mushroom · soil · leather · aged", zh: "蘑菇 · 泥土 · 皮革 · 陈化" }, accent: "#a87450" },
  { key: "spicy",   name: { en: "Spicy",    zh: "辛香" }, examples: { en: "Pepper · clove · ginger · cinnamon", zh: "胡椒 · 丁香 · 姜 · 肉桂" }, accent: "#c9863f" },
  { key: "mineral", name: { en: "Mineral",  zh: "矿物" }, examples: { en: "Stone · saline · flint · chalk", zh: "石 · 盐 · 燧石 · 白垩" }, accent: "#9fe0e8" },
];

/* ============================================================
   TRADE ROUTES — §15 (TradeRoutes) — normalized world coords
   x = (lon+180)/360, y = (90-lat)/180   (equirectangular 0..1)
   ============================================================ */
export type GeoPoint = { name: Bi; x: number; y: number };
export type TradeRoute = { key: string; commodity: Bi; era: Bi; accent: string; path: GeoPoint[]; note: Bi };
export const TRADE_ROUTES: TradeRoute[] = [
  {
    key: "tea", commodity: { en: "Tea", zh: "茶" }, era: { en: "1600s–1800s", zh: "17–19 世纪" }, accent: "#6fc08a",
    note: { en: "China to Europe by sea and the overland tea-horse road; the cargo behind the Opium Wars", zh: "中国经海路与茶马古道至欧洲；鸦片战争背后的货物" },
    path: [ { name: { en: "Fujian", zh: "福建" }, x: 0.83, y: 0.37 }, { name: { en: "Canton", zh: "广州" }, x: 0.81, y: 0.40 }, { name: { en: "Cape", zh: "好望角" }, x: 0.55, y: 0.78 }, { name: { en: "London", zh: "伦敦" }, x: 0.50, y: 0.22 } ],
  },
  {
    key: "coffee", commodity: { en: "Coffee", zh: "咖啡" }, era: { en: "1500s–1700s", zh: "16–18 世纪" }, accent: "#c9863f",
    note: { en: "From Ethiopia and Yemen to the Ottoman world, then Venice and on to the Americas", zh: "从埃塞俄比亚与也门到奥斯曼世界，再到威尼斯与美洲" },
    path: [ { name: { en: "Ethiopia", zh: "埃塞俄比亚" }, x: 0.62, y: 0.55 }, { name: { en: "Mocha", zh: "摩卡" }, x: 0.62, y: 0.50 }, { name: { en: "Istanbul", zh: "伊斯坦布尔" }, x: 0.58, y: 0.30 }, { name: { en: "Venice", zh: "威尼斯" }, x: 0.53, y: 0.27 }, { name: { en: "Brazil", zh: "巴西" }, x: 0.33, y: 0.66 } ],
  },
  {
    key: "cocoa", commodity: { en: "Cocoa", zh: "可可" }, era: { en: "1500s–1600s", zh: "16–17 世纪" }, accent: "#8a5a3c",
    note: { en: "Mesoamerica to Spain with the conquistadors, then sweetened across Europe and West Africa", zh: "随征服者从中美洲到西班牙，再加糖传遍欧洲与西非" },
    path: [ { name: { en: "Mexico", zh: "墨西哥" }, x: 0.22, y: 0.47 }, { name: { en: "Seville", zh: "塞维利亚" }, x: 0.48, y: 0.28 }, { name: { en: "West Africa", zh: "西非" }, x: 0.49, y: 0.55 } ],
  },
  {
    key: "sugar", commodity: { en: "Sugar", zh: "糖" }, era: { en: "1600s–1800s", zh: "17–19 世纪" }, accent: "#e3b341",
    note: { en: "The triangular trade: enslaved labor to the Caribbean, sugar to Europe — the bitter root of every sweet drink", zh: "三角贸易：被奴役的劳力到加勒比，糖到欧洲——每一杯甜饮苦涩的根" },
    path: [ { name: { en: "West Africa", zh: "西非" }, x: 0.49, y: 0.55 }, { name: { en: "Caribbean", zh: "加勒比" }, x: 0.28, y: 0.50 }, { name: { en: "Bristol", zh: "布里斯托" }, x: 0.49, y: 0.22 } ],
  },
];

/* ============================================================
   DRINK GENOME — flagship (DrinkGenome) — 10 axes, 0..1
   ============================================================ */
export type GenomeAxis = { key: string; name: Bi };
export const GENOME_AXES: GenomeAxis[] = [
  { key: "water",       name: { en: "Water",       zh: "水分" } },
  { key: "sugar",       name: { en: "Sugar",       zh: "糖" } },
  { key: "acidity",     name: { en: "Acidity",     zh: "酸度" } },
  { key: "bitterness",  name: { en: "Bitterness",  zh: "苦度" } },
  { key: "alcohol",     name: { en: "Alcohol",     zh: "酒精" } },
  { key: "caffeine",    name: { en: "Caffeine",    zh: "咖啡因" } },
  { key: "nutrients",   name: { en: "Nutrients",   zh: "营养" } },
  { key: "aroma",       name: { en: "Aroma",       zh: "香气" } },
  { key: "body",        name: { en: "Body",        zh: "酒体/质感" } },
  { key: "carbonation", name: { en: "Carbonation", zh: "碳酸" } },
];
export type GenomeDrink = { key: string; name: Bi; family: Bi; origin: Bi; scores: Record<string, number>; accent: string };
export const GENOME_DRINKS: GenomeDrink[] = [
  { key: "water",   name: { en: "Spring water", zh: "泉水" },   family: { en: "Water", zh: "水" }, origin: { en: "Everywhere", zh: "无处不在" }, accent: "#5fc9d6", scores: { water: 1.0, sugar: 0, acidity: 0.05, bitterness: 0, alcohol: 0, caffeine: 0, nutrients: 0.05, aroma: 0, body: 0.05, carbonation: 0 } },
  { key: "greentea",name: { en: "Green tea", zh: "绿茶" },     family: { en: "Infusion", zh: "浸泡" }, origin: { en: "China · Japan", zh: "中国 · 日本" }, accent: "#6fc08a", scores: { water: 0.97, sugar: 0, acidity: 0.15, bitterness: 0.4, alcohol: 0, caffeine: 0.35, nutrients: 0.2, aroma: 0.45, body: 0.2, carbonation: 0 } },
  { key: "espresso",name: { en: "Espresso", zh: "意式浓缩" },  family: { en: "Infusion", zh: "浸泡" }, origin: { en: "Italy", zh: "意大利" }, accent: "#c9863f", scores: { water: 0.9, sugar: 0.02, acidity: 0.55, bitterness: 0.85, alcohol: 0, caffeine: 0.9, nutrients: 0.1, aroma: 0.9, body: 0.6, carbonation: 0 } },
  { key: "cola",    name: { en: "Cola", zh: "可乐" },          family: { en: "Soft drink", zh: "软饮料" }, origin: { en: "USA", zh: "美国" }, accent: "#b23a5b", scores: { water: 0.9, sugar: 0.85, acidity: 0.7, bitterness: 0.2, alcohol: 0, caffeine: 0.3, nutrients: 0.02, aroma: 0.5, body: 0.3, carbonation: 0.85 } },
  { key: "beer",    name: { en: "Beer", zh: "啤酒" },          family: { en: "Ferment", zh: "发酵" }, origin: { en: "Worldwide", zh: "全球" }, accent: "#e3b341", scores: { water: 0.92, sugar: 0.2, acidity: 0.3, bitterness: 0.55, alcohol: 0.35, caffeine: 0, nutrients: 0.15, aroma: 0.6, body: 0.4, carbonation: 0.7 } },
  { key: "redwine", name: { en: "Red wine", zh: "红葡萄酒" },  family: { en: "Ferment", zh: "发酵" }, origin: { en: "France · etc.", zh: "法国等" }, accent: "#8f2a45", scores: { water: 0.85, sugar: 0.1, acidity: 0.5, bitterness: 0.4, alcohol: 0.55, caffeine: 0, nutrients: 0.15, aroma: 0.9, body: 0.6, carbonation: 0 } },
  { key: "whisky",  name: { en: "Whisky", zh: "威士忌" },      family: { en: "Spirit", zh: "烈酒" }, origin: { en: "Scotland · etc.", zh: "苏格兰等" }, accent: "#c2941f", scores: { water: 0.6, sugar: 0, acidity: 0.2, bitterness: 0.45, alcohol: 0.95, caffeine: 0, nutrients: 0, aroma: 0.85, body: 0.7, carbonation: 0 } },
  { key: "oj",      name: { en: "Orange juice", zh: "橙汁" },  family: { en: "Juice", zh: "果汁" }, origin: { en: "Subtropics", zh: "亚热带" }, accent: "#e0a85f", scores: { water: 0.88, sugar: 0.7, acidity: 0.75, bitterness: 0.1, alcohol: 0, caffeine: 0, nutrients: 0.55, aroma: 0.6, body: 0.4, carbonation: 0 } },
  { key: "energy",  name: { en: "Energy drink", zh: "能量饮料" }, family: { en: "Stimulant", zh: "兴奋剂" }, origin: { en: "Austria · Thailand", zh: "奥地利 · 泰国" }, accent: "#cf5a78", scores: { water: 0.9, sugar: 0.75, acidity: 0.65, bitterness: 0.25, alcohol: 0, caffeine: 0.95, nutrients: 0.2, aroma: 0.45, body: 0.3, carbonation: 0.7 } },
  { key: "kombucha",name: { en: "Kombucha", zh: "康普茶" },    family: { en: "Ferment", zh: "发酵" }, origin: { en: "Northeast Asia", zh: "东北亚" }, accent: "#9bd9a8", scores: { water: 0.95, sugar: 0.25, acidity: 0.7, bitterness: 0.2, alcohol: 0.05, caffeine: 0.2, nutrients: 0.3, aroma: 0.5, body: 0.25, carbonation: 0.5 } },
  { key: "cocoa",   name: { en: "Hot cocoa", zh: "热可可" },   family: { en: "Infusion", zh: "浸泡" }, origin: { en: "Mesoamerica", zh: "中美洲" }, accent: "#8a5a3c", scores: { water: 0.8, sugar: 0.7, acidity: 0.1, bitterness: 0.45, alcohol: 0, caffeine: 0.15, nutrients: 0.35, aroma: 0.7, body: 0.7, carbonation: 0 } },
  { key: "coconut", name: { en: "Coconut water", zh: "椰子水" }, family: { en: "Natural", zh: "天然" }, origin: { en: "Tropics", zh: "热带" }, accent: "#9fe0e8", scores: { water: 0.95, sugar: 0.35, acidity: 0.2, bitterness: 0.05, alcohol: 0, caffeine: 0, nutrients: 0.5, aroma: 0.25, body: 0.2, carbonation: 0 } },
];

/* ============================================================
   BEVERAGE ATLAS — flagship (BeverageAtlas) — world nodes
   x,y normalized equirectangular 0..1
   ============================================================ */
export type AtlasNode = { key: string; drink: Bi; place: Bi; family: string; x: number; y: number; note: Bi; accent: string };
export const ATLAS_NODES: AtlasNode[] = [
  { key: "tea-cn",    drink: { en: "Tea", zh: "茶" }, place: { en: "China", zh: "中国" }, family: "tea", x: 0.80, y: 0.38, accent: "#6fc08a", note: { en: "Birthplace of tea; green, oolong, pu-erh and the tea ceremony", zh: "茶的诞生地；绿茶、乌龙、普洱与茶道" } },
  { key: "sake-jp",   drink: { en: "Sake", zh: "清酒" }, place: { en: "Japan", zh: "日本" }, family: "wine", x: 0.86, y: 0.36, accent: "#9bd9a8", note: { en: "Rice fermented by kōji mold and yeast; matcha and the way of tea", zh: "由曲霉与酵母发酵的米；抹茶与茶之道" } },
  { key: "coffee-et", drink: { en: "Coffee", zh: "咖啡" }, place: { en: "Ethiopia", zh: "埃塞俄比亚" }, family: "coffee", x: 0.62, y: 0.55, accent: "#c9863f", note: { en: "The cradle of coffee; the original wild Arabica and the coffee ceremony", zh: "咖啡的摇篮；最初的野生阿拉比卡与咖啡仪式" } },
  { key: "wine-fr",   drink: { en: "Wine", zh: "葡萄酒" }, place: { en: "France", zh: "法国" }, family: "wine", x: 0.50, y: 0.27, accent: "#8f2a45", note: { en: "Terroir, appellation and the global grammar of wine", zh: "风土、产区与葡萄酒的全球语法" } },
  { key: "beer-de",   drink: { en: "Beer", zh: "啤酒" }, place: { en: "Germany", zh: "德国" }, family: "gold", x: 0.52, y: 0.24, accent: "#e3b341", note: { en: "Purity laws, lager and the brewing heart of Europe", zh: "纯酿法、拉格与欧洲酿造的心脏" } },
  { key: "whisky-uk", drink: { en: "Whisky", zh: "威士忌" }, place: { en: "Scotland", zh: "苏格兰" }, family: "gold", x: 0.48, y: 0.20, accent: "#c2941f", note: { en: "Malt, peat and the cask; the water of life", zh: "麦芽、泥煤与橡木桶；生命之水" } },
  { key: "vodka-ru",  drink: { en: "Vodka", zh: "伏特加" }, place: { en: "Russia", zh: "俄罗斯" }, family: "water", x: 0.58, y: 0.18, accent: "#9fe0e8", note: { en: "Grain and potato distilled to neutral clarity", zh: "谷物与马铃薯蒸馏至中性的澄澈" } },
  { key: "cocoa-mx",  drink: { en: "Cacao", zh: "可可" }, place: { en: "Mexico", zh: "墨西哥" }, family: "cocoa", x: 0.22, y: 0.47, accent: "#8a5a3c", note: { en: "Mesoamerican origin of chocolate; a sacred bitter drink", zh: "巧克力的中美洲起源；神圣的苦饮" } },
  { key: "tequila-mx",drink: { en: "Tequila", zh: "特基拉" }, place: { en: "Mexico", zh: "墨西哥" }, family: "tea", x: 0.21, y: 0.45, accent: "#6fc08a", note: { en: "Blue agave roasted, fermented and distilled", zh: "蓝色龙舌兰被烘烤、发酵与蒸馏" } },
  { key: "cola-us",   drink: { en: "Cola", zh: "可乐" }, place: { en: "USA", zh: "美国" }, family: "wine", x: 0.25, y: 0.33, accent: "#b23a5b", note: { en: "The soda fountain, the bliss point and the global brand", zh: "汽水机、极乐点与全球品牌" } },
  { key: "rum-cb",    drink: { en: "Rum", zh: "朗姆酒" }, place: { en: "Caribbean", zh: "加勒比" }, family: "coffee", x: 0.28, y: 0.50, accent: "#e0a85f", note: { en: "Sugarcane and molasses distilled; the spirit of the triangular trade", zh: "甘蔗与糖蜜蒸馏；三角贸易之酒" } },
  { key: "yerba-ar",  drink: { en: "Yerba maté", zh: "马黛茶" }, place: { en: "Argentina", zh: "阿根廷" }, family: "tea", x: 0.33, y: 0.72, accent: "#4fa86b", note: { en: "A shared gourd of caffeinated holly; ritual of the Southern Cone", zh: "共享一葫芦含咖啡因的冬青；南锥体的仪式" } },
  { key: "baijiu-cn", drink: { en: "Baijiu", zh: "白酒" }, place: { en: "China", zh: "中国" }, family: "gold", x: 0.76, y: 0.40, accent: "#f0c98a", note: { en: "Solid-state sorghum ferment; the world's most-drunk spirit", zh: "固态高粱发酵；世界上消耗最多的烈酒" } },
  { key: "chai-in",   drink: { en: "Masala chai", zh: "马萨拉茶" }, place: { en: "India", zh: "印度" }, family: "coffee", x: 0.70, y: 0.46, accent: "#c9863f", note: { en: "Black tea boiled with milk, sugar and spice; a street ritual", zh: "红茶与奶、糖、香料同煮；一种街头仪式" } },
];

/* ============================================================
   AI BEVERAGE GUIDE — flagship (BeverageGuide)
   ============================================================ */
export type GuideLens = { key: string; role: Bi; blurb: Bi; accent: string };
export const GUIDE_LENSES: GuideLens[] = [
  { key: "historian",   role: { en: "Food historian",        zh: "饮食史学家" }, blurb: { en: "origins, trade, empire, ritual", zh: "起源、贸易、帝国、仪式" }, accent: "#e3b341" },
  { key: "chemist",     role: { en: "Flavor chemist",         zh: "风味化学家" }, blurb: { en: "molecules, extraction, reactions", zh: "分子、萃取、反应" }, accent: "#5fc9d6" },
  { key: "nutritionist",role: { en: "Nutritionist",           zh: "营养学家" }, blurb: { en: "calories, hydration, health claims", zh: "热量、补水、健康声称" }, accent: "#6fc08a" },
  { key: "anthropologist", role: { en: "Cultural anthropologist", zh: "文化人类学家" }, blurb: { en: "ritual, identity, the social cup", zh: "仪式、身份、社交之杯" }, accent: "#b23a5b" },
];
export type GuideTopic = { key: string; q: Bi; views: { lens: string; text: Bi }[] };
export const GUIDE_TOPICS: GuideTopic[] = [
  {
    key: "why-drink", q: { en: "Why do humans drink more than water?", zh: "人类为何喝的不止是水？" },
    views: [
      { lens: "historian", text: { en: "For most of history, water was dangerous — so cultures everywhere learned to boil it into tea, ferment it into beer, or infuse it into something safer. Drinking 'something else' was, first of all, a survival technology, and only later a pleasure.", zh: "历史的大部分时间里，水是危险的——于是世界各地的文化都学会把它煮成茶、酿成啤酒，或浸泡成更安全之物。喝「点别的」首先是一项求生技术，之后才是一种愉悦。" } },
      { lens: "chemist", text: { en: "Plain water has no molecules to reward the brain. Add sugar, acid, caffeine, alcohol or aromatics and the same liquid becomes a designed experience — a few classes of molecule, each pressing a specific button on the tongue and in the nervous system.", zh: "清水没有能奖赏大脑的分子。加上糖、酸、咖啡因、酒精或芳香物，同一份液体便成为一段被设计的体验——几类分子，每一类都在舌头与神经系统上按下一个特定的按钮。" } },
      { lens: "anthropologist", text: { en: "We rarely drink alone or for the body alone. A shared cup marks a wedding, seals a deal, welcomes a guest. Much of why we drink more than water is that the drink is a social object first and a liquid second.", zh: "我们很少独自、或仅为身体而饮。一只共享的杯子标记婚礼、达成交易、欢迎宾客。我们喝的不止是水，很大程度上是因为饮品首先是一个社会对象，其次才是一份液体。" } },
    ],
  },
  {
    key: "tea-vs-coffee", q: { en: "Tea or coffee — what's the real difference?", zh: "茶还是咖啡——真正的差别是什么？" },
    views: [
      { lens: "chemist", text: { en: "Both deliver caffeine, but tea wraps it in L-theanine, an amino acid that smooths the stimulation into calm focus, and in tannins that slow its release. Coffee delivers a larger, sharper caffeine spike with hundreds of roast-built aromatics. Same drug, different curve.", zh: "两者都递送咖啡因，但茶把它包裹在茶氨酸——一种把刺激抚平为平静专注的氨基酸——与减缓其释放的单宁之中。咖啡递送一个更大、更尖锐的咖啡因峰，以及数百种由烘焙构建的芳香。同一种药，不同的曲线。" } },
      { lens: "historian", text: { en: "Tea organized Asia and the maritime trade; coffee organized the European coffeehouse and, with it, the Enlightenment, the stock exchange and the newspaper. The two drinks split the modern world into two great caffeine cultures.", zh: "茶组织了亚洲与海上贸易；咖啡组织了欧洲的咖啡馆，并随之组织了启蒙运动、证券交易所与报纸。这两种饮品把现代世界分成两大咖啡因文化。" } },
      { lens: "nutritionist", text: { en: "Per cup, brewed coffee carries roughly twice the caffeine of tea. Both, unsweetened, are near-zero-calorie and rich in antioxidants. The health difference is usually not the leaf or bean but what we add: sugar, syrup and cream.", zh: "每杯而言，冲泡咖啡的咖啡因约为茶的两倍。两者不加糖时都近乎零热量且富含抗氧化物。健康上的差别通常不在叶或豆，而在我们加了什么：糖、糖浆与奶油。" } },
    ],
  },
  {
    key: "is-fizzy-bad", q: { en: "What makes soft drinks so hard to put down?", zh: "是什么让软饮料如此难以放下？" },
    views: [
      { lens: "chemist", text: { en: "A cola is tuned to a 'bliss point': enough sugar to reward, enough acid to keep it from cloying, carbonation for a pleasurable sting, caffeine for a mild lift, and a secret aroma for identity. It is engineered to maximize craving while never quite satisfying.", zh: "一瓶可乐被调校到「极乐点」：足够的糖以奖赏，足够的酸以免甜腻，碳酸以愉悦的刺痛，咖啡因以微微提神，一份秘密香气以身份。它被设计为最大化渴望，却又从不真正满足。" } },
      { lens: "nutritionist", text: { en: "The danger is liquid sugar with no fiber or protein to blunt it: a single can can hold a day's added sugar, absorbed fast, with little satiety to stop the next. The body barely registers drunk calories the way it registers eaten ones.", zh: "危险在于没有纤维或蛋白来缓冲的液态糖：单单一罐就可含一天的添加糖，被快速吸收，几乎没有饱足感来阻止下一罐。身体几乎不像登记吃下的热量那样登记喝下的热量。" } },
      { lens: "anthropologist", text: { en: "Beyond chemistry, the brand is the draw: a logo recognized in more places than any flag, tied to memory, celebration and belonging. We are often drinking an identity as much as a liquid.", zh: "在化学之外，品牌才是吸引力：一个比任何旗帜都更被广泛认得的标志，系于记忆、庆祝与归属。我们常常喝下的，与其说是液体，不如说是一种身份。" } },
    ],
  },
];

/* ============================================================
   FUTURES + BIG QUESTIONS — closing
   ============================================================ */
export type Future = { name: Bi; horizon: Bi; desc: Bi; accent: string };
export const FUTURES: Future[] = [
  { name: { en: "Personalized hydration", zh: "个性化补水" }, horizon: { en: "2030s", zh: "2030 年代" }, desc: { en: "Drinks dosed in real time to your biometrics and microbiome", zh: "实时按你的生物指标与微生物组配给的饮品" }, accent: "#5fc9d6" },
  { name: { en: "Lab-grown wine & spirits", zh: "实验室葡萄酒与烈酒" }, horizon: { en: "2030s", zh: "2030 年代" }, desc: { en: "Molecular synthesis ages flavor in days, not years", zh: "分子合成在数日、而非数年间陈成风味" }, accent: "#8f2a45" },
  { name: { en: "AI-designed flavor", zh: "AI 设计风味" }, horizon: { en: "Now →", zh: "当下 →" }, desc: { en: "Models blend compounds no human would dare combine", zh: "模型调配人类不敢组合的化合物" }, accent: "#f0c860" },
  { name: { en: "Climate-proof crops", zh: "抗气候作物" }, horizon: { en: "Urgent", zh: "紧迫" }, desc: { en: "Drought-resistant and cultured coffee and cocoa as the belts shrink", zh: "随产带萎缩，抗旱与培养的咖啡与可可" }, accent: "#4fa86b" },
];
export type BigQ = { q: Bi; lens: { en: string } };
export const BIG_QUESTIONS: BigQ[] = [
  { q: { en: "If a drink can be perfectly synthesized, does it still carry terroir, ritual and story?", zh: "若一杯饮品能被完美合成，它是否仍承载风土、仪式与故事？" }, lens: { en: "Authenticity · terroir · the meaning of the made" } },
  { q: { en: "When water is finally safe, why do we still pay most for the drink that is least necessary?", zh: "当水终于安全，我们为何仍为最不必要的饮品付得最多？" }, lens: { en: "Value · branding · manufactured desire" } },
  { q: { en: "Who profits from the bean, and who from the cup — and why is it never the same person?", zh: "谁从豆中获利，谁从杯中获利——为何从不是同一个人？" }, lens: { en: "Trade · labor · the geography of value" } },
  { q: { en: "If beverages become personalized health systems, is drinking still pleasure or just dosing?", zh: "若饮品成为个性化健康系统，饮用还是愉悦，抑或只是给药？" }, lens: { en: "Optimization · pleasure · the medicalized cup" } },
];
