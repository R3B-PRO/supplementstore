export interface ScientificReference {
  citation: string;
  url: string;
  pmid?: string;
  summary: string;
}

export interface YoutubeLecture {
  title: string;
  speaker: string;
  videoId: string;
  url: string;
}

export interface ArticleSection {
  heading: string;
  body: string;
}

export interface BlogArticle {
  id: string;
  category: string;
  date: string;
  isoDate: string;
  readTime: string;
  author: string;
  title: string;
  subtitle: string;
  image: string;
  keywords: string[];
  keyTakeaways: string[];
  sections: ArticleSection[];
  youtubeLecture: YoutubeLecture;
  references: ScientificReference[];
  relatedCategory: string;
  relatedCtaLabel: string;
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'whey-isolate-vs-pure-whey',
    category: 'SUPPLEMENTS',
    date: 'Nov 25, 2025',
    isoDate: '2025-11-25',
    readTime: '6 min read',
    author: 'ADEM Nutrition Science Team',
    title: 'Whey Isolate vs. 100% Pure Whey: Which Protein Fits Your Goal?',
    subtitle:
      'An evidence-based breakdown of microfiltration, DIAAS bioavailability, lactose tolerance, and leucine thresholds for muscle protein synthesis.',
    image: '/images/blog/article-whey.jpg',
    keywords: [
      'Whey Isolate',
      'Whey Concentrate',
      'DIAAS',
      'Leucine Threshold',
      'Muscle Protein Synthesis'
    ],
    keyTakeaways: [
      'Whey Protein Isolate (WPI) undergoes additional cross-flow microfiltration to reach 90%+ protein by dry weight with <1g lactose per serving.',
      'Both WPI and Whey Protein Concentrate (WPC) score above 1.00 on the FAO DIAAS scale, meaning virtually complete essential amino acid bioavailability.',
      'Triggering maximal Muscle Protein Synthesis (MPS) depends on hitting ~2.5–3g of L-Leucine per serving (~25–30g total whey protein), regardless of whether it is Isolate or Concentrate.',
      'Choose Isolate during aggressive fat-loss cuts or if you experience bloating from dairy; choose 100% Pure Whey when maximizing protein-per-dinar value during lean bulks.'
    ],
    sections: [
      {
        heading: '1. Filtration Science: Concentrate vs. Isolate',
        body: 'Both Whey Protein Concentrate (WPC-80) and Whey Protein Isolate (WPI-90) originate from the exact same liquid whey fraction separated during cheesemaking. Concentrate undergoes ultrafiltration to achieve roughly 75–80% protein by weight, retaining trace amounts of milk fats and lactose (~2–4g per scoop) that give it a richer, creamier mouthfeel. Isolate passes through an extra cross-flow microfiltration or ion-exchange step that strips away almost all lactose and milk fat, concentrating protein content to 90%+.'
      },
      {
        heading: '2. Bioavailability & The Leucine Trigger',
        body: 'Protein quality is measured clinically using the Digestible Indispensable Amino Acid Score (DIAAS). In ileal digestibility trials (Mathai et al., 2017), both WPI and WPC demonstrate exceptionally high DIAAS scores (>1.00), outperforming soy, pea, and even beef on rapid post-exercise amino acid delivery. Crucially, Churchward-Venne et al. (2014) showed that L-Leucine acts as the primary molecular switch activating mTORC1 and Muscle Protein Synthesis (MPS). Because both Isolate and Concentrate deliver ~2.5–3.0g of Leucine per 25g protein scoop, their hypertrophy outcomes are virtually identical when total daily protein is equated.'
      },
      {
        heading: '3. Practical Verdict: Which One Should You Buy?',
        body: 'If you are in a strict caloric deficit, tracking every gram of carbs and fat, or sensitive to lactose (common among adults), Whey Isolate gives you the cleanest macro-to-calorie ratio (~105–110 kcal for 25–27g protein) with zero digestive heaviness. On the other hand, if you tolerate dairy well and want the highest cost-efficiency per gram of bioavailable protein for daily recovery, 100% Pure Whey Concentrate delivers the same muscle-building amino acid stimulus at a noticeably lower cost per serving.'
      }
    ],
    youtubeLecture: {
      title: 'The Smartest Way To Use Protein To Build Muscle (Science Explained)',
      speaker: 'Jeff Nippard — Evidence-Based Hypertrophy & Nutrition Breakdown',
      videoId: 'Pok0Jg2JAkE',
      url: 'https://www.youtube.com/watch?v=Pok0Jg2JAkE'
    },
    references: [
      {
        citation:
          'Mathai, J. K., Liu, Y., & Stein, H. H. (2017). Values for digestible indispensable amino acid scores (DIAAS) for some dairy and plant proteins may better describe protein quality than values calculated using PDCAAS. British Journal of Nutrition, 117(4), 502–510.',
        pmid: '28382889',
        url: 'https://doi.org/10.1017/S0007114517000125',
        summary:
          'Established standardized ileal amino acid digestibility and superior DIAAS quality scores for whey protein isolate and concentrate.'
      },
      {
        citation:
          'Churchward-Venne, T. A., et al. (2014). Supplementation of a suboptimal protein dose with leucine or essential amino acids: effects on myofibrillar protein synthesis at rest and following resistance exercise in men. The Journal of Physiology, 592(11), 2751–2765.',
        pmid: '24710060',
        url: 'https://doi.org/10.1113/jphysiol.2014.272183',
        summary:
          'Demonstrated that adequate leucine availability is the decisive anabolic trigger driving post-exercise myofibrillar protein synthesis.'
      },
      {
        citation:
          'Morris, E. P., et al. (2025). The Effect of Leucine-Enriched β-Lactoglobulin Versus an Isonitrogenous Whey Protein Isolate on Skeletal Muscle Protein Anabolism in Young Healthy Males. Nutrients, 17(21), 3410.',
        url: 'https://doi.org/10.3390/nu17213410',
        summary:
          'Compared plasma EAA/BCAA kinetics and leucinemia responses following whey protein isolate ingestion in resistance-trained males.'
      }
    ],
    relatedCategory: 'PROTEIN',
    relatedCtaLabel: 'Explore Whey & Isolate Collection'
  },
  {
    id: 'hit-daily-protein-algerian-diet',
    category: 'NUTRITION',
    date: 'Oct 21, 2025',
    isoDate: '2025-10-21',
    readTime: '7 min read',
    author: 'ADEM Nutrition Science Team',
    title: 'How to Hit 150g+ of Daily Protein Without Breaking Your Budget',
    subtitle:
      'What clinical meta-analyses actually say about optimal daily protein targets, meal distribution myths, and high-protein whole-food strategies.',
    image: '/images/blog/article-protein.jpg',
    keywords: [
      'Daily Protein Intake',
      'Muscle Hypertrophy',
      '1.6g/kg Protein',
      'Meal Distribution',
      'Budget Meal Prep'
    ],
    keyTakeaways: [
      'Landmark meta-regression by Morton et al. (2018) found muscle growth plateaus around 1.6 g/kg/day (up to 2.2 g/kg/day during aggressive fat loss).',
      'The "30g protein absorption limit per meal" is a myth—Schoenfeld & Aragon (2018) showed excess amino acids are digested more slowly and still utilized.',
      'Aiming for ~0.4 g/kg per meal across 4 daily feedings maximizes anabolic signaling throughout the day.',
      'Combining whole-food staples (eggs, chicken breast, sardines, Greek yogurt) with 1–2 whey servings keeps daily protein cost-effective.'
    ],
    sections: [
      {
        heading: '1. How Much Protein Do You Actually Need? (The 1.6–2.2 g/kg Rule)',
        body: 'In the largest meta-analysis on resistance training and protein supplementation to date (49 studies, 1,863 participants), Morton et al. (2018) in the British Journal of Sports Medicine demonstrated that fat-free mass gains plateaued at approximately 1.62 g/kg of bodyweight per day. For a 75 kg athlete, that equals ~122g/day—meaning 150g/day already sits comfortably in the upper confidence interval (1.6–2.2 g/kg/day) recommended by the International Society of Sports Nutrition (Jäger et al., 2017) for maximizing hypertrophy and protecting lean tissue in a calorie deficit.'
      },
      {
        heading: '2. Debunking the "30g Per Meal" Absorption Myth',
        body: 'Many lifters stress over eating every two hours because of the outdated claim that the body wastes anything above 25–30g of protein per sitting. Schoenfeld & Aragon (2018) clarified in JISSN that while acute MPS from a fast-digesting liquid whey bolus peaks around 20–40g, whole-food mixed meals slow gastric emptying and prolong amino acid release for 5–6+ hours. Their practical evidence-based target: consume ~0.4 g/kg per meal across 4 meals daily (for example, 35–40g per meal for a 75–85 kg lifter).'
      },
      {
        heading: '3. Smart Budget Blueprint for 150g+ Daily Protein',
        body: 'You do not need expensive cuts of steak at every meal to hit 150g. Anchor three whole-food meals around high-protein, low-cost staples—4 whole eggs + oats or cheese at breakfast (~28g), 200g grilled chicken breast or canned sardines at lunch (~45–50g), and 200g lean meat, lentils + Greek yogurt at dinner (~45g). Then bridge the final 25–30g gap effortlessly with a single post-workout whey shake (~25g) to hit 150g+ consistently without overspending.'
      }
    ],
    youtubeLecture: {
      title: 'How Much Protein Do You Need For Muscle Growth?',
      speaker: 'Jeff Nippard — Meta-Analysis & Practical Daily Targets',
      videoId: 'W_lS0XR-7NL',
      url: 'https://www.youtube.com/watch?v=W_lS0XR-7NL'
    },
    references: [
      {
        citation:
          'Morton, R. W., Murphy, K. T., McKellar, S. R., et al. (2018). A systematic review, meta-analysis and meta-regression of the effect of protein supplementation on resistance training-induced gains in muscle mass and strength in healthy adults. British Journal of Sports Medicine, 52(6), 376–384.',
        pmid: '28698222',
        url: 'https://doi.org/10.1136/bjsports-2017-097608',
        summary:
          'Meta-regression of 49 RCTs showing muscle mass gains plateau around 1.62 g/kg/day (CI up to 2.2 g/kg/day).'
      },
      {
        citation:
          'Schoenfeld, B. J., & Aragon, A. A. (2018). How much protein can the body use in a single meal for muscle-building? Implications for daily protein distribution. Journal of the International Society of Sports Nutrition, 15, Article 10.',
        pmid: '29497353',
        url: 'https://doi.org/10.1186/s12970-018-0215-1',
        summary:
          'Refuted the strict 25–30g per-meal cap and recommended ~0.4 g/kg/meal across at least four daily feedings.'
      },
      {
        citation:
          'Jäger, R., Kerksick, C. M., Campbell, B. I., et al. (2017). International Society of Sports Nutrition Position Stand: protein and exercise. Journal of the International Society of Sports Nutrition, 14, Article 20.',
        pmid: '28642676',
        url: 'https://doi.org/10.1186/s12970-017-0177-8',
        summary:
          'Official ISSN consensus establishing 1.4–2.0 g/kg/day for exercising individuals and higher intakes during caloric restriction.'
      }
    ],
    relatedCategory: 'PROTEIN',
    relatedCtaLabel: 'Shop High-Value Protein Powders'
  },
  {
    id: 'what-does-creatine-do-creapure',
    category: 'FITNESS',
    date: 'Jul 27, 2025',
    isoDate: '2025-07-27',
    readTime: '6 min read',
    author: 'ADEM Nutrition Science Team',
    title: 'What Does Creatine Do? Creatine Monohydrate vs. Creapure®',
    subtitle:
      'How phosphocreatine saturation powers high-intensity reps, what 500+ clinical trials prove about kidney & hair myths, and whether Creapure® is worth it.',
    image: '/images/blog/article-creatine.jpg',
    keywords: [
      'Creatine Monohydrate',
      'Creapure',
      'ATP Regeneration',
      'ISSN Position Stand',
      'Creatine Safety'
    ],
    keyTakeaways: [
      'Creatine increases intramuscular phosphocreatine stores by 20–40%, accelerating ATP regeneration during heavy 1–12 rep sets.',
      'The ISSN Position Stand (Kreider et al., 2017) confirms Creatine Monohydrate is the single most effective ergogenic supplement available.',
      'A 5g daily maintenance dose saturates muscle stores in ~28 days without needing a loading phase or cycling off.',
      'Antonio et al. (2021) debunked myths around kidney damage in healthy individuals, dehydration, cramping, and conclusive hair loss.'
    ],
    sections: [
      {
        heading: '1. Cellular Mechanism: How Creatine Fuels Strength & Volume',
        body: 'During explosive resistance training, your muscles burn Adenosine Triphosphate (ATP) within the first few seconds of effort, leaving behind Adenosine Diphosphate (ADP). Stored phosphocreatine rapidly donates a phosphate group back to ADP to regenerate fresh ATP. Daily supplementation with 3–5g of Creatine Monohydrate elevates muscle phosphocreatine stores by 20–40%, allowing you to squeeze out 1–2 extra high-effort reps per set—which compounds into measurably greater lean muscle hypertrophy and strength over weeks of progressive overload.'
      },
      {
        heading: '2. Clinical Safety & Debunking Common Myths',
        body: 'Despite decades of gym folklore, Creatine Monohydrate is one of the most thoroughly studied molecules in sports medicine. In the 2017 ISSN Position Stand (Kreider et al.) and the 2021 peer-reviewed myth-busting review (Antonio et al., 2021), researchers confirmed that long-term daily creatine supplementation does not harm kidney function in healthy individuals, does not cause muscle cramping or dehydration (it actually improves cellular hydration), and has no replicated clinical evidence proving it causes hair loss. Nor do you need to cycle off creatine.'
      },
      {
        heading: '3. Creatine Monohydrate vs. Creapure®: What Is the Difference?',
        body: 'Chemically, standard 200-mesh micronized Creatine Monohydrate and German-manufactured Creapure® are the exact same active molecule. The difference lies in manufacturing quality control and purity verification: Creapure® (produced by Alzchem in Germany) guarantees ≥99.95% purity with strict batch testing against synthesis byproducts like dicyandiamide (DCD) and dihydrotriazine (DHT). Any third-party tested 100% pure micronized Creatine Monohydrate works identically in muscle tissue; Creapure® simply offers guaranteed pharmaceutical-grade purity assurance.'
      }
    ],
    youtubeLecture: {
      title: 'How To Use CREATINE To Build Muscle: Loading, Timing & Hair Loss? (Science Explained)',
      speaker: 'Jeff Nippard — Clinical Studies & Practical Dosing Protocol',
      videoId: 'QSPmsqYRL2Y',
      url: 'https://www.youtube.com/watch?v=QSPmsqYRL2Y'
    },
    references: [
      {
        citation:
          'Kreider, R. B., Kalman, D. S., Antonio, J., et al. (2017). International Society of Sports Nutrition position stand: safety and efficacy of creatine supplementation in exercise, sport, and medicine. Journal of the International Society of Sports Nutrition, 14, Article 18.',
        pmid: '28615996',
        url: 'https://doi.org/10.1186/s12970-017-0173-z',
        summary:
          'Comprehensive consensus confirming creatine monohydrate safety, ATP ergogenic efficacy, and 3–5 g/day maintenance dosing.'
      },
      {
        citation:
          'Antonio, J., Candow, D. G., Forbes, S. C., et al. (2021). Common questions and misconceptions about creatine supplementation: what does the scientific evidence really show? Journal of the International Society of Sports Nutrition, 18, Article 13.',
        pmid: '33557876',
        url: 'https://doi.org/10.1186/s12970-021-00412-w',
        summary:
          'Addressed 12 major misconceptions including kidney safety, loading necessity, water retention, cramping, and hair loss.'
      }
    ],
    relatedCategory: 'CREATINE',
    relatedCtaLabel: 'Shop 100% Pure Creatine & Creapure®'
  }
];

export function renderBlogSection(): string {
  return `
    <section id="nutrition-blog" class="py-16 md:py-24 bg-white border-t border-neutral-100">
      <div class="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16">
        
        <!-- Header Row (Clean Optimum Nutrition Editorial Style) -->
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 md:mb-12">
          <h2 class="font-headline text-3xl sm:text-4xl md:text-[42px] font-black tracking-tight text-black leading-[1.08] max-w-xl">
            Train Your Mind. Master Your Nutrition.
          </h2>
          
          <a href="#collection" onclick="window.scrollTo({top:0, behavior:'smooth'});" class="inline-flex items-center gap-2.5 text-sm font-medium text-neutral-800 hover:text-black transition-colors group shrink-0">
            <span>Explore more articles &amp; media</span>
            <span class="w-6 h-6 rounded-full bg-neutral-100 group-hover:bg-neutral-200 flex items-center justify-center transition-colors">
              <svg class="w-3.5 h-3.5 text-neutral-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
            </span>
          </a>
        </div>

        <!-- 3-Column Equal Editorial Grid -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          ${BLOG_ARTICLES.map((article) => `
            <article 
              class="blog-article-card group bg-[#f5f5f5] hover:bg-[#eeeeee] transition-colors duration-200 cursor-pointer flex flex-col overflow-hidden"
              data-article-id="${article.id}"
            >
              <!-- Sharp 16:10 Top Cover Image -->
              <div class="relative aspect-[16/10] w-full overflow-hidden bg-neutral-200">
                <img 
                  src="${article.image}" 
                  alt="${article.title}"
                  class="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500"
                  loading="lazy"
                />
              </div>

              <!-- Clean Light-Gray Card Body -->
              <div class="p-6 md:p-7 flex flex-col flex-grow justify-between min-h-[170px]">
                <div>
                  <span class="block text-[10px] font-bold uppercase tracking-[0.12em] text-neutral-700 mb-2.5">
                    ${article.category}
                  </span>
                  <h3 class="font-headline text-[18px] lg:text-[20px] font-extrabold text-neutral-900 leading-[1.28] line-clamp-2 group-hover:text-black">
                    ${article.title}
                  </h3>
                </div>

                <!-- Bottom Row: Date + Read More -->
                <div class="mt-6 flex items-center justify-between text-xs text-neutral-500">
                  <div class="flex items-center gap-2">
                    <svg class="w-4 h-4 text-neutral-500 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                      <line x1="16" y1="2" x2="16" y2="6"/>
                      <line x1="8" y1="2" x2="8" y2="6"/>
                      <line x1="3" y1="10" x2="21" y2="10"/>
                      <path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01"/>
                    </svg>
                    <time datetime="${article.isoDate}">${article.date}</time>
                  </div>
                  <span class="font-bold uppercase tracking-wider text-[11px] text-neutral-900 group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                    Read More <span aria-hidden="true">&rarr;</span>
                  </span>
                </div>
              </div>
            </article>
          `).join('')}
        </div>

      </div>
    </section>
  `;
}

export function renderBlogArticlePage(articleId: string | null): string {
  const article = BLOG_ARTICLES.find((a) => a.id === articleId) || BLOG_ARTICLES[0];
  const otherArticles = BLOG_ARTICLES.filter((a) => a.id !== article.id);

  return `
    <article class="bg-white text-neutral-900 pt-24 md:pt-28 pb-20 min-h-screen">
      <div class="max-w-[980px] mx-auto px-5 sm:px-8">

        <!-- Breadcrumb & Back Navigation -->
        <div class="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-neutral-200">
          <button
            id="article-back-home"
            class="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-neutral-700 hover:text-black transition-colors cursor-pointer"
          >
            <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="15 18 9 12 15 6"/></svg>
            Back to Home
          </button>

          <nav class="text-[11px] font-semibold uppercase tracking-widest text-neutral-400">
            <span>HOME</span>
            <span class="mx-2">/</span>
            <span>JOURNAL</span>
            <span class="mx-2">/</span>
            <span class="text-neutral-900">${article.category}</span>
          </nav>
        </div>

        <!-- Article Header -->
        <header class="mb-8 md:mb-10">
          <div class="flex flex-wrap items-center gap-3 mb-4">
            <span class="px-3 py-1 bg-black text-white text-[10px] font-black uppercase tracking-[0.14em] rounded-full">
              ${article.category}
            </span>
            <time datetime="${article.isoDate}" class="text-xs font-semibold uppercase tracking-wider text-neutral-500">
              ${article.date}
            </time>
            <span class="text-neutral-300">&bull;</span>
            <span class="text-xs font-medium text-neutral-500">${article.readTime}</span>
          </div>

          <h1 class="font-headline text-3xl sm:text-4xl md:text-[44px] font-black tracking-tight text-neutral-950 leading-[1.08] mb-4">
            ${article.title}
          </h1>

          <p class="text-base sm:text-lg text-neutral-600 leading-relaxed max-w-3xl mb-5">
            ${article.subtitle}
          </p>

          <div class="flex items-center gap-2.5 text-xs font-semibold text-neutral-700">
            <span class="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span>Reviewed by ${article.author} &bull; Evidence-Based Guide</span>
          </div>
        </header>

        <!-- Hero Cover Image -->
        <div class="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-neutral-100 mb-10 shadow-sm">
          <img
            src="${article.image}"
            alt="${article.title}"
            class="w-full h-full object-cover object-center"
          />
        </div>

        <!-- Key Scientific Takeaways -->
        <section class="bg-[#f7f7f7] border-l-4 border-black rounded-r-2xl p-6 sm:p-8 mb-12">
          <h2 class="font-headline text-sm font-black uppercase tracking-[0.12em] text-black mb-4">
            Key Evidence-Based Takeaways
          </h2>
          <ul class="space-y-3">
            ${article.keyTakeaways.map((point) => `
              <li class="flex items-start gap-3 text-sm sm:text-[15px] text-neutral-800 leading-relaxed">
                <svg class="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                <span>${point}</span>
              </li>
            `).join('')}
          </ul>
        </section>

        <!-- Main Article Body -->
        <div class="space-y-9 mb-14">
          ${article.sections.map((sec) => `
            <section>
              <h2 class="font-headline text-xl sm:text-2xl font-black text-neutral-950 tracking-tight mb-3">
                ${sec.heading}
              </h2>
              <p class="text-[15.5px] sm:text-[17px] text-neutral-700 leading-[1.78]">
                ${sec.body}
              </p>
            </section>
          `).join('')}
        </div>

        <!-- Embedded YouTube Lecture -->
        <section class="mb-14 bg-neutral-950 text-white rounded-2xl p-6 sm:p-8 overflow-hidden">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
            <div>
              <span class="inline-block text-[10px] font-black uppercase tracking-[0.16em] text-[#e5ff00] mb-1">
                Featured Video Lecture
              </span>
              <h2 class="font-headline text-lg sm:text-xl font-bold text-white leading-snug">
                ${article.youtubeLecture.title}
              </h2>
              <p class="text-xs text-neutral-400 mt-1">${article.youtubeLecture.speaker}</p>
            </div>
            <a
              href="${article.youtubeLecture.url}"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold uppercase tracking-wider text-white transition-colors shrink-0 self-start sm:self-center"
            >
              Watch on YouTube
              <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
            </a>
          </div>

          <div class="relative aspect-video w-full rounded-xl overflow-hidden bg-black border border-neutral-800">
            <iframe
              class="w-full h-full"
              src="https://www.youtube-nocookie.com/embed/${article.youtubeLecture.videoId}?rel=0"
              title="${article.youtubeLecture.title}"
              frameborder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowfullscreen
              loading="lazy"
            ></iframe>
          </div>
        </section>

        <!-- Peer-Reviewed Scientific References -->
        <section class="mb-14 border-t border-neutral-200 pt-10">
          <div class="flex items-center gap-2.5 mb-6">
            <svg class="w-5 h-5 text-neutral-900" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
            <h2 class="font-headline text-xl sm:text-2xl font-black text-neutral-950 tracking-tight">
              Peer-Reviewed Scientific References
            </h2>
          </div>

          <div class="space-y-4">
            ${article.references.map((ref, idx) => `
              <div class="p-5 rounded-xl bg-[#f8f8f8] border border-neutral-200/80">
                <div class="flex items-start gap-3">
                  <span class="text-xs font-black text-neutral-500 mt-0.5">[${idx + 1}]</span>
                  <div class="flex-1 min-w-0">
                    <p class="text-xs sm:text-[13px] font-medium text-neutral-900 leading-relaxed mb-2">
                      ${ref.citation}
                    </p>
                    <p class="text-xs text-neutral-600 leading-relaxed mb-2.5">
                      <strong>Key Finding:</strong> ${ref.summary}
                    </p>
                    <div class="flex flex-wrap items-center gap-3">
                      <a
                        href="${ref.url}"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-emerald-700 hover:text-emerald-900 underline underline-offset-4"
                      >
                        View Study / DOI
                        <svg class="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                      </a>
                      ${ref.pmid ? `
                        <a
                          href="https://pubmed.ncbi.nlm.nih.gov/${ref.pmid}/"
                          target="_blank"
                          rel="noopener noreferrer"
                          class="text-[11px] font-semibold text-neutral-500 hover:text-black"
                        >
                          PubMed PMID: ${ref.pmid}
                        </a>
                      ` : ''}
                    </div>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        </section>

        <!-- Related Store CTA Banner -->
        <section class="bg-black text-white rounded-2xl p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-16">
          <div>
            <span class="text-[10px] font-black uppercase tracking-[0.16em] text-[#e5ff00] block mb-1.5">
              100% Authentic &bull; Lab-Verified Imports
            </span>
            <h3 class="font-headline text-xl sm:text-2xl font-black uppercase tracking-tight">
              Ready to apply the science?
            </h3>
            <p class="text-xs sm:text-sm text-neutral-300 mt-1">
              Cash on delivery across all 69 Wilayas of Algeria.
            </p>
          </div>
          <button
            id="blog-shop-related-btn"
            data-category="${article.relatedCategory}"
            class="px-6 py-3.5 bg-[#e5ff00] hover:bg-white text-black font-headline font-black text-xs uppercase tracking-widest rounded-lg transition-colors cursor-pointer shrink-0"
          >
            ${article.relatedCtaLabel} &rarr;
          </button>
        </section>

        <!-- More Articles -->
        <section class="border-t border-neutral-200 pt-12">
          <h2 class="font-headline text-xl sm:text-2xl font-black text-neutral-950 tracking-tight mb-6">
            More From ADEM Journal
          </h2>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
            ${otherArticles.map((other) => `
              <article
                class="blog-article-card group bg-[#f5f5f5] hover:bg-[#eeeeee] transition-colors cursor-pointer flex flex-col overflow-hidden"
                data-article-id="${other.id}"
              >
                <div class="relative aspect-[16/10] w-full overflow-hidden bg-neutral-200">
                  <img
                    src="${other.image}"
                    alt="${other.title}"
                    class="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div class="p-5 flex flex-col flex-grow justify-between">
                  <div>
                    <span class="block text-[10px] font-bold uppercase tracking-[0.12em] text-neutral-700 mb-2">
                      ${other.category}
                    </span>
                    <h3 class="font-headline text-base sm:text-lg font-extrabold text-neutral-900 leading-snug line-clamp-2">
                      ${other.title}
                    </h3>
                  </div>
                  <div class="mt-4 flex items-center justify-between text-xs text-neutral-500">
                    <span>${other.date}</span>
                    <span class="font-bold uppercase tracking-wider text-[11px] text-neutral-900">Read More &rarr;</span>
                  </div>
                </div>
              </article>
            `).join('')}
          </div>
        </section>

      </div>
    </article>
  `;
}
