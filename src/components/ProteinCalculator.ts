import { COLLECTION_PRODUCTS } from './ProductsCollection';

export interface ProteinCalcState {
  isOpen: boolean;
  step: number; // 1..10, 11 = calculating animation, 12 = results report
  name: string;
  gender: 'male' | 'female' | '';
  ageRange: string;
  heightUnit: 'cm' | 'ft';
  heightCm: number;
  heightFt: number;
  heightIn: number;
  weightUnit: 'kg' | 'lb';
  weightKg: number;
  weightLb: number;
  goal: 'bulk' | 'maintain' | 'lose' | '';
  dailyActivity: 'sedentary' | 'light' | 'moderate' | 'very' | '';
  weeklyExercise: 'sedentary' | 'light' | 'moderate' | 'very' | '';
  fitnessGoals: string[]; // up to 2
  trainingWays: string[];
}

export const defaultProteinCalcState: ProteinCalcState = {
  isOpen: false,
  step: 1,
  name: '',
  gender: '',
  ageRange: '',
  heightUnit: 'cm',
  heightCm: 175,
  heightFt: 5,
  heightIn: 9,
  weightUnit: 'kg',
  weightKg: 75,
  weightLb: 165,
  goal: '',
  dailyActivity: '',
  weeklyExercise: '',
  fitnessGoals: [],
  trainingWays: []
};

export interface MacroResults {
  proteinMin: number;
  proteinMax: number;
  carbsMin: number;
  carbsMax: number;
  fatMin: number;
  fatMax: number;
  caloriesMin: number;
  caloriesMax: number;
}

export function calculateMacros(state: ProteinCalcState): MacroResults {
  const rawWeightKg = state.weightUnit === 'kg'
    ? state.weightKg
    : Math.round(state.weightLb * 0.453592);

  const heightCm = state.heightUnit === 'cm'
    ? state.heightCm
    : Math.round((state.heightFt * 12 + state.heightIn) * 2.54);
  const heightM = heightCm / 100;

  // Estimate mid-point age from range
  const ageMap: Record<string, number> = {
    'Under 18': 17,
    '18-25': 22,
    '26-30': 28,
    '31-35': 33,
    '36-40': 38,
    '41-45': 43,
    '46-55': 50,
    '56-65': 60,
    '66-75': 70,
    '75+': 77
  };
  const age = ageMap[state.ageRange] || 26;

  // 1. Mifflin-St Jeor (1990) BMR Equation (Academy of Nutrition & Dietetics gold standard)
  const genderOffset = state.gender === 'female' ? -161 : 5;
  const bmr = 10 * rawWeightKg + 6.25 * heightCm - 5 * age + genderOffset;

  // 2. Total Daily Energy Expenditure (TDEE) via Physical Activity Level (PAL)
  const dailyMultMap: Record<string, number> = {
    sedentary: 1.20,
    light: 1.35,
    moderate: 1.50,
    very: 1.65
  };
  const exBonusMap: Record<string, number> = {
    sedentary: 0.00,
    light: 0.075,
    moderate: 0.15,
    very: 0.25
  };

  const multiplier = (dailyMultMap[state.dailyActivity] || 1.35) + (exBonusMap[state.weeklyExercise] || 0.1);
  const tdee = bmr * multiplier;

  // 3. Goal-Adjusted Caloric Range
  const minCalFloor = state.gender === 'female' ? 1200 : 1400;
  let caloriesMin: number;
  let caloriesMax: number;

  if (state.goal === 'bulk') {
    // Lean surplus (+250 to +500 kcal) to maximize hypertrophy while limiting fat gain
    caloriesMin = Math.max(minCalFloor, Math.round(tdee + 250));
    caloriesMax = Math.max(caloriesMin + 200, Math.round(tdee + 500));
  } else if (state.goal === 'lose') {
    // Moderate evidence-based deficit (-300 to -500 kcal) to preserve lean mass
    caloriesMin = Math.max(minCalFloor, Math.round(tdee - 500));
    caloriesMax = Math.max(caloriesMin + 150, Math.round(tdee - 300));
  } else {
    caloriesMin = Math.max(minCalFloor, Math.round(tdee - 150));
    caloriesMax = Math.max(caloriesMin + 200, Math.round(tdee + 150));
  }

  // 4. Adjusted Body Weight for Protein if BMI > 30 (prevents overestimation at high adiposity)
  const bmi = rawWeightKg / (heightM * heightM);
  const refWeight25 = 25 * (heightM * heightM);
  const proteinWeightKg = bmi > 30
    ? refWeight25 + 0.4 * (rawWeightKg - refWeight25)
    : rawWeightKg;

  // 5. Evidence-Based Protein Factors (g/kg/day)
  // Based on ISSN Position Stand (Jäger et al., 2017), Morton et al. (2018), Helms et al. (2014)
  const isStrengthOrFunctional = state.trainingWays.some(t =>
    t.includes('Resistance') || t.includes('Functional') || t.includes('Team')
  );
  const isEndurance = state.trainingWays.some(t =>
    t.includes('Endurance') || t.includes('Running') || t.includes('Cycling')
  );

  let minFactor = 1.2;
  let maxFactor = 1.6;

  if (state.weeklyExercise === 'sedentary') {
    minFactor = state.goal === 'lose' ? 1.2 : 1.0;
    maxFactor = state.goal === 'lose' ? 1.5 : 1.3;
  } else if (state.weeklyExercise === 'light') {
    minFactor = 1.3;
    maxFactor = 1.7;
  } else if (state.weeklyExercise === 'moderate' || state.weeklyExercise === 'very') {
    if (isStrengthOrFunctional || state.fitnessGoals.includes('Increase strength') || state.fitnessGoals.includes('Hit daily protein levels')) {
      // Morton et al. (2018) / ISSN: 1.6 - 2.2 g/kg for resistance-trained hypertrophy
      minFactor = 1.6;
      maxFactor = 2.2;
    } else if (isEndurance) {
      // ACSM / ISSN endurance athletes: 1.4 - 1.8 g/kg
      minFactor = 1.4;
      maxFactor = 1.8;
    } else {
      minFactor = 1.5;
      maxFactor = 2.0;
    }
  }

  // Helms et al. (2014): higher protein during caloric deficit preserves lean mass
  if (state.goal === 'lose' && state.weeklyExercise !== 'sedentary') {
    minFactor = Math.max(minFactor, 1.8);
    maxFactor = Math.min(2.4, Math.max(maxFactor, 2.3));
  } else if (state.goal === 'bulk' && state.weeklyExercise !== 'sedentary') {
    minFactor = Math.max(minFactor, 1.6);
    maxFactor = Math.max(maxFactor, 2.2);
  }

  // PROT-AGE (Bauer et al., 2013): slight bump for adults 56+ to overcome anabolic resistance
  if (age >= 56) {
    minFactor = Math.max(minFactor, 1.2);
    maxFactor = Math.min(2.4, maxFactor + 0.1);
  }

  const proteinMin = Math.round(proteinWeightKg * minFactor);
  const proteinMax = Math.round(proteinWeightKg * maxFactor);

  // 6. Dietary Fat: 22% - 30% of calories (supports hormone synthesis, AMDR 20-35%)
  const fatMin = Math.round((caloriesMin * 0.22) / 9);
  const fatMax = Math.round((caloriesMax * 0.30) / 9);

  // 7. Carbohydrates: Remaining calories after protein (4 kcal/g) and fat (9 kcal/g)
  const carbsMin = Math.max(80, Math.round((caloriesMin - proteinMax * 4 - fatMax * 9) / 4));
  const carbsMax = Math.max(carbsMin + 50, Math.round((caloriesMax - proteinMin * 4 - fatMin * 9) / 4));

  return {
    proteinMin,
    proteinMax,
    carbsMin,
    carbsMax,
    fatMin,
    fatMax,
    caloriesMin,
    caloriesMax
  };
}

function isStepValid(state: ProteinCalcState): boolean {
  switch (state.step) {
    case 1: return state.name.trim().length > 0;
    case 2: return state.gender !== '';
    case 3: return state.ageRange !== '';
    case 4: return true;
    case 5: return true;
    case 6: return state.goal !== '';
    case 7: return state.dailyActivity !== '';
    case 8: return state.weeklyExercise !== '';
    case 9: return state.fitnessGoals.length > 0;
    case 10: return state.trainingWays.length > 0;
    default: return true;
  }
}

export function renderProteinCalculatorSideTab(): string {
  return `
    <!-- Sticky Green Side Tab (Exact Match to Optimum Nutrition Mobile/Desktop) -->
    <button 
      id="open-protein-calc-tab" 
      class="fixed left-0 top-1/2 -translate-y-1/2 z-40 bg-[#3a9c46] hover:bg-[#2f843a] text-white font-body font-extrabold tracking-normal text-[10px] sm:text-xs uppercase tracking-[0.16em] py-3.5 px-1.5 sm:px-2 rounded-r-md shadow-xl transition-all cursor-pointer flex items-center justify-center border border-l-0 border-white/20"
      style="writing-mode: vertical-rl; text-orientation: mixed;"
      title="Open Protein Calculator"
    >
      PROTEIN CALCULATOR
    </button>
  `;
}

export function renderProteinCalculatorModal(state: ProteinCalcState): string {
  if (!state.isOpen) return '';

  // Step 12: Results Report View (White clean report matching ON Images 14 & 15)
  if (state.step === 12) {
    const macros = calculateMacros(state);
    const displayName = state.name.trim() || 'Champion';

    // Pick store protein & goal-based products
    const storeWhey = COLLECTION_PRODUCTS.find(p => p.id === 'adem-100-pure-whey-matcha') || COLLECTION_PRODUCTS[2];
    const recommendedProducts = state.goal === 'bulk'
      ? COLLECTION_PRODUCTS.filter(p => p.id.includes('gainer') || p.id.includes('whey') || p.id.includes('sauvage')).slice(0, 4)
      : state.goal === 'lose'
        ? COLLECTION_PRODUCTS.filter(p => p.id.includes('iso-whey') || p.id.includes('isolate') || p.id.includes('pure-whey') || p.id.includes('eaa')).slice(0, 4)
        : COLLECTION_PRODUCTS.filter(p => p.category === 'PROTEIN' || p.id.includes('whey')).slice(0, 4);

    return `
      <div id="protein-calc-overlay" class="fixed inset-0 z-[110] bg-white text-black overflow-y-auto select-none">
        
        <!-- Top Dark Header Bar (Matching Image 14) -->
        <div class="sticky top-0 z-30 w-full bg-[#111111] text-white px-4 sm:px-8 h-14 sm:h-16 flex items-center justify-between border-b border-neutral-800 shadow-md">
          <div class="flex items-center gap-2">
            <img src="/images/adem-logo-transparent.png" alt="ADEM NUTRITION" class="h-6 sm:h-7 w-auto object-contain brightness-100" />
          </div>
          <button 
            id="protein-calc-close" 
            class="px-3 py-1.5 border border-neutral-700 text-xs font-body font-extrabold tracking-normal uppercase tracking-wider text-white hover:bg-white hover:text-black transition-colors cursor-pointer flex items-center gap-1.5"
          >
            <span>CLOSE</span>
            <span>✕</span>
          </button>
        </div>

        <div class="max-w-2xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
          
          <!-- Personalized Title -->
          <div class="text-center mb-6 sm:mb-8">
            <h2 class="font-body font-extrabold tracking-normal text-3xl sm:text-4xl text-black tracking-tight leading-tight">
              ${displayName}, Here's Your Report
            </h2>
            <p class="text-xs sm:text-sm font-body text-neutral-600 mt-2 max-w-md mx-auto">
              Your estimated daily needs based on your personal data, activity level and training goals.
            </p>
          </div>

          <!-- Dark Diagonal-Striped Macro Card (Matching Image 14 1:1) -->
          <div 
            class="w-full p-6 sm:p-8 text-white text-center shadow-2xl mb-5 border border-neutral-800"
            style="background-color: #141416; background-image: repeating-linear-gradient(-45deg, #1b1b1e, #1b1b1e 6px, #121214 6px, #121214 12px);"
          >
            <div class="text-sm sm:text-base font-body font-bold text-white">Your estimated daily needs</div>
            <div class="text-xs text-neutral-400 mt-0.5 pb-4 border-b border-white/15">Based on your answers.</div>

            <div class="py-6 sm:py-8">
              <div class="font-body font-extrabold tracking-normal text-5xl sm:text-6xl tracking-tight text-[#c9a36a]">
                ${macros.proteinMin}-${macros.proteinMax}g
              </div>
              <div class="flex items-center justify-center gap-2 mt-2 text-sm sm:text-base font-body font-extrabold tracking-normal tracking-[0.2em] uppercase text-white">
                <svg class="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="6" y="7" width="12" height="14" rx="2"/><path d="M8 7V4h8v3"/><line x1="9" y1="12" x2="15" y2="12"/>
                </svg>
                <span>PROTEIN</span>
              </div>
            </div>

            <div class="grid grid-cols-3 gap-2 pt-4 border-t border-white/15 text-center">
              <div>
                <div class="text-[10px] sm:text-xs font-headline font-bold uppercase tracking-widest text-neutral-400">CARBS</div>
                <div class="text-xs sm:text-sm font-body font-bold text-white mt-0.5">${macros.carbsMin}-${macros.carbsMax}g</div>
              </div>
              <div>
                <div class="text-[10px] sm:text-xs font-headline font-bold uppercase tracking-widest text-neutral-400">FAT</div>
                <div class="text-xs sm:text-sm font-body font-bold text-white mt-0.5">${macros.fatMin}-${macros.fatMax}g</div>
              </div>
              <div>
                <div class="text-[10px] sm:text-xs font-headline font-bold uppercase tracking-widest text-neutral-400">CALORIES</div>
                <div class="text-xs sm:text-sm font-body font-bold text-white mt-0.5">${macros.caloriesMin}-${macros.caloriesMax} kcal</div>
              </div>
            </div>
          </div>

          <!-- Recalculate Button -->
          <button 
            id="protein-calc-restart" 
            class="w-full py-3.5 bg-black hover:bg-neutral-800 text-white font-body font-extrabold tracking-normal text-xs sm:text-sm uppercase tracking-[0.18em] transition-colors cursor-pointer mb-4"
          >
            RECALCULATE MY PROTEIN NEEDS
          </button>

          <!-- Evidence-Based Scientific Methodology Note -->
          <div class="p-3.5 bg-neutral-50 border border-neutral-200 text-[11px] font-body text-neutral-600 leading-relaxed mb-10">
            <span class="font-bold text-black">Scientific Basis:</span> Calculations use the <span class="font-semibold text-black">Mifflin-St Jeor (1990)</span> BMR equation, <span class="font-semibold text-black">ISSN Position Stand on Protein &amp; Exercise (Jäger et al., 2017)</span>, <span class="font-semibold text-black">Morton et al. (2018, BJSM)</span> (1.6–2.2 g/kg for resistance training), and <span class="font-semibold text-black">Helms et al. (2014)</span> (1.8–2.4 g/kg during fat loss).
          </div>

          <!-- ============================================================== -->
          <!-- MEAL & STORE PRODUCT SUGGESTIONS (Matching Image 15) -->
          <!-- ============================================================== -->
          <div class="mb-12">
            <h3 class="font-body font-extrabold tracking-normal text-2xl sm:text-3xl text-center text-black tracking-tight mb-6">
              How do I eat all that protein in a day?
            </h3>

            <div class="flex gap-3.5 overflow-x-auto pb-4 snap-x">
              
              <!-- Item 1: Store Whey Product -->
              <div class="w-[132px] sm:w-[152px] flex-shrink-0 snap-start flex flex-col items-center text-center group">
                <div class="w-full aspect-square bg-[#f4f4f4] border border-neutral-200 p-3 flex items-center justify-center mb-2.5">
                  <img src="${storeWhey.image}" alt="${storeWhey.name}" class="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform" />
                </div>
                <div class="font-body font-bold text-xs text-black leading-tight line-clamp-2">${storeWhey.name}</div>
                <div class="text-[11px] text-neutral-500 mt-1">1 scoop (30g)</div>
                <div class="font-body font-extrabold tracking-normal text-sm text-[#3a9c46] mt-0.5">24g Protein</div>
              </div>

              <!-- Item 2: Oatmeal / Cream of Rice -->
              <div class="w-[132px] sm:w-[152px] flex-shrink-0 snap-start flex flex-col items-center text-center">
                <div class="w-full aspect-square bg-[#f4f4f4] border border-neutral-200 p-3 flex items-center justify-center mb-2.5">
                  <svg class="w-20 h-20 text-amber-200" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="38" fill="#ffffff" stroke="#e5e5e5" stroke-width="3"/>
                    <circle cx="50" cy="50" r="30" fill="#e6cfa8"/>
                    <circle cx="42" cy="44" r="3" fill="#d4b483"/><circle cx="56" cy="40" r="2.5" fill="#c8a472"/>
                    <circle cx="58" cy="55" r="3" fill="#d4b483"/><circle cx="40" cy="58" r="2.5" fill="#c8a472"/>
                    <circle cx="49" cy="51" r="2" fill="#c8a472"/>
                  </svg>
                </div>
                <div class="font-body font-bold text-xs text-black leading-tight">Oatmeal / Cream of Rice</div>
                <div class="text-[11px] text-neutral-500 mt-1">75g dry</div>
                <div class="font-body font-extrabold tracking-normal text-sm text-[#3a9c46] mt-0.5">9g Protein</div>
              </div>

              <!-- Item 3: Grilled Chicken Breast -->
              <div class="w-[132px] sm:w-[152px] flex-shrink-0 snap-start flex flex-col items-center text-center">
                <div class="w-full aspect-square bg-[#f4f4f4] border border-neutral-200 p-3 flex items-center justify-center mb-2.5">
                  <svg class="w-20 h-20" viewBox="0 0 100 100">
                    <ellipse cx="50" cy="52" rx="34" ry="20" fill="#e8b882" stroke="#c88d50" stroke-width="2"/>
                    <line x1="30" y1="42" x2="38" y2="62" stroke="#9e5a23" stroke-width="3" stroke-linecap="round"/>
                    <line x1="45" y1="36" x2="53" y2="66" stroke="#9e5a23" stroke-width="3" stroke-linecap="round"/>
                    <line x1="60" y1="38" x2="68" y2="64" stroke="#9e5a23" stroke-width="3" stroke-linecap="round"/>
                  </svg>
                </div>
                <div class="font-body font-bold text-xs text-black leading-tight">Grilled Chicken Breast</div>
                <div class="text-[11px] text-neutral-500 mt-1">160g - 1 large</div>
                <div class="font-body font-extrabold tracking-normal text-sm text-[#3a9c46] mt-0.5">50g Protein</div>
              </div>

              <!-- Item 4: Eggs -->
              <div class="w-[132px] sm:w-[152px] flex-shrink-0 snap-start flex flex-col items-center text-center">
                <div class="w-full aspect-square bg-[#f4f4f4] border border-neutral-200 p-3 flex items-center justify-center mb-2.5">
                  <svg class="w-20 h-20" viewBox="0 0 100 100">
                    <ellipse cx="38" cy="52" rx="16" ry="22" fill="#f5d5a7" stroke="#d9b27c" stroke-width="2"/>
                    <ellipse cx="62" cy="54" rx="16" ry="22" fill="#f5d5a7" stroke="#d9b27c" stroke-width="2"/>
                  </svg>
                </div>
                <div class="font-body font-bold text-xs text-black leading-tight">4 Whole Eggs</div>
                <div class="text-[11px] text-neutral-500 mt-1">Breakfast / Dinner</div>
                <div class="font-body font-extrabold tracking-normal text-sm text-[#3a9c46] mt-0.5">24g Protein</div>
              </div>

            </div>
          </div>

          <!-- ============================================================== -->
          <!-- RECOMMENDED PROTEIN PRODUCTS FROM STORE (Matching Image 15) -->
          <!-- ============================================================== -->
          <div class="pt-6 border-t border-neutral-200">
            <h3 class="font-body font-extrabold tracking-normal text-2xl sm:text-3xl text-center text-black tracking-tight mb-2">
              Recommended for you
            </h3>
            <p class="text-xs font-body font-semibold tracking-normal uppercase tracking-widest text-neutral-500 text-center mb-6">
              BEST ADEM NUTRITION® PROTEINS TO HIT YOUR DAILY TARGET
            </p>

            <div class="grid grid-cols-2 gap-3 sm:gap-5">
              ${recommendedProducts.map(p => `
                <div class="bg-white border border-neutral-200 p-3 flex flex-col justify-between group">
                  <div>
                    <div class="relative w-full aspect-[4/5] bg-[#f4f4f4] p-2 sm:p-3 flex items-center justify-center mb-3 overflow-hidden">
                      ${p.badge ? `
                        <span class="absolute top-2 left-2 z-10 px-1.5 py-0.5 bg-white text-[8px] sm:text-[9px] font-body font-extrabold tracking-normal uppercase tracking-wider border border-neutral-200">
                          ${p.badge}
                        </span>
                      ` : ''}
                      <img src="${p.image}" alt="${p.name}" class="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-300" />
                    </div>
                    <h4 class="font-body font-extrabold tracking-normal text-xs sm:text-sm uppercase text-black leading-tight line-clamp-2">
                      ${p.name}
                    </h4>
                    <p class="text-[10px] font-body font-semibold tracking-normal text-neutral-500 uppercase mt-1 truncate">
                      ${p.flavor}
                    </p>
                  </div>

                  <div class="mt-3 pt-2 border-t border-neutral-100 flex items-center justify-between gap-2">
                    <span class="font-body font-extrabold tracking-normal text-xs sm:text-sm text-black">
                      ${p.price.toLocaleString()} DA
                    </span>
                    <button 
                      class="calc-add-product-btn px-2.5 py-1.5 bg-black text-white hover:bg-[#3a9c46] font-body font-extrabold tracking-normal text-[10px] uppercase tracking-wider transition-colors cursor-pointer"
                      data-product-id="${p.id}"
                      data-product-name="${p.name}"
                      data-product-price="${p.price}"
                      data-product-flavor="${p.flavor}"
                      data-product-image="${p.image}"
                    >
                      ADD +
                    </button>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

        </div>
      </div>
    `;
  }

  // Step 11: Calculating Animation Screen (Matching Image 13)
  if (state.step === 11) {
    return `
      <div id="protein-calc-overlay" class="fixed inset-0 z-[110] bg-[#141416] text-white flex flex-col items-center justify-center p-6 select-none overflow-hidden">
        <div 
          class="absolute inset-0 bg-cover bg-center opacity-60 blur-[10px] scale-110 pointer-events-none" 
          style="background-image: url('/images/hero-adem-mobile.jpg');"
        ></div>
        <div class="absolute inset-0 bg-black/50 pointer-events-none"></div>

        <div class="relative z-10 flex flex-col items-center text-center">
          <div class="w-44 h-44 sm:w-52 sm:h-52 rounded-full border-4 border-neutral-700 border-t-[#3a9c46] flex items-center justify-center relative animate-spin" style="animation-duration: 1.4s;">
          </div>
          <div class="absolute top-0 w-44 h-44 sm:w-52 sm:h-52 flex flex-col items-center justify-center pointer-events-none px-6">
            <img src="/images/adem-logo-transparent.png" alt="ADEM NUTRITION" class="w-28 sm:w-32 h-auto object-contain brightness-100" />
          </div>
          <p class="font-body font-extrabold tracking-normal text-lg sm:text-xl tracking-wide text-white mt-6 animate-pulse">
            Calculating your results...
          </p>
        </div>
      </div>
    `;
  }

  // Steps 1..10: Questionnaire Wizard (Matching Images 3..12)
  const progressPercent = Math.round((state.step / 10) * 100);
  const canProceed = isStepValid(state);

  const renderStepContent = (): string => {
    switch (state.step) {
      case 1:
        return `
          <h2 class="font-body font-extrabold tracking-normal text-2xl sm:text-3xl text-white text-center mb-6">
            Hey there! What's your name?
          </h2>
          <div class="w-full text-left">
            <label class="block text-xs font-body font-bold text-white/90 mb-1.5">First name</label>
            <input 
              type="text" 
              id="calc-name-input" 
              value="${state.name}" 
              placeholder="Enter your name"
              class="w-full px-4 py-3.5 bg-white text-black placeholder-neutral-400 text-sm font-medium rounded-xs focus:outline-none focus:ring-2 focus:ring-[#3a9c46]"
            />
          </div>
        `;

      case 2:
        return `
          <h2 class="font-body font-extrabold tracking-normal text-2xl sm:text-3xl text-white text-center mb-2">
            What is your gender at birth?
          </h2>
          <p class="text-xs text-white/70 underline mb-6 cursor-help" title="Biological sex affects basal metabolic rate (BMR) calculation.">Why we ask? ⌄</p>
          <div class="w-full space-y-3">
            <button class="calc-gender-btn w-full py-4 font-body font-extrabold tracking-normal text-sm uppercase tracking-wider transition-all cursor-pointer rounded-xs ${state.gender === 'male' ? 'bg-[#3a9c46] text-white ring-2 ring-white' : 'bg-white text-black hover:bg-neutral-100'}" data-val="male">
              MALE ♂
            </button>
            <button class="calc-gender-btn w-full py-4 font-body font-extrabold tracking-normal text-sm uppercase tracking-wider transition-all cursor-pointer rounded-xs ${state.gender === 'female' ? 'bg-[#3a9c46] text-white ring-2 ring-white' : 'bg-white text-black hover:bg-neutral-100'}" data-val="female">
              FEMALE ♀
            </button>
          </div>
        `;

      case 3: {
        const ages = ['Under 18', '18-25', '26-30', '31-35', '36-40', '41-45', '46-55', '56-65', '66-75', '75+'];
        return `
          <h2 class="font-body font-extrabold tracking-normal text-2xl sm:text-3xl text-white text-center mb-2">
            What's your age?
          </h2>
          <p class="text-xs text-white/70 underline mb-3">Why we ask? ⌄</p>
          <p class="text-[11px] text-white/80 text-center mb-5 max-w-xs">
            The formula we use to calculate calorie requirements is specifically for those over the age of 18.
          </p>
          <div class="w-full grid grid-cols-2 gap-2.5">
            ${ages.map(a => `
              <button class="calc-age-btn py-3.5 font-body font-bold text-xs sm:text-sm rounded-xs transition-all cursor-pointer ${state.ageRange === a ? 'bg-[#3a9c46] text-white ring-2 ring-white' : 'bg-white text-black hover:bg-neutral-100'}" data-val="${a}">
                ${a}
              </button>
            `).join('')}
          </div>
        `;
      }

      case 4: {
        const cmOptions = Array.from({ length: 66 }, (_, i) => 145 + i); // 145..210 cm
        const ftOptions = [4, 5, 6, 7];
        const inOptions = Array.from({ length: 12 }, (_, i) => i);
        return `
          <h2 class="font-body font-extrabold tracking-normal text-2xl sm:text-3xl text-white text-center mb-2">
            What's your height?
          </h2>
          <p class="text-xs text-white/70 underline mb-5">Why we ask? ⌄</p>

          <div class="w-full grid grid-cols-2 gap-2.5 mb-5">
            <button id="calc-h-cm-btn" class="py-3 rounded-full font-body font-extrabold tracking-normal text-xs uppercase tracking-wider border transition-all cursor-pointer ${state.heightUnit === 'cm' ? 'bg-white text-black border-white' : 'bg-transparent text-white border-white/50 hover:border-white'}">
              CM
            </button>
            <button id="calc-h-ft-btn" class="py-3 rounded-full font-body font-extrabold tracking-normal text-xs uppercase tracking-wider border transition-all cursor-pointer ${state.heightUnit === 'ft' ? 'bg-white text-black border-white' : 'bg-transparent text-white border-white/50 hover:border-white'}">
              FEET/INCHES
            </button>
          </div>

          ${state.heightUnit === 'cm' ? `
            <select id="calc-height-cm" class="w-full px-4 py-3.5 bg-white text-black font-body font-bold text-sm rounded-xs cursor-pointer focus:outline-none">
              ${cmOptions.map(c => `<option value="${c}" ${state.heightCm === c ? 'selected' : ''}>${c} cm</option>`).join('')}
            </select>
          ` : `
            <div class="w-full grid grid-cols-2 gap-2.5">
              <select id="calc-height-ft" class="w-full px-4 py-3.5 bg-white text-black font-body font-bold text-sm rounded-xs cursor-pointer focus:outline-none">
                ${ftOptions.map(f => `<option value="${f}" ${state.heightFt === f ? 'selected' : ''}>${f} ft</option>`).join('')}
              </select>
              <select id="calc-height-in" class="w-full px-4 py-3.5 bg-white text-black font-body font-bold text-sm rounded-xs cursor-pointer focus:outline-none">
                ${inOptions.map(i => `<option value="${i}" ${state.heightIn === i ? 'selected' : ''}>${i} in</option>`).join('')}
              </select>
            </div>
          `}
        `;
      }

      case 5: {
        const kgOptions = Array.from({ length: 111 }, (_, i) => 40 + i); // 40..150 kg
        const lbOptions = Array.from({ length: 221 }, (_, i) => 90 + i); // 90..310 lb
        return `
          <h2 class="font-body font-extrabold tracking-normal text-2xl sm:text-3xl text-white text-center mb-2">
            What's your weight?
          </h2>
          <p class="text-xs text-white/70 underline mb-5">Why we ask? ⌄</p>

          <div class="w-full grid grid-cols-2 gap-2.5 mb-5">
            <button id="calc-w-kg-btn" class="py-3 rounded-full font-body font-extrabold tracking-normal text-xs uppercase tracking-wider border transition-all cursor-pointer ${state.weightUnit === 'kg' ? 'bg-white text-black border-white' : 'bg-transparent text-white border-white/50 hover:border-white'}">
              KG
            </button>
            <button id="calc-w-lb-btn" class="py-3 rounded-full font-body font-extrabold tracking-normal text-xs uppercase tracking-wider border transition-all cursor-pointer ${state.weightUnit === 'lb' ? 'bg-white text-black border-white' : 'bg-transparent text-white border-white/50 hover:border-white'}">
              LB
            </button>
          </div>

          ${state.weightUnit === 'kg' ? `
            <select id="calc-weight-kg" class="w-full px-4 py-3.5 bg-white text-black font-body font-bold text-sm rounded-xs cursor-pointer focus:outline-none">
              ${kgOptions.map(k => `<option value="${k}" ${state.weightKg === k ? 'selected' : ''}>${k} kg</option>`).join('')}
            </select>
          ` : `
            <select id="calc-weight-lb" class="w-full px-4 py-3.5 bg-white text-black font-body font-bold text-sm rounded-xs cursor-pointer focus:outline-none">
              ${lbOptions.map(l => `<option value="${l}" ${state.weightLb === l ? 'selected' : ''}>${l} lb</option>`).join('')}
            </select>
          `}
        `;
      }

      case 6: {
        const goals = [
          { id: 'bulk', label: 'Gain Weight/Bulk-Up' },
          { id: 'maintain', label: 'Maintain current body weight' },
          { id: 'lose', label: 'Lose body fat & maintain muscle' }
        ];
        return `
          <h2 class="font-body font-extrabold tracking-normal text-2xl sm:text-3xl text-white text-center mb-2">
            What best describes your goal?
          </h2>
          <p class="text-xs text-white/70 underline mb-6">Why we ask? ⌄</p>
          <div class="w-full grid grid-cols-2 gap-2.5">
            ${goals.map(g => `
              <button class="calc-goal-btn p-4 min-h-[76px] flex items-center justify-center text-center font-body font-bold text-xs sm:text-sm rounded-xs transition-all cursor-pointer ${state.goal === g.id ? 'bg-[#3a9c46] text-white ring-2 ring-white' : 'bg-white text-black hover:bg-neutral-100'}" data-val="${g.id}">
                ${g.label}
              </button>
            `).join('')}
          </div>
        `;
      }

      case 7: {
        const levels = [
          { id: 'sedentary', title: 'Sedentary', desc: 'Desk job or less than 3,000 steps/day' },
          { id: 'light', title: 'Light Active', desc: 'Desk job or 3,000 to 8,000 steps/day' },
          { id: 'moderate', title: 'Moderately Active', desc: 'Active job or 8,000 to 12,000 steps/day' },
          { id: 'very', title: 'Very Active', desc: 'Physical job or more than 12,000 steps/day' }
        ];
        return `
          <h2 class="font-body font-extrabold tracking-normal text-2xl sm:text-3xl text-white text-center mb-2">
            How active are you in your daily life?
          </h2>
          <p class="text-xs text-white/70 underline mb-6">Why we ask? ⌄</p>
          <div class="w-full grid grid-cols-2 gap-2.5">
            ${levels.map(l => `
              <button class="calc-daily-btn p-3.5 min-h-[88px] flex flex-col items-center justify-center text-center rounded-xs transition-all cursor-pointer ${state.dailyActivity === l.id ? 'bg-[#3a9c46] text-white ring-2 ring-white' : 'bg-white text-black hover:bg-neutral-100'}" data-val="${l.id}">
                <span class="font-body font-extrabold text-xs sm:text-sm">${l.title}</span>
                <span class="text-[10px] leading-tight mt-1 ${state.dailyActivity === l.id ? 'text-white/90' : 'text-neutral-600'}">${l.desc}</span>
              </button>
            `).join('')}
          </div>
        `;
      }

      case 8: {
        const exLevels = [
          { id: 'sedentary', title: 'Sedentary', desc: 'Little or no exercise' },
          { id: 'light', title: 'Light Active', desc: 'Less than 20 mins daily' },
          { id: 'moderate', title: 'Moderately Active', desc: '30-60 min 3-4 times' },
          { id: 'very', title: 'Very Active', desc: 'More 60 min 5-7 times' }
        ];
        return `
          <h2 class="font-body font-extrabold tracking-normal text-2xl sm:text-3xl text-white text-center mb-2">
            How much do you exercise/train weekly?
          </h2>
          <p class="text-xs text-white/70 underline mb-6">Why we ask? ⌄</p>
          <div class="w-full grid grid-cols-2 gap-2.5">
            ${exLevels.map(l => `
              <button class="calc-ex-btn p-3.5 min-h-[84px] flex flex-col items-center justify-center text-center rounded-xs transition-all cursor-pointer ${state.weeklyExercise === l.id ? 'bg-[#3a9c46] text-white ring-2 ring-white' : 'bg-white text-black hover:bg-neutral-100'}" data-val="${l.id}">
                <span class="font-body font-extrabold text-xs sm:text-sm">${l.title}</span>
                <span class="text-[10px] leading-tight mt-1 ${state.weeklyExercise === l.id ? 'text-white/90' : 'text-neutral-600'}">${l.desc}</span>
              </button>
            `).join('')}
          </div>
        `;
      }

      case 9: {
        const fitGoals = [
          'Support recovery',
          'Improve energy prior to exercise',
          'Improve daily energy levels',
          'Increase strength',
          'Support Training & competition',
          'Hit daily protein levels'
        ];
        return `
          <h2 class="font-body font-extrabold tracking-normal text-2xl sm:text-3xl text-white text-center mb-2">
            What are your health & fitness goals?
          </h2>
          <p class="text-xs text-white/70 underline mb-2">Why we ask? ⌄</p>
          <p class="text-xs text-white/90 mb-5">Select up to 2 options</p>
          <div class="w-full grid grid-cols-2 gap-2.5">
            ${fitGoals.map(fg => {
              const selected = state.fitnessGoals.includes(fg);
              return `
                <button class="calc-fitgoal-btn p-3.5 min-h-[72px] flex items-center justify-center text-center font-body font-bold text-xs sm:text-sm rounded-xs transition-all cursor-pointer ${selected ? 'bg-[#3a9c46] text-white ring-2 ring-white' : 'bg-white text-black hover:bg-neutral-100'}" data-val="${fg}">
                  ${fg}
                </button>
              `;
            }).join('')}
          </div>
        `;
      }

      case 10: {
        const ways = [
          { title: 'Resistance / Weight Training', desc: 'Strength training with weights or resistance' },
          { title: 'Functional Fitness', desc: 'CrossFit, circuit training, HIIT' },
          { title: 'Team Sports', desc: 'Football, Rugby, Basketball, Cricket' },
          { title: 'Endurance Sports', desc: 'Swimming, racket sports' },
          { title: 'Running', desc: 'Track, treadmill, road' },
          { title: 'Cycling / Spinning', desc: '' },
          { title: 'Yoga / Pilates', desc: '' },
          { title: 'Other Sports', desc: 'Boxing, martial arts' }
        ];
        return `
          <h2 class="font-body font-extrabold tracking-normal text-2xl sm:text-3xl text-white text-center mb-2">
            What are your favorite ways to train?
          </h2>
          <p class="text-xs text-white/70 underline mb-5">Why we ask? ⌄</p>
          <div class="w-full grid grid-cols-2 gap-2.5 max-h-[55vh] overflow-y-auto pr-1">
            ${ways.map(w => {
              const selected = state.trainingWays.includes(w.title);
              return `
                <button class="calc-train-btn p-3 min-h-[72px] flex flex-col items-center justify-center text-center rounded-xs transition-all cursor-pointer ${selected ? 'bg-[#3a9c46] text-white ring-2 ring-white' : 'bg-white text-black hover:bg-neutral-100'}" data-val="${w.title}">
                  <span class="font-body font-extrabold text-xs">${w.title}</span>
                  ${w.desc ? `<span class="text-[9px] leading-tight mt-1 ${selected ? 'text-white/90' : 'text-neutral-600'}">${w.desc}</span>` : ''}
                </button>
              `;
            }).join('')}
          </div>
        `;
      }

      default:
        return '';
    }
  };

  return `
    <div id="protein-calc-overlay" class="fixed inset-0 z-[110] bg-[#141416] text-white flex flex-col justify-between select-none overflow-hidden">
      <!-- Blurred Whey Protein Tub Background (Exact Match to Reference) -->
      <div 
        class="absolute inset-0 bg-cover bg-center opacity-70 blur-[9px] scale-110 pointer-events-none" 
        style="background-image: url('/images/hero-adem-mobile.jpg');"
      ></div>
      <div class="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/75 pointer-events-none"></div>

      <!-- Top Header with Logo & Close Button -->
      <div class="relative z-10 w-full max-w-lg mx-auto px-5 pt-5 pb-3 flex items-center justify-between">
        <div class="w-8"></div>
        <div class="flex flex-col items-center">
          <img src="/images/adem-logo-transparent.png" alt="ADEM NUTRITION" class="h-7 sm:h-8 w-auto object-contain brightness-100 drop-shadow-md" />
        </div>
        <button id="protein-calc-close" class="w-8 h-8 flex items-center justify-center text-white/90 hover:text-white cursor-pointer" aria-label="Close">
          <svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
      </div>

      <!-- Progress Bar -->
      <div class="relative z-10 w-full max-w-md mx-auto px-5 mb-4">
        <div class="w-full h-1.5 bg-white/90 rounded-full overflow-hidden shadow-xs">
          <div class="h-full bg-[#3a9c46] transition-all duration-300" style="width: ${progressPercent}%;"></div>
        </div>
      </div>

      <!-- Step Body -->
      <div class="relative z-10 flex-1 w-full max-w-md mx-auto px-5 flex flex-col items-center justify-center overflow-y-auto py-4">
        ${renderStepContent()}
      </div>

      <!-- Bottom Previous / Next Bar (Matches Optimum Nutrition Screenshot 1:1) -->
      <div class="relative z-10 w-full bg-black/40 backdrop-blur-sm border-t border-white/25 px-4 py-3.5">
        <div class="max-w-md mx-auto flex items-center gap-3">
          ${state.step > 1 ? `
            <button id="calc-prev-btn" class="flex-1 py-3.5 bg-black/25 border border-white/80 text-white font-body font-bold text-xs uppercase tracking-wider rounded-[2px] hover:bg-white/15 transition-colors cursor-pointer">
              PREVIOUS
            </button>
          ` : ''}
          <button 
            id="calc-next-btn" 
            class="flex-1 py-3.5 font-body text-xs uppercase tracking-wider rounded-[2px] transition-colors ${canProceed ? 'bg-white hover:bg-[#3a9c46] text-black hover:text-white font-extrabold shadow-lg cursor-pointer' : 'bg-[#a6a6a6]/90 text-[#1c1c1c] font-bold cursor-not-allowed'}"
            ${!canProceed ? 'disabled' : ''}
          >
            ${state.step === 10 ? 'CALCULATE RESULTS' : 'NEXT'}
          </button>
        </div>
      </div>
    </div>
  `;
}
