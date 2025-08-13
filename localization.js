/* Al-Hudud Companion Localization */

// Translations object
const translations = {
    // English translations
    en: {
        // Loader
        loaderText: "Loading...",
        
        // Header
        headerTitle: "Al-Hudud",
        
        // Dashboard tab
        dashboardTabBtn: "Dashboard",
        bannerText: "Your support is sadaqah jariyah. May Allah reward you here and in the akhirah, Inshallah.",
        bannerSupportNowButton: "Support Now",
        insightReminderTitle: "Insight & Reminder",
        reminderLoadingText: "Loading a reminder...",
        refreshReminderBtn: "Refresh Reminder",
        protectionStatusTitle: "Protection Status",
        protectionStatusEnabled: "Enabled",
        protectionStatusDisabled: "Disabled",
        protectionToggleInfo: "Toggle Al-Hudud protection on or off.",
        protectionToggleWarning: "Turning protection OFF requires passing a commitment quiz.",
        progressTitle: "Your Progress",
        currentStreakLabel: "Current Streak",
        todaysBlocksLabel: "Today's Blocks",
        streakMessage: "Keep the flame alive! Every day counts.",
        analyticsInfoText: "Aim for zero blocks to protect and grow your streak!",
        challengeStreakTitle: "Today's Challenge & Discipline Streak",
        currentChallengeTitle: "Current Challenge",
        statusLabel: "Status:",
        disciplineStreakTitle: "Discipline Streak",
        daysLabel: "Days",
        overallProgressTitle: "Overall Progress",
        completedChallengesLabel: "Completed Challenges:",
        challengePointsLabel: "Total Challenge Points:",
        badgesEarnedTitle: "Badges Earned",
        streak3BadgeText: "3-Day Streak",
        streak7BadgeText: "7-Day Streak",
        challenges5BadgeText: "5 Challenges Done",
        
        // Prayer Times tab
        prayerTabBtn: "Prayer Times",
        prayerTimesTitle: "Prayer Times",
        fetchingPrayerTimesText: "Fetching prayer times...",
        
        // Settings tab
        settingsTabBtn: "Settings",
        generalSettingsTitle: "General Settings",
        enableBlurLabel: "Enable Blur on Detection:",
        blurSettingInfo: "Apply a blur effect when potentially inappropriate content is detected (on pages you remain on).",
        strictModeLabel: "Strict Blocking Mode:",
        strictModeInfo: "In Strict Mode, potentially inappropriate or haram content will be <strong>immediately blocked by redirecting the tab</strong>, with no option to proceed.",
        incognitoModeLabel: "Incognito Mode:",
        incognitoModeInfo: "To protect you in Incognito/Private mode, you <strong>must</strong> manually enable the extension in your browser's extension settings page.",
        openIncognitoSettingsPopup: "Open Extension Settings",
        saveSettingsPopup: "Save Settings",
        
        // Service Status tab
        statusTabBtn: "Service Status",
        serviceStatusTitle: "Service Status",
        serviceStatusChecking: "Checking service status...",
        serviceStatusOnline: "All services are online and operational.",
        serviceStatusOffline: "Some services may be experiencing issues.",
        serviceStatusInfo: "Monitors connectivity to a core service endpoint.",
        
        // Analytics tab
        analyticsTabBtn: "Analytics",
        analyticsDashboardTitle: "Analytics Dashboard",
        blockingStatsTitle: "Website Blocking Statistics",
        totalBlocksLabel: "Total Blocks (30 Days)",
        strictModeLabel: "Strict Mode Blocks",
        normalModeLabel: "Normal Mode Blocks",
        todayBlocksLabel: "Today's Blocks",
        weeklyBreakdownTitle: "Weekly Breakdown",
        thisWeekLabel: "This Week",
        lastWeekLabel: "Last Week",
        averageWeekLabel: "Weekly Average",
        protectionEffectivenessTitle: "Protection Effectiveness",
        protectionRateLabel: "Protection Rate",
        activeHoursLabel: "Active Hours Today",
        streakDaysLabel: "Protection Streak",
        challengeProgressTitle: "Challenge Progress",
        completedChallengesAnalyticsLabel: "Completed Challenges",
        activeChallengesAnalyticsLabel: "Active Challenges",
        challengeStreakAnalyticsLabel: "Challenge Streak",
        analyticsPrivacyInfo: "All analytics are stored locally and never shared with external services.",
        
        // Challenges tab
        challengesTabBtn: "Challenges",
        challengesTitle: "Islamic Challenges",
        currentChallengeHeader: "Current Challenge",
        availableChallengesHeader: "Available Challenges",
        challengeStatsHeader: "Your Progress",
        totalCompletedLabel: "Total Completed",
        currentStreakLabel: "Current Streak",
        challengePointsLabel: "Challenge Points",
        markCompleteText: "Mark today as complete",
        badgesHeader: "Achievement Badges",
        badgesInfo: "Earn badges by completing challenges, maintaining streaks, and staying protected. Each badge represents a milestone in your spiritual journey.",
        
        // Report Issue tab
        reportIssueTabBtn: "Report Issue",
        reportIssueTitle: "Report an Issue",
        reportIssueInfo: "Experiencing a problem or have a suggestion? Let us know.",
        issueNameLabel: "Name (Optional):",
        issueEmailLabel: "Your Email:",
        issueWebsiteLabel: "Website URL (Related to issue):",
        issueDescriptionLabel: "Description of Issue:",
        submitIssueButton: "Submit Report",
        
        // Support tab
        supportTabBtn: "Support",
        supportTabBannerText: "Your support is sadaqah jariyah - helping Muslims stay protected online. May Allah reward your contribution in the akhirah.",
        supportTitle: "Support Al-Hudud - Sadaqah Jariyah",
        supportText: "Your support helps maintain free Islamic protection for thousands of Muslims. This is sadaqah jariyah - ongoing charity that earns rewards even after we pass away. By supporting us, you help protect the Ummah digitally and earn continuous blessings, Inshallah.",
        contributeCryptoTitle: "Contribute via Crypto",
        cryptoInfo: "Send USDT (TRC20) or Tron (TRX) to support this sadaqah jariyah project.",
        supportDirectlyTitle: "Support This Noble Cause",
        supportDirectlyInfo: "Help us maintain free Islamic protection for the Ummah. Your contribution is sadaqah jariyah that benefits you in the akhirah.",
        donateNowBtn: "Support Now - Sadaqah Jariyah",
        appreciationText: "May Allah reward your generous support in this life and the next, Ameen.",

        
        // About tab
        aboutTabBtn: "About",
        aboutTitle: "About Al-Hudud",
        disableInitialPageBlurLabel: "Disable Initial Page Scan Effect:",
        disableInitialPageBlurInfo: "Turn off the brief visual effect shown when a page first loads and is scanned.",
        extensionNameLabel: "Extension Name:",
        versionLabel: "Version:",
        descriptionLabel: "Description:",
        upcomingFeaturesTitle: "Upcoming Features",
        enhancedAiFeature: "Enhanced AI detection for more accurate content filtering",
        communityFeaturesFeature: "Community features and accountability partners",
        mobileAppFeature: "Mobile app companion for cross-device protection",
        creditsTitle: "Credits",
        creditsText: "Al-Hudud - Powered by Downlabs.",
        teamText: "By Muslims, for Muslims"
    },
    
    // Arabic translations
    ar: {
        // Loader
        loaderText: "جاري التحميل...",
        
        // Header
        headerTitle: "رفيق الحدود",
        
        // Dashboard tab
        dashboardTabBtn: "لوحة التحكم",
        bannerText: "دعمك صدقة جارية - تساعد في حماية الأمة رقمياً. جزاك الله خيراً في الدنيا والآخرة، إن شاء الله.",
        bannerSupportNowButton: "ادعم الآن",
        supportTitle: "ادعم رفيق الحدود - صدقة جارية",
        supportText: "دعمك يساعد في الحفاظ على الحماية الإسلامية المجانية لآلاف المسلمين. هذه صدقة جارية - عمل خير مستمر يكسب الأجر حتى بعد الوفاة. بدعمك، تساعد في حماية الأمة رقمياً وتكسب البركات المستمرة، إن شاء الله.",
        contributeCryptoTitle: "التبرع عبر العملة المشفرة",
        cryptoInfo: "أرسل USDT (TRC20) أو Tron (TRX) لدعم مشروع الصدقة الجارية هذا.",
        supportDirectlyTitle: "ادعم هذه القضية النبيلة",
        supportDirectlyInfo: "ساعدنا في الحفاظ على الحماية الإسلامية المجانية للأمة. مساهمتك صدقة جارية تنفعك في الآخرة.",
        donateNowBtn: "ادعم الآن - صدقة جارية",
        appreciationText: "جزاك الله خيراً على دعمك الكريم في الدنيا والآخرة، آمين.",
        supportTabBannerText: "دعمك صدقة جارية - تساعد المسلمين في البقاء محميين على الإنترنت. جزاك الله خيراً على مساهمتك في الآخرة.",
        insightReminderTitle: "تبصرة وتذكير",
        reminderLoadingText: "جاري تحميل التذكير...",
        refreshReminderBtn: "تحديث التذكير",
        protectionStatusTitle: "حالة الحماية",
        protectionStatusEnabled: "مفعّلة",
        protectionStatusDisabled: "معطلة",
        protectionToggleInfo: "قم بتبديل حماية رفيق الحدود.",
        protectionToggleWarning: "إيقاف الحماية يتطلب اجتياز اختبار الالتزام.",
        progressTitle: "تقدمك",
        currentStreakLabel: "التتابع الحالي",
        todaysBlocksLabel: "حظر اليوم",
        streakMessage: "حافظ على اللهب حياً! كل يوم يحسب.",
        analyticsInfoText: "اهدف إلى صفر من عمليات الحظر لحماية وزيادة تتابعك!",
        challengeStreakTitle: "تحدي اليوم وتتابع الانضباط",
        currentChallengeTitle: "التحدي الحالي",
        statusLabel: "الحالة:",
        disciplineStreakTitle: "تتابع الانضباط",
        daysLabel: "أيام",
        overallProgressTitle: "التقدم العام",
        completedChallengesLabel: "التحديات المكتملة:",
        challengePointsLabel: "إجمالي نقاط التحدي:",
        badgesEarnedTitle: "الشارات المكتسبة",
        streak3BadgeText: "تتابع 3 أيام",
        streak7BadgeText: "تتابع 7 أيام",
        challenges5BadgeText: "5 تحديات مكتملة",
        
        // Prayer Times tab
        prayerTabBtn: "أوقات الصلاة",
        prayerTimesTitle: "أوقات الصلاة",
        fetchingPrayerTimesText: "جاري جلب أوقات الصلاة...",
        
        // Settings tab
        settingsTabBtn: "الإعدادات",
        generalSettingsTitle: "الإعدادات العامة",
        enableBlurLabel: "تمكين التمويه عند الكشف:",
        blurSettingInfo: "تطبيق تأثير ضبابي عند اكتشاف محتوى غير مناسب محتمل (على الصفحات التي تبقى عليها).",
        strictModeLabel: "وضع الحظر الصارم:",
        strictModeInfo: "في الوضع الصارم، سيتم <strong>حظر المحتوى غير المناسب أو الحرام فوراً عن طريق إعادة توجيه علامة التبويب</strong>، دون خيار للمتابعة.",
        incognitoModeLabel: "وضع التصفح المتخفي:",
        incognitoModeInfo: "لحمايتك في وضع التصفح المتخفي، يجب عليك <strong>تمكين الإضافة يدوياً</strong> في صفحة إعدادات الإضافات في المتصفح.",
        openIncognitoSettingsPopup: "فتح إعدادات الإضافة",
        saveSettingsPopup: "حفظ الإعدادات",
        
        // Service Status tab
        statusTabBtn: "حالة الخدمة",
        serviceStatusTitle: "حالة الخدمة",
        serviceStatusChecking: "جاري التحقق من حالة الخدمة...",
        serviceStatusOnline: "جميع الخدمات متصلة وتعمل.",
        serviceStatusOffline: "قد تواجه بعض الخدمات مشاكل.",
        serviceStatusInfo: "يراقب الاتصال بنقطة نهاية الخدمة الأساسية.",
               // Analytics tab
        analyticsTabBtn: "التحليلات",
        analyticsDashboardTitle: "لوحة التحليلات",
        blockingStatsTitle: "إحصائيات حظر المواقع",
        totalBlocksLabel: "إجمالي الحظر (30 يوماً)",
        strictModeLabel: "حظر الوضع الصارم",
        normalModeLabel: "حظر الوضع العادي",
        todayBlocksLabel: "حظر اليوم",
        weeklyBreakdownTitle: "التفصيل الأسبوعي",
        thisWeekLabel: "هذا الأسبوع",
        lastWeekLabel: "الأسبوع الماضي",
        averageWeekLabel: "المتوسط الأسبوعي",
        protectionEffectivenessTitle: "فعالية الحماية",
        protectionRateLabel: "معدل الحماية",
        activeHoursLabel: "الساعات النشطة اليوم",
        streakDaysLabel: "تتابع الحماية",
        challengeProgressTitle: "تقدم التحديات",
        completedChallengesAnalyticsLabel: "التحديات المكتملة",
        activeChallengesAnalyticsLabel: "التحديات النشطة",
        challengeStreakAnalyticsLabel: "تتابع التحديات",
        analyticsPrivacyInfo: "جميع التحليلات محفوظة محلياً ولا تُشارك مع خدمات خارجية.",
        
        // Challenges tab
        challengesTabBtn: "التحديات",
        challengesTitle: "التحديات الإسلامية",
        currentChallengeHeader: "التحدي الحالي",
        availableChallengesHeader: "التحديات المتاحة",
        challengeStatsHeader: "تقدمك",
        totalCompletedLabel: "إجمالي المكتمل",
        currentStreakLabel: "التتابع الحالي",
        challengePointsLabel: "نقاط التحدي",
        markCompleteText: "تحديد اليوم كمكتمل",
        badgesHeader: "شارات الإنجاز",
        badgesInfo: "احصل على الشارات من خلال إكمال التحديات والحفاظ على التتابع والبقاء محمياً. كل شارة تمثل معلماً في رحلتك الروحية.",
        
        // Report Issue tab
        reportIssueTabBtn: "الإبلاغ عن مشكلة",
        reportIssueTitle: "الإبلاغ عن مشكلة",
        reportIssueInfo: "هل تواجه مشكلة أو لديك اقتراح؟ أخبرنا.",
        issueNameLabel: "الاسم (اختياري):",
        issueEmailLabel: "بريدك الإلكتروني:",
        issueWebsiteLabel: "عنوان URL للموقع (متعلق بالمشكلة):",
        issueDescriptionLabel: "وصف المشكلة:",
        submitIssueButton: "إرسال التقرير",
        
        // Support tab
        supportTabBtn: "الدعم",
        supportTabBannerText: "دعمك لبنيتنا التحتية يساعدنا على تحسين رفيق الحدود للجميع. شكراً لجميع المتبرعين الذين يؤمنون برسالتنا!",
        supportTitle: "هل ستكون من الـ 1% الذين يهتمون فعلاً؟",
        supportText: "رفيق الحدود هو مشروع **مجاني، غير ربحي، مفتوح المصدر** بناه الطلاب. نعتمد على دعم المجتمع لتغطية تكاليف الاستضافة والتطوير والتحسينات المستمرة. كل مساهمة تساعدنا على إبقاء هذه الأداة قوية ومتاحة للجميع الذين يسعون للحماية الرقمية.",
        contributeCryptoTitle: "المساهمة عبر العملات المشفرة (TRC20)",
        cryptoInfo: "أرسل USDT (TRC20) أو Tron (TRX) إلى العنوان أدناه.",
        copyAddressBtn: "نسخ",
        scanQrText: "امسح رمز QR هذا لإرسال الأموال.",
        cryptoWarning: "مهم: يرجى التحقق من العنوان قبل الإرسال. لا يمكن استرداد الأموال المرسلة إلى عنوان أو شبكة خاطئة.",
        otherSupportTitle: "طرق أخرى للدعم",
        otherSupportInfo: "المزيد من خيارات التبرع قادمة قريباً. في غضون ذلك، يمكنك دعمنا من خلال:",
        starGithubText: "وضع نجمة على",
        shareExtensionText: "مشاركة الإضافة مع الآخرين",
        provideFeedbackText: "تقديم التعليقات واقتراح الميزات",
        visitGithubBtn: "زيارة GitHub الخاص بنا",
        supportDirectlyTitle: "الدعم المباشر",
        supportDirectlyInfo: "يمكنك دعم مشروعنا مباشرة للمساعدة في تغطية التكاليف ومواصلة التطوير.",
        donateNowBtn: "تبرع الآن",
        appreciationText: "مساهمتك محل تقدير كبير!",
        
        // About tab
        aboutTabBtn: "حول",
        aboutTitle: "حول رفيق الحدود",
        disableInitialPageBlurLabel: "تعطيل تأثير المسح الأولي للصفحة:",
        disableInitialPageBlurInfo: "قم بإيقاف التأثير البصري الموجز الذي يظهر عند تحميل الصفحة لأول مرة ومسحها.",
        extensionNameLabel: "اسم الإضافة:",
        versionLabel: "الإصدار:",
        descriptionLabel: "الوصف:",
        upcomingFeaturesTitle: "الميزات القادمة",
        enhancedAiFeature: "كشف الذكاء الاصطناعي المحسن لتصفية محتوى أكثر دقة",
        communityFeaturesFeature: "ميزات المجتمع وشركاء المساءلة",
        mobileAppFeature: "تطبيق جوال مصاحب للحماية عبر الأجهزة",
        creditsTitle: "الاعتمادات",
        creditsText: "الحدود - من المسلمين، للمسلمين. مدعوم من Downlabs.",
        teamText: "من المسلمين، للمسلمين"
    },
    
    // Urdu translations
    ur: {
        // Loader
        loaderText: "لوڈ ہو رہا ہے...",
        
        // Header
        headerTitle: "الحدود کمپینین",
        
        // Dashboard tab
        dashboardTabBtn: "ڈیش بورڈ",
        bannerText: "آپ کا تعاون صدقہ جاریہ ہے - مسلمانوں کو ڈیجیٹل طور پر محفوظ رکھنے میں مدد کرتا ہے۔ اللہ آپ کو دنیا اور آخرت میں اجر دے، انشا اللہ۔",
        bannerSupportNowButton: "اب سپورٹ کریں",
        insightReminderTitle: "بصیرت اور یاد دہانی",
        reminderLoadingText: "یاد دہانی لوڈ ہو رہی ہے...",
        refreshReminderBtn: "یاد دہانی ریفریش کریں",
        protectionStatusTitle: "حفاظت کی حالت",
        protectionStatusEnabled: "فعال",
        protectionStatusDisabled: "غیر فعال",
        protectionToggleInfo: "الحدود کمپینین کی حفاظت کو آن یا آف کریں۔",
        protectionToggleWarning: "حفاظت کو آف کرنے کے لیے عہد کوئز پاس کرنا ضروری ہے۔",
        progressTitle: "آپ کی پیشرفت",
        currentStreakLabel: "موجودہ سلسلہ",
        todaysBlocksLabel: "آج کے بلاکس",
        streakMessage: "شعلہ کو زندہ رکھیں! ہر دن اہم ہے۔",
        analyticsInfoText: "اپنے سلسلے کی حفاظت اور بڑھانے کے لیے صفر بلاکس کا ہدف رکھیں!",
        challengeStreakTitle: "آج کا چیلنج اور نظم و ضبط کا سلسلہ",
        currentChallengeTitle: "موجودہ چیلنج",
        statusLabel: "حالت:",
        disciplineStreakTitle: "نظم و ضبط کا سلسلہ",
        daysLabel: "دن",
        overallProgressTitle: "مجموعی پیشرفت",
        completedChallengesLabel: "مکمل کیے گئے چیلنجز:",
        challengePointsLabel: "کل چیلنج پوائنٹس:",
        badgesEarnedTitle: "حاصل کیے گئے بیجز",
        streak3BadgeText: "3 دن کا سلسلہ",
        streak7BadgeText: "7 دن کا سلسلہ",
        challenges5BadgeText: "5 چیلنجز مکمل",
        
        // Prayer Times tab
        prayerTabBtn: "نماز کے اوقات",
        prayerTimesTitle: "نماز کے اوقات",
        fetchingPrayerTimesText: "نماز کے اوقات حاصل کیے جا رہے ہیں...",
        
        // Settings tab
        settingsTabBtn: "ترتیبات",
        generalSettingsTitle: "عمومی ترتیبات",
        enableBlurLabel: "شناخت پر دھندلاپن فعال کریں:",
        blurSettingInfo: "جب ممکنہ طور پر نامناسب مواد کی شناخت ہو تو دھندلاپن کا اثر لاگو کریں (ان صفحات پر جن پر آپ رہتے ہیں)۔",
        strictModeLabel: "سخت بلاکنگ موڈ:",
        strictModeInfo: "سخت موڈ میں، ممکنہ طور پر نامناسب یا حرام مواد کو <strong>فوری طور پر ٹیب کو ری ڈائریکٹ کرکے بلاک کر دیا جائے گا</strong>، آگے بڑھنے کا کوئی آپشن نہیں ہوگا۔",
        incognitoModeLabel: "خفیہ موڈ:",
        incognitoModeInfo: "خفیہ/پرائیویٹ موڈ میں اپنی حفاظت کے لیے، آپ کو اپنے براؤزر کی ایکسٹینشن سیٹنگز پیج میں <strong>دستی طور پر ایکسٹینشن کو فعال کرنا ہوگا</strong>۔",
        openIncognitoSettingsPopup: "ایکسٹینشن سیٹنگز کھولیں",
        saveSettingsPopup: "ترتیبات محفوظ کریں",
        
        // Service Status tab
        statusTabBtn: "سروس کی حالت",
        serviceStatusTitle: "سروس کی حالت",
        serviceStatusChecking: "سروس کی حالت چیک کی جا رہی ہے...",
        serviceStatusOnline: "تمام سروسز آن لائن اور آپریشنل ہیں۔",
        serviceStatusOffline: "کچھ سروسز میں مسائل کا سامنا ہو سکتا ہے۔",
        serviceStatusInfo: "کور سروس اینڈ پوائنٹ سے کنیکٹیویٹی کی نگرانی کرتا ہے۔",
        
        // Analytics tab
        analyticsTabBtn: "تجزیات",
        analyticsDashboardTitle: "تجزیاتی ڈیش بورڈ",
        blockingStatsTitle: "ویب سائٹ بلاکنگ کے اعداد و شمار",
        totalBlocksLabel: "کل بلاکس (30 دن)",
        strictModeLabel: "سخت موڈ بلاکس",
        normalModeLabel: "عام موڈ بلاکس",
        todayBlocksLabel: "آج کے بلاکس",
        weeklyBreakdownTitle: "ہفتہ وار تفصیل",
        thisWeekLabel: "اس ہفتے",
        lastWeekLabel: "پچھلا ہفتہ",
        averageWeekLabel: "ہفتہ وار اوسط",
        protectionEffectivenessTitle: "حفاظت کی مؤثریت",
        protectionRateLabel: "حفاظت کی شرح",
        activeHoursLabel: "آج کے فعال گھنٹے",
        streakDaysLabel: "حفاظت کا سلسلہ",
        challengeProgressTitle: "چیلنج کی پیشرفت",
        completedChallengesAnalyticsLabel: "مکمل چیلنجز",
        activeChallengesAnalyticsLabel: "فعال چیلنجز",
        challengeStreakAnalyticsLabel: "چیلنج کا سلسلہ",
        analyticsPrivacyInfo: "تمام تجزیات مقامی طور پر محفوظ ہیں اور بیرونی خدمات کے ساتھ شیئر نہیں کیے جاتے۔",
        
        // Challenges tab
        challengesTabBtn: "چیلنجز",
        challengesTitle: "اسلامی چیلنجز",
        currentChallengeHeader: "موجودہ چیلنج",
        availableChallengesHeader: "دستیاب چیلنجز",
        challengeStatsHeader: "آپ کی پیشرفت",
        totalCompletedLabel: "کل مکمل",
        currentStreakLabel: "موجودہ سلسلہ",
        challengePointsLabel: "چیلنج پوائنٹس",
        markCompleteText: "آج کو مکمل کے طور پر نشان زد کریں",
        badgesHeader: "کامیابی کے بیجز",
        badgesInfo: "چیلنجز مکمل کرکے، سلسلہ برقرار رکھ کر، اور محفوظ رہ کر بیجز حاصل کریں۔ ہر بیج آپ کے روحانی سفر میں ایک سنگ میل کی نمائندگی کرتا ہے۔",
        
        // Report Issue tab
        reportIssueTabBtn: "مسئلہ رپورٹ کریں",
        reportIssueTitle: "مسئلہ رپورٹ کریں",
        reportIssueInfo: "کیا آپ کو کوئی مسئلہ درپیش ہے یا تجویز ہے؟ ہمیں بتائیں۔",
        issueNameLabel: "نام (اختیاری):",
        issueEmailLabel: "آپ کا ای میل:",
        issueWebsiteLabel: "ویب سائٹ URL (مسئلے سے متعلق):",
        issueDescriptionLabel: "مسئلے کی تفصیل:",
        submitIssueButton: "رپورٹ جمع کرائیں",
        
        // Support tab
        supportTabBtn: "سپورٹ",
        supportTabBannerText: "آپ کا تعاون صدقہ جاریہ ہے - مسلمانوں کو آن لائن محفوظ رکھنے میں مدد کرتا ہے۔ اللہ آپ کے تعاون کو آخرت میں اجر دے۔",
        supportTitle: "الحدود کی سپورٹ کریں - صدقہ جاریہ",
        supportText: "آپ کا تعاون ہزاروں مسلمانوں کے لیے مفت اسلامی حفاظت برقرار رکھنے میں مدد کرتا ہے۔ یہ صدقہ جاریہ ہے - مسلسل خیرات جو مرنے کے بعد بھی اجر دلاتا ہے۔ ہماری مدد کرکے، آپ امت کو ڈیجیٹل طور پر محفوظ رکھنے میں مدد کرتے ہیں اور مسلسل برکات حاصل کرتے ہیں، انشا اللہ۔",
        contributeCryptoTitle: "کرپٹو کے ذریعے تعاون",
        cryptoInfo: "اس صدقہ جاریہ پروجیکٹ کی مدد کے لیے USDT (TRC20) بھیجیں۔",
        copyAddressBtn: "کاپی کریں",
        scanQrText: "فنڈز بھیجنے کے لیے اس QR کوڈ کو اسکین کریں۔",
        cryptoWarning: "اہم: بھیجنے سے پہلے پتے کی دوبارہ جانچ کریں۔ غلط پتے یا نیٹ ورک پر بھیجے گئے فنڈز واپس نہیں کیے جا سکتے۔",
        otherSupportTitle: "سپورٹ کے دیگر طریقے",
        otherSupportInfo: "مزید عطیہ کے آپشنز جلد آ رہے ہیں۔ اس دوران، آپ ہمیں ان طریقوں سے سپورٹ کر سکتے ہیں:",
        starGithubText: "ہمارے GitHub ریپوزٹری کو اسٹار دیں",
        shareExtensionText: "ایکسٹینشن کو دوسروں کے ساتھ شیئر کریں",
        provideFeedbackText: "فیڈبیک دیں اور فیچرز تجویز کریں",
        visitGithubBtn: "ہمارا GitHub دیکھیں",
        supportDirectlyTitle: "اس نیک کام کی مدد کریں",
        supportDirectlyInfo: "امت کے لیے مفت اسلامی حفاظت برقرار رکھنے میں ہماری مدد کریں۔ آپ کا تعاون صدقہ جاریہ ہے جو آخرت میں آپ کو فائدہ پہنچاتا ہے۔",
        donateNowBtn: "اب سپورٹ کریں - صدقہ جاریہ",
        appreciationText: "اللہ آپ کے فیاضانہ تعاون کو دنیا اور آخرت میں اجر دے، آمین۔",
        
        // About tab
        aboutTabBtn: "تعارف",
        aboutTitle: "الحدود کمپینین کے بارے میں",
        disableInitialPageBlurLabel: "ابتدائی صفحہ اسکین اثر کو غیر فعال کریں:",
        disableInitialPageBlurInfo: "جب صفحہ پہلی بار لوڈ ہوتا ہے اور اسکین کیا جاتا ہے تو دکھائے جانے والے مختصر بصری اثر کو بند کریں۔",
        extensionNameLabel: "ایکسٹینشن کا نام:",
        versionLabel: "ورژن:",
        descriptionLabel: "تفصیل:",
        upcomingFeaturesTitle: "آنے والے فیچرز",
        enhancedAiFeature: "زیادہ درست مواد فلٹرنگ کے لیے بہتر AI ڈیٹیکشن",
        communityFeaturesFeature: "کمیونٹی فیچرز اور احتساب پارٹنرز",
        mobileAppFeature: "کراس ڈیوائس پروٹیکشن کے لیے موبائل ایپ کمپینین",
        creditsTitle: "کریڈٹس",
        creditsText: "الحدود - مسلمانوں کی طرف سے، مسلمانوں کے لیے۔ Downlabs کی طرف سے سپورٹ یافتہ۔",
        teamText: "مسلمانوں کی طرف سے، مسلمانوں کے لیے"
    }
};

// Function to apply translations to the UI
function applyTranslations(language) {
    if (!translations[language]) {
        console.error(`Translations for language '${language}' not found.`);
        language = 'en'; // Fallback to English
    }
    
    const trans = translations[language];
    
    // Set document language and direction
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'en' ? 'ltr' : 'rtl';
    
    // Apply font family based on language
    if (language === 'ar') {
        document.body.style.fontFamily = "'Cairo', 'Roboto', sans-serif";
    } else if (language === 'ur') {
        document.body.style.fontFamily = "'Noto Nastaliq Urdu', 'Roboto', sans-serif";
    } else {
        document.body.style.fontFamily = "'Roboto', sans-serif";
    }
    
    // Apply translations to all elements with IDs
    for (const [id, text] of Object.entries(trans)) {
        const element = document.getElementById(id);
        if (element) {
            // Handle different element types
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                if (element.type === 'button' || element.type === 'submit') {
                    element.value = text;
                } else {
                    element.placeholder = text;
                }
            } else if (element.tagName === 'BUTTON') {
                element.textContent = text;
            } else {
                // For regular elements, check if they contain HTML
                if (text.includes('<')) {
                    element.innerHTML = text;
                } else {
                    element.textContent = text;
                }
            }
        }
    }
    
    // Update dynamic content that might need special handling
    updateDynamicContent(language);
}

// Function to update dynamic content that might need special handling
function updateDynamicContent(language) {
    // Update protection status text if it exists
    const protectionStatusText = document.getElementById('protectionStatusText');
    if (protectionStatusText) {
        const isEnabled = protectionStatusText.textContent === 'Enabled' || 
                          protectionStatusText.textContent === 'مفعّلة' || 
                          protectionStatusText.textContent === 'فعال';
        
        if (isEnabled) {
            protectionStatusText.textContent = translations[language].protectionStatusEnabled;
        } else {
            protectionStatusText.textContent = translations[language].protectionStatusDisabled;
        }
    }
    
    // Update service status text if it exists
    const serviceStatus = document.getElementById('serviceStatus');
    if (serviceStatus) {
        const isChecking = serviceStatus.textContent.includes('Checking') || 
                           serviceStatus.textContent.includes('جاري التحقق') || 
                           serviceStatus.textContent.includes('چیک کی جا رہی');
        
        if (isChecking) {
            serviceStatus.textContent = translations[language].serviceStatusChecking;
        }
    }
}

// Export the functions and translations
window.AlHududLocalization = {
    translations,
    applyTranslations,
    updateDynamicContent
};

