/**
 * قسم "لماذا تختارنا" — تصميم عربي كامل (RTL) بـ 4 بطاقات وأيقونات ثلاثية الأبعاد بألوان حيوية متعددة
 */

export function renderTrustBar(isVerifyModalOpen: boolean = false): string {
  const pillars = [
    {
      title: 'منتجات أصلية ومضمونة',
      desc: 'مكملات مستوردة ومختومة رسمياً مع إمكانية التحقق من رمز الدفعة عند الاستلام.',
      iconBg: 'bg-blue-50',
      actionHtml: `
        <button id="trust-verify-btn" class="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-800 transition-colors cursor-pointer">
          <span>كيف تتحقق من الأصالة؟</span>
          <span aria-hidden="true">&larr;</span>
        </button>
      `,
      // 3D Royal Blue, Gold Rim & Emerald Checkmark Shield
      icon: `
        <svg class="w-14 h-14 drop-shadow-[0_8px_14px_rgba(37,99,235,0.28)]" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="shieldGoldRim" x1="12" y1="6" x2="52" y2="56" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#FEF08A"/>
              <stop offset="45%" stop-color="#F59E0B"/>
              <stop offset="100%" stop-color="#B45309"/>
            </linearGradient>
            <linearGradient id="shieldBlueBody" x1="16" y1="10" x2="48" y2="54" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#60A5FA"/>
              <stop offset="50%" stop-color="#2563EB"/>
              <stop offset="100%" stop-color="#1E3A8A"/>
            </linearGradient>
            <linearGradient id="shieldGloss" x1="32" y1="10" x2="32" y2="34" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.5"/>
              <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
            </linearGradient>
          </defs>
          <ellipse cx="32" cy="59" rx="16" ry="3" fill="#1E3A8A" fill-opacity="0.16"/>
          <!-- 3D Extruded Back Edge -->
          <path d="M32 7L12 15.5V30.5C12 43.2 20.6 54.4 32 58C43.4 54.4 52 43.2 52 30.5V15.5L32 7Z" fill="#92400E" transform="translate(0,2)"/>
          <!-- Outer Gold Metallic Bevel -->
          <path d="M32 6L12 14.5V29.5C12 42.2 20.6 53.4 32 57C43.4 53.4 52 42.2 52 29.5V14.5L32 6Z" fill="url(#shieldGoldRim)"/>
          <!-- Inner Royal Blue 3D Core -->
          <path d="M32 9.5L15.5 16.6V29.3C15.5 40.1 22.6 49.7 32 53C41.4 49.7 48.5 40.1 48.5 29.3V16.6L32 9.5Z" fill="url(#shieldBlueBody)"/>
          <!-- Top Specular Gloss -->
          <path d="M32 9.5L15.5 16.6V27C21 24 27 23 32 23C37 23 43 24 48.5 27V16.6L32 9.5Z" fill="url(#shieldGloss)"/>
          <!-- 3D White & Mint Checkmark -->
          <path d="M23.5 31.5L29.5 37.5L41.5 25" stroke="#1E3A8A" stroke-opacity="0.45" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" transform="translate(0,1.6)"/>
          <path d="M23.5 31.5L29.5 37.5L41.5 25" stroke="#FFFFFF" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      `
    },
    {
      title: 'توصيل سريع لجميع الولايات',
      desc: 'شحن سريع وموثوق لباب المنزل أو المكتب في كامل ولايات الوطن خلال ٢٤ إلى ٤٨ ساعة.',
      iconBg: 'bg-orange-50',
      actionHtml: '',
      // 3D Isometric Vibrant Orange, White & Sky-Blue Express Delivery Truck
      icon: `
        <svg class="w-14 h-14 drop-shadow-[0_8px_14px_rgba(234,88,12,0.24)]" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="truckTop" x1="8" y1="16" x2="40" y2="28" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#FFFFFF"/>
              <stop offset="100%" stop-color="#F1F5F9"/>
            </linearGradient>
            <linearGradient id="truckSide" x1="8" y1="22" x2="36" y2="44" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#F8FAFC"/>
              <stop offset="100%" stop-color="#CBD5E1"/>
            </linearGradient>
            <linearGradient id="cabOrange" x1="36" y1="22" x2="58" y2="45" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#FB923C"/>
              <stop offset="55%" stop-color="#F97316"/>
              <stop offset="100%" stop-color="#C2410C"/>
            </linearGradient>
            <linearGradient id="windshieldSky" x1="42" y1="24" x2="54" y2="33" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#7DD3FC"/>
              <stop offset="100%" stop-color="#0284C7"/>
            </linearGradient>
          </defs>
          <!-- Ground Shadow -->
          <ellipse cx="32" cy="54" rx="24" ry="4" fill="#0F172A" fill-opacity="0.14"/>
          <!-- Speed Motion Lines -->
          <rect x="4" y="25" width="7" height="2.4" rx="1.2" fill="#F97316" fill-opacity="0.7"/>
          <rect x="2" y="31" width="9" height="2.4" rx="1.2" fill="#FB923C" fill-opacity="0.45"/>
          <!-- Cargo Box 3D Left/Back Plane -->
          <path d="M10 21L28 14L42 19V39L24 46L10 40V21Z" fill="url(#truckSide)"/>
          <!-- Cargo Box 3D Top Roof -->
          <path d="M10 21L28 14L42 19L24 26L10 21Z" fill="url(#truckTop)"/>
          <!-- Cargo Box 3D Front-Right Panel -->
          <path d="M24 26L42 19V39L24 46V26Z" fill="#E2E8F0"/>
          <!-- Vibrant Express Orange Stripe -->
          <path d="M10 33L24 38.5L42 31.5V35.5L24 42.5L10 37V33Z" fill="#F97316"/>
          <!-- Chassis Base -->
          <path d="M12 41L24 46L56 41L56 44L24 49L12 44V41Z" fill="#334155"/>
          <!-- 3D Vibrant Orange Cab -->
          <path d="M38 24L49 21L56 29V41L42 44V31L38 24Z" fill="url(#cabOrange)"/>
          <!-- Cab Roof Highlight -->
          <path d="M38 24L49 21L53 24L42 27L38 24Z" fill="#FDBA74"/>
          <!-- Sky-Blue Windshield -->
          <path d="M43 26.5L50 24.5L54.5 30.5L43 33V26.5Z" fill="url(#windshieldSky)"/>
          <!-- Warm Headlight -->
          <ellipse cx="54.5" cy="37.5" rx="1.7" ry="2.3" fill="#FEF08A"/>
          <!-- Rear 3D Wheel -->
          <circle cx="21" cy="46.5" r="5.5" fill="#1E293B"/>
          <circle cx="21" cy="46.5" r="2.7" fill="#E2E8F0"/>
          <circle cx="21" cy="46.5" r="1.1" fill="#475569"/>
          <!-- Front 3D Wheel -->
          <circle cx="46" cy="45" r="5.5" fill="#1E293B"/>
          <circle cx="46" cy="45" r="2.7" fill="#E2E8F0"/>
          <circle cx="46" cy="45" r="1.1" fill="#475569"/>
        </svg>
      `
    },
    {
      title: 'الدفع عند الاستلام',
      desc: 'لا تدفع أي مبلغ مسبقاً؛ عاين طلبك وتأكد من الختم الأصلي ثم ادفع عند الاستلام.',
      iconBg: 'bg-emerald-50',
      actionHtml: '',
      // 3D Emerald Banknotes Stack & Gleaming Gold Coin
      icon: `
        <svg class="w-14 h-14 drop-shadow-[0_8px_14px_rgba(16,185,129,0.28)]" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="billGreenTop" x1="8" y1="16" x2="50" y2="42" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#6EE7B7"/>
              <stop offset="55%" stop-color="#10B981"/>
              <stop offset="100%" stop-color="#059669"/>
            </linearGradient>
            <linearGradient id="coinGoldBright" x1="36" y1="30" x2="54" y2="52" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#FEF08A"/>
              <stop offset="45%" stop-color="#FACC15"/>
              <stop offset="100%" stop-color="#D97706"/>
            </linearGradient>
          </defs>
          <ellipse cx="31" cy="56" rx="22" ry="3.5" fill="#064E3B" fill-opacity="0.15"/>
          <!-- Bottom Stacked Bills (3D Depth) -->
          <rect x="8" y="25" width="42" height="24" rx="4" transform="rotate(-6 8 25)" fill="#065F46"/>
          <rect x="8" y="22" width="42" height="24" rx="4" transform="rotate(-6 8 22)" fill="#047857"/>
          <!-- Main Top 3D Banknote -->
          <g transform="rotate(-6 8 19)">
            <rect x="8" y="19" width="42" height="24" rx="4" fill="url(#billGreenTop)"/>
            <rect x="11.5" y="22.5" width="35" height="17" rx="2.5" stroke="#ECFDF5" stroke-opacity="0.7" stroke-width="1.4"/>
            <!-- Center Currency Band -->
            <rect x="24" y="19" width="10" height="24" fill="#ECFDF5" fill-opacity="0.24"/>
            <circle cx="29" cy="31" r="4.5" fill="#ECFDF5" fill-opacity="0.92"/>
            <circle cx="15.5" cy="26" r="1.5" fill="#ECFDF5" fill-opacity="0.75"/>
            <circle cx="42.5" cy="36" r="1.5" fill="#ECFDF5" fill-opacity="0.75"/>
          </g>
          <!-- 3D Gold Coin in Foreground -->
          <circle cx="46" cy="43" r="10.5" fill="#B45309"/>
          <circle cx="44.5" cy="41.5" r="10.5" fill="url(#coinGoldBright)"/>
          <circle cx="44.5" cy="41.5" r="7.5" stroke="#FEF9C3" stroke-width="1.3"/>
          <path d="M44.5 37V46M42 39.5H46.5C47.6 39.5 47.6 41.5 46.5 41.5H42.5C41.4 41.5 41.4 43.5 42.5 43.5H47" stroke="#92400E" stroke-width="1.6" stroke-linecap="round"/>
        </svg>
      `
    },
    {
      title: 'استشارة ومرافقة مجانية',
      desc: 'فريق متخصص يساعدك مجاناً في اختيار المكمل والجرعات المناسبة لهدفك الرياضي.',
      iconBg: 'bg-violet-50',
      actionHtml: '',
      // 3D Violet-Indigo Studio Support Headset & Sky-Cyan Chat Bubble
      icon: `
        <svg class="w-14 h-14 drop-shadow-[0_8px_14px_rgba(124,58,237,0.24)]" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="bandSlate" x1="14" y1="10" x2="50" y2="34" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#475569"/>
              <stop offset="50%" stop-color="#1E293B"/>
              <stop offset="100%" stop-color="#0F172A"/>
            </linearGradient>
            <linearGradient id="cupViolet" x1="12" y1="28" x2="24" y2="46" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#A78BFA"/>
              <stop offset="55%" stop-color="#7C3AED"/>
              <stop offset="100%" stop-color="#5B21B6"/>
            </linearGradient>
            <linearGradient id="bubbleCyan" x1="38" y1="8" x2="58" y2="26" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#38BDF8"/>
              <stop offset="100%" stop-color="#0284C7"/>
            </linearGradient>
          </defs>
          <ellipse cx="32" cy="57" rx="18" ry="3" fill="#4C1D95" fill-opacity="0.14"/>
          <!-- Headband 3D Arc -->
          <path d="M16 33V28C16 19.163 23.163 12 32 12C40.837 12 48 19.163 48 28V33" stroke="url(#bandSlate)" stroke-width="5.5" stroke-linecap="round"/>
          <path d="M18 26C19.5 18.5 25.2 13.5 32 13.5" stroke="#94A3B8" stroke-opacity="0.55" stroke-width="1.6" stroke-linecap="round"/>
          <!-- Left 3D Earcup -->
          <rect x="10" y="28" width="10" height="17" rx="5" fill="#4C1D95"/>
          <rect x="13" y="29" width="8" height="15" rx="4" fill="url(#cupViolet)"/>
          <!-- Right 3D Earcup -->
          <rect x="44" y="28" width="10" height="17" rx="5" fill="#4C1D95"/>
          <rect x="43" y="29" width="8" height="15" rx="4" fill="url(#cupViolet)"/>
          <!-- Boom Microphone -->
          <path d="M47 42C47 48.5 41 51.5 33 51.5" stroke="#334155" stroke-width="3" stroke-linecap="round"/>
          <rect x="28" y="49" width="7" height="5" rx="2.5" fill="#0F172A"/>
          <circle cx="30" cy="51.5" r="1.1" fill="#38BDF8"/>
          <!-- Floating 3D Sky-Blue Support Bubble -->
          <path d="M40 9H55C57.2 9 59 10.8 59 13V21C59 23.2 57.2 25 55 25H46L41 29V25H40C37.8 25 36 23.2 36 21V13C36 10.8 37.8 9 40 9Z" fill="url(#bubbleCyan)"/>
          <circle cx="43" cy="17" r="1.5" fill="#FFFFFF"/>
          <circle cx="47.5" cy="17" r="1.5" fill="#FFFFFF"/>
          <circle cx="52" cy="17" r="1.5" fill="#FFFFFF"/>
        </svg>
      `
    }
  ];

  return `
    <section id="trust-authenticity-bar" dir="rtl" class="w-full bg-[#F9FAFB] text-[#111827] border-t border-neutral-200/80 py-14 md:py-20 select-none">
      <div class="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        
        <!-- عنوان القسم -->
        <div class="text-center mb-10 md:mb-12">
          <h2 class="font-body font-extrabold text-2xl sm:text-3xl text-[#111827] tracking-tight">
            لماذا تختارنا؟
          </h2>
        </div>

        <!-- 4 بطاقات: خانتان في الصف على الهاتف و4 على الشاشات الكبيرة -->
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6 lg:gap-[32px]">
          ${pillars.map(p => `
            <div class="group bg-white rounded-2xl border border-neutral-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_10px_28px_rgba(0,0,0,0.08)] transition-all duration-300 px-3.5 py-6 sm:px-[24px] sm:py-[40px] flex flex-col items-center text-center justify-between">
              <div class="flex flex-col items-center text-center">
                <!-- أيقونة ثلاثية الأبعاد بألوان حيوية متعددة تكبر عند التمرير -->
                <div class="w-[74px] h-[74px] rounded-2xl ${p.iconBg} flex items-center justify-center mb-4 sm:mb-5 transition-transform duration-300 group-hover:scale-110">
                  ${p.icon}
                </div>

                <h3 class="font-body font-bold text-sm sm:text-lg text-[#111827] leading-snug transition-colors duration-300 group-hover:text-black">
                  ${p.title}
                </h3>

                <p class="font-body text-xs sm:text-sm text-[#6B7280] leading-relaxed mt-2">
                  ${p.desc}
                </p>
              </div>

              ${p.actionHtml ? `<div>${p.actionHtml}</div>` : ''}
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    ${isVerifyModalOpen ? `
      <div id="trust-verify-overlay" dir="rtl" class="fixed inset-0 z-[120] bg-black/75 backdrop-blur-xs flex items-center justify-center p-4 select-none">
        <div class="bg-white text-[#111827] max-w-md w-full p-6 sm:p-8 rounded-2xl border border-neutral-200 shadow-2xl relative text-right">
          <button id="trust-verify-close" class="absolute top-4 left-4 text-neutral-400 hover:text-black transition-colors cursor-pointer" aria-label="إغلاق">
            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>

          <span class="inline-block px-3 py-1 rounded-full bg-blue-50 text-blue-700 font-body font-bold text-xs mb-3">
            ضمان الأصالة الكامل
          </span>
          <h3 class="font-body font-extrabold text-xl text-[#111827] mb-1">
            كيف تتأكد من أن منتجك أصلي؟
          </h3>
          <p class="font-body text-xs text-[#6B7280] mb-5">
            اتبع هذه الخطوات البسيطة عند استلام طلبك:
          </p>

          <div class="space-y-4 border-t border-neutral-200 pt-4">
            <div class="flex items-start gap-3">
              <span class="w-6 h-6 rounded-full bg-blue-50 text-blue-700 font-body text-xs font-bold flex items-center justify-center flex-shrink-0">١</span>
              <div>
                <div class="font-body font-bold text-sm text-[#111827]">الختم الحراري الخارجي والداخلي</div>
                <p class="font-body text-xs text-[#6B7280] mt-0.5">تأكد من وجود الغلاف الحراري المحكم حول الغطاء وختم الأمان الداخلي السليم.</p>
              </div>
            </div>
            <div class="flex items-start gap-3">
              <span class="w-6 h-6 rounded-full bg-blue-50 text-blue-700 font-body text-xs font-bold flex items-center justify-center flex-shrink-0">٢</span>
              <div>
                <div class="font-body font-bold text-sm text-[#111827]">رقم الدفعة والرمز الشريطي</div>
                <p class="font-body text-xs text-[#6B7280] mt-0.5">كل علبة تحمل رقم دفعة مطبوعاً بالليزر وتاريخ صلاحية واضحاً يمكنك التحقق منه لدى الشركة المصنعة.</p>
              </div>
            </div>
            <div class="flex items-start gap-3">
              <span class="w-6 h-6 rounded-full bg-blue-50 text-blue-700 font-body text-xs font-bold flex items-center justify-center flex-shrink-0">٣</span>
              <div>
                <div class="font-body font-bold text-sm text-[#111827]">حق المعاينة قبل الدفع</div>
                <p class="font-body text-xs text-[#6B7280] mt-0.5">يمكنك فحص العلبة والتأكد من كل التفاصيل قبل تسليم المبلغ للموزع.</p>
              </div>
            </div>
          </div>

          <button id="trust-verify-done" class="w-full mt-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-body font-bold text-sm transition-colors cursor-pointer">
            فهمت، شكراً
          </button>
        </div>
      </div>
    ` : ''}
  `;
}
