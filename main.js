 const environmentalIssues = [
            {
                id: 0,
                ar: "التغير المناخي",
                en: "Climate Change",
                descAr: "ارتفاع درجات حرارة الأرض نتيجة زيادة انبعاثات الغازات الدفيئة، مما يؤدي إلى ذوبان الجليد القطبي وتغيرات مناخية حادة.",
                descEn: "Rising global temperatures caused by greenhouse gas emissions, leading to polar ice melt and extreme weather patterns.",
                metric: "+1.45°C Global Temp",
                icon: "fa-temperature-half",
                accentClass: "text-sunAmber bg-amber-500/15 border-amber-500/30"
            },
            {
                id: 1,
                ar: "تلوث الهواء",
                en: "Air Pollution",
                descAr: "تلوث الغلاف الجوي بدخان المصانع وعوادم السيارات، مما يضر بصحة الإنسان ويؤثر على نقاء الهواء الذي نتنفسه.",
                descEn: "Contamination of the atmosphere by industrial smoke and vehicle exhaust, harming human health and air quality.",
                metric: "CO2 & PM2.5 Emissions",
                icon: "fa-smog",
                accentClass: "text-slate-300 bg-slate-500/15 border-slate-500/30"
            },
            {
                id: 2,
                ar: "إزالة الغابات",
                en: "Deforestation",
                descAr: "قطع الأشجار وتدمير الغابات الطبيعية، مما يقلل من إنتاج الأكسجين ويزيد من ظاهرة التصحر وفقدان التنوع البيولوجي.",
                descEn: "Clearing forests and natural trees, reducing oxygen production while accelerating desertification and habitat loss.",
                metric: "10M Hectares Lost/Yr",
                icon: "fa-tree",
                accentClass: "text-sage bg-forest/15 border-forest/30"
            },
            {
                id: 3,
                ar: "التلوث البلاستيكي",
                en: "Plastic Pollution",
                descAr: "تراكم النفايات البلاستيكية في التربة والمحيطات لسنوات طويلة، مما يهدد الكائنات البحرية والسلسلة الغذائية.",
                descEn: "Accumulation of non-biodegradable plastic waste in soils and oceans, endangering marine life and ecosystems.",
                metric: "14M Tons in Oceans",
                icon: "fa-bottle-water",
                accentClass: "text-purple-300 bg-purple-500/15 border-purple-500/30"
            },
            {
                id: 4,
                ar: "ندرة المياه",
                en: "Water Scarcity",
                descAr: "تناقص مصادر المياه العذبة وجفاف الأنهار بسبب التغير المناخي والاستهلاك غير الرشيد للموارد المائية.",
                descEn: "Depletion of freshwater sources and river droughts driven by climate shifts and unsustainable water usage.",
                metric: "2.2B Lack Safe Water",
                icon: "fa-droplet-slash",
                accentClass: "text-sky-300 bg-sky-500/15 border-sky-500/30"
            }
        ];

        const translations = {
            ar: {
                nav_home: "الرئيسية",
                nav_problems: "المشكلات البيئية",
                nav_solutions: "الحلول",
                nav_about: "عن المبادرة",
                orbit_caption: "دوران الأرض حول الشمس • Earth Orbiting the Sun",
                hero_tag: "مبادرة .NAFAS البيئية • Environmental Initiative",
                hero_title: "كوكب واحد يدور حول الشمس.. فلنحافظ على نَفَسه",
                hero_subtitle: "استكشف أبرز المشاكل المؤثرة على البيئة باللغتين العربية والإنجليزية. اضغط على أي مشكلة لمعرفة تأثيرها الحقيقي على كوكب الأرض.",
                issues_label: "المشاكل المؤثرة على البيئة (عربي / English):",
                sec_problems_title: "المشكلات البيئية المؤثرة على كوكبنا",
                sec_problems_desc: "نظرة واضحة ومبسطة لأهم خمسة تحديات تواجه البيئة اليوم باللغتين العربية والإنجليزية.",
                sec_solutions_title: "الحلول العملية لحماية البيئة",
                sec_solutions_desc: "خطوات واقعية يمكن للأفراد والمجتمعات تطبيقها لتقليل التلوث واستعادة التوازن الطبيعي.",
                sol_1_title: "التحول للطاقة النظيفة",
                sol_1_desc: "الاعتماد على الطاقة الشمسية وطاقة الرياح بدلاً من الوقود الأحفوري لتقليل الانبعاثات الكربونية في الهواء.",
                sol_2_title: "التشجير وزيادة المساحات الخضراء",
                sol_2_desc: "زراعة الأشجار وحماية الغابات لامتصاص ثاني أكسيد الكربون وتحسين جودة الهواء ومكافحة التصحر.",
                sol_3_title: "إعادة التدوير وترشيد الاستهلاك",
                sol_3_desc: "تقليل النفايات البلاستيكية وإعادة تدويرها، واستخدام تقنيات ذكية للحفاظ على كل قطرة مياه عذبة.",
                about_title: "عن مبادرة .NAFAS — نَفَس جديد لكوكب الأرض",
                about_desc: "مبادرة .NAFAS هي منصة توعوية تهدف إلى تبسيط المفاهيم البيئية وعرض المشكلات التي تهدد كوكب الأرض بأسلوب بصري واضح باللغتين العربية والإنجليزية، لتشجيع الشباب والمجتمع على المشاركة الإيجابية في حماية البيئة.",
                back_top: "العودة إلى مدار الكوكب",
                footer_note: "مبادرة حماية البيئة • نحو مستقبل أخضر ومستدام"
            },
            en: {
                nav_home: "Home",
                nav_problems: "Environmental Issues",
                nav_solutions: "Solutions",
                nav_about: "About",
                orbit_caption: "Earth Orbiting the Sun • دوران الأرض حول الشمس",
                hero_tag: ".NAFAS Environmental Initiative • مبادرة نفس البيئية",
                hero_title: "One Planet Orbiting the Sun.. Let's Protect Its Breath",
                hero_subtitle: "Explore the major environmental problems affecting Earth in both Arabic and English. Select any issue tag below to read its impact.",
                issues_label: "Environmental Issues (Arabic / English):",
                sec_problems_title: "Environmental Issues Affecting Our Planet",
                sec_problems_desc: "A clear, straightforward overview of the five key challenges facing our environment today in Arabic and English.",
                sec_solutions_title: "Practical Solutions to Protect Nature",
                sec_solutions_desc: "Realistic actions individuals and communities can take to reduce pollution and restore ecological balance.",
                sol_1_title: "Transition to Clean Energy",
                sol_1_desc: "Adopting solar and wind energy instead of fossil fuels to cut harmful carbon emissions in the atmosphere.",
                sol_2_title: "Reforestation & Green Spaces",
                sol_2_desc: "Planting trees and protecting forests to absorb carbon dioxide, purify air, and combat desertification.",
                sol_3_title: "Recycling & Water Conservation",
                sol_3_desc: "Reducing single-use plastics through recycling and adopting smart habits to save every drop of freshwater.",
                about_title: "About .NAFAS — A Fresh Breath for Planet Earth",
                about_desc: ".NAFAS is an environmental awareness initiative built to present Earth's ecological challenges clearly in both Arabic and English, inspiring youth and communities to take positive action for a sustainable future.",
                back_top: "Back to Planet Orbit",
                footer_note: "Environmental Competition Entry • Toward a Clean & Sustainable Future"
            }
        };

        let currentLang = 'ar';
        let activeIssueId = 0;
        let orbitPaused = false;

        function renderIssueTags() {
            const container = document.getElementById('issueTagsContainer');
            container.innerHTML = environmentalIssues.map((item, index) => {
                const isActive = index === activeIssueId;
                return `
                    <button onclick="selectIssue(${index})"
                        class="px-3.5 py-2 rounded-xl bg-surface hover:bg-surfaceHover hairline-border transition-all cursor-pointer flex items-center gap-2 text-start ${isActive ? 'issue-btn-active' : ''}">
                        <span class="text-xs sm:text-sm font-bold text-white">${item.ar}</span>
                        <span class="text-slate-500 text-xs">—</span>
                        <span class="font-english text-xs font-semibold ${isActive ? 'text-sage' : 'text-slate-400'}" dir="ltr">${item.en}</span>
                    </button>
                `;
            }).join('');
        }

        function selectIssue(index) {
            activeIssueId = index;
            const item = environmentalIssues[index];

            document.getElementById('detailTitleAr').textContent = item.ar;
            document.getElementById('detailTitleEn').textContent = item.en;
            document.getElementById('detailDescAr').textContent = item.descAr;
            document.getElementById('detailDescEn').textContent = item.descEn;
            document.getElementById('detailMetric').textContent = item.metric;

            const iconWrap = document.getElementById('detailIconWrap');
            iconWrap.className = `w-9 h-9 rounded-xl border flex items-center justify-center ${item.accentClass}`;
            iconWrap.innerHTML = `<i class="fa-solid ${item.icon}"></i>`;

            renderIssueTags();
        }

        function renderOverviewGrid() {
            const grid = document.getElementById('problemsOverviewGrid');
            grid.innerHTML = environmentalIssues.map((item, index) => `
                <div onclick="selectIssue(${index}); document.getElementById('home').scrollIntoView({behavior:'smooth'});"
                     class="p-6 rounded-2xl bg-surface hover:bg-surfaceHover hairline-border transition-colors cursor-pointer flex flex-col justify-between">
                    <div>
                        <div class="flex items-center justify-between gap-2 mb-4">
                            <span class="w-10 h-10 rounded-xl border flex items-center justify-center ${item.accentClass}">
                                <i class="fa-solid ${item.icon}"></i>
                            </span>
                            <span class="font-english text-xs font-semibold text-slate-400">${item.metric}</span>
                        </div>
                        <h3 class="text-lg font-extrabold text-white mb-0.5">${item.ar}</h3>
                        <p class="font-english text-xs font-semibold text-sage mb-3" dir="ltr">${item.en}</p>
                        <p class="text-slate-300 text-sm leading-relaxed mb-3" dir="rtl">${item.descAr}</p>
                        <p class="text-slate-400 text-xs leading-relaxed font-english pt-2.5 border-t border-white/10" dir="ltr">${item.descEn}</p>
                    </div>
                </div>
            `).join('');
        }

        function toggleOrbit() {
            orbitPaused = !orbitPaused;
            const track = document.getElementById('orbitTrack');
            const icon = document.getElementById('orbitIcon');
            if (orbitPaused) {
                track.classList.add('paused');
                icon.className = 'fa-solid fa-play text-[10px] text-sage';
            } else {
                track.classList.remove('paused');
                icon.className = 'fa-solid fa-pause text-[10px]';
            }
        }

        function toggleLanguage() {
            currentLang = currentLang === 'ar' ? 'en' : 'ar';
            const html = document.documentElement;
            html.setAttribute('lang', currentLang);
            html.setAttribute('dir', currentLang === 'ar' ? 'rtl' : 'ltr');

            const dict = translations[currentLang];
            document.querySelectorAll('[data-i18n]').forEach(el => {
                const key = el.getAttribute('data-i18n');
                if (dict[key]) el.textContent = dict[key];
            });
        }

        function toggleMobileMenu() {
            document.getElementById('mobileMenu').classList.toggle('hidden');
        }

        function closeMobileMenu() {
            document.getElementById('mobileMenu').classList.add('hidden');
        }

        window.onload = function() {
            selectIssue(0);
            renderOverviewGrid();
        };