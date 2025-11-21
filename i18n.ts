import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      appTitle: "VividMedia Studio",
      appSubtitle: "Next-Gen AI Media Analysis",
      myAccount: "My Account",
      
      // Auth
      login: "Login",
      register: "Register",
      logout: "Logout",
      fullName: "Full Name",
      email: "Email",
      password: "Password",
      enterYourName: "Enter your name",
      enterYourEmail: "Enter your email",
      enterYourPassword: "Enter your password",
      loggingIn: "Logging in...",
      registering: "Registering...",
      needAccount: "Need an account? Register",
      haveAccount: "Have an account? Login",
      profile: "Profile",
      settings: "Settings",
      upgradePlan: "Upgrade Plan",
      storage: "Storage",
      loading: "Loading...",

      // Upload Section
      smartUpload: "Smart Media Upload",
      uploadSubtitle: "Upload your media and let AI analyze it for you",
      dragDrop: "Drag and drop media here",
      supportedFormats: "Supports GIF, MP4, AVI, MOV, WebM",
      chooseFiles: "Choose Files",
      availableSpace: "Available Space",
      securityNote: "Your files are safe and encrypted",
      errorType: "File type not supported. Please upload GIF or Video.",
      errorSize: "File too large. Max 50MB.",
      
      // Preview Section
      mediaPreview: "Media Preview",
      clearAll: "Clear All",
      analyzeWithAI: "Analyze with AI",
      basicAnalysis: "Basic Analysis",
      scientificAnalysis: "Scientific Analysis",
      startScientificAnalysis: "Start Scientific Analysis",
      analyzing: "Analyzing...",
      uploadedFiles: "Uploaded Files",
      noFiles: "No files uploaded",
      startUpload: "Start uploading now",
      statusReady: "Ready",
      statusError: "Error",
      statusUploading: "Uploading...",
      statusProcessing: "Processing...",
      statusFinishing: "Finishing...",
      statusCompleted: "Completed",
      noMedia: "No media to display",
      download: "Download",
      share: "Share",
      shareSuccess: "Link copied!",
      uploadSuccess: "Successfully uploaded!",
      analysisFailed: "Analysis failed. Please try again.",
      
      // Features
      smartAnalysis: "Smart Analysis",
      smartAnalysisDesc: "Deep content understanding using latest Gemini 2.5 Flash models.",
      instantResults: "Instant Results",
      instantResultsDesc: "Get accurate analysis results in seconds.",
      fullSecurity: "Full Security",
      fullSecurityDesc: "Enterprise-grade encryption for your media.",
      copyright: "© 2024 VividMedia Studio. All rights reserved.",
      
      // Results Section
      analysisResults: "Smart Analysis Results",
      tags: "Tags",
      mood: "Mood",
      confidence: "Confidence",
      description: "Description",
      waitingResults: "Waiting for analysis...",
      waitingDesc: "Select media and click 'Analyze with AI' to start",
      
      // Scientific Report
      scientificReportTitle: "Advanced Scientific Report",
      scientificReportSubtitle: "In-depth quantitative and qualitative media analysis",
      quantitativeAnalysisTitle: "Quantitative & Statistical Analysis",
      qualitativeAnalysisTitle: "Educational & Professional Assessment",
      qualityIndicators: "Quality Indicators",
      educationalLevelTitle: "Target Educational Level",
      recommendationsTitle: "Usage Recommendations",
      exportPDF: "Export PDF",
      exportExcel: "Export Excel",
      copyReport: "Copy Report",

      // Scientific Analysis Data Keys
      overview: "Overview",
      quantitative: "Quantitative",
      qualitative: "Qualitative",
      recommendations: "Recommendations",
      statistics: "Statistics",
      
      objectCounts: "Object Counts",
      colorDistribution: "Color Distribution",
      motionAnalysis: "Motion Analysis",
      activityLevel: "Activity Level",
      motionIntensity: "Motion Intensity",
      dominantMotion: "Dominant Motion",
      
      complexity: "Complexity",
      visualComplexity: "Visual Complexity",
      informationDensity: "Info Density",
      cognitiveLoad: "Cognitive Load",
      
      educationalValue: "Educational Value",
      educationalLevel: "Target Level",
      clarity: "Clarity",
      engagement: "Engagement",
      elementary: "Elementary",
      middle: "Middle School",
      high: "High School",
      university: "University",
      professional: "Professional",
      
      uniquenessScore: "Uniqueness Score",
      technicalQuality: "Technical Quality",
      frequentElements: "Frequent Elements",
      
      forStudents: "For Students",
      forTeachers: "For Teachers",
      forProfessionals: "For Professionals",
      
      // Objects
      people: "People",
      vehicles: "Vehicles",
      buildings: "Buildings",
      animals: "Animals",
      
      // Colors
      blue: "Blue",
      green: "Green",
      red: "Red",
      yellow: "Yellow",
      gray: "Gray",
      other: "Other"
    }
  },
  ar: {
    translation: {
      appTitle: "ستوديو فيفيد ميديا",
      appSubtitle: "تحليل الوسائط بالذكاء الاصطناعي",
      myAccount: "حسابي",
      
      // Auth
      login: "تسجيل الدخول",
      register: "إنشاء حساب",
      logout: "تسجيل الخروج",
      fullName: "الاسم الكامل",
      email: "البريد الإلكتروني",
      password: "كلمة المرور",
      enterYourName: "أدخل اسمك",
      enterYourEmail: "أدخل بريدك الإلكتروني",
      enterYourPassword: "أدخل كلمة المرور",
      loggingIn: "جاري تسجيل الدخول...",
      registering: "جاري إنشاء الحساب...",
      needAccount: "تحتاج حساب؟ سجل الآن",
      haveAccount: "لديك حساب؟ سجل الدخول",
      profile: "الملف الشخصي",
      settings: "الإعدادات",
      upgradePlan: "ترقية الخطة",
      storage: "التخزين",
      loading: "جاري التحميل...",

      // Upload Section
      smartUpload: "رفع الوسائط الذكي",
      uploadSubtitle: "ارفع وسائطك ودع الذكاء الاصطناعي يحللها لك",
      dragDrop: "اسحب وأفلت الملفات هنا",
      supportedFormats: "يدعم GIF, MP4, AVI, MOV, WebM",
      chooseFiles: "اختر الملفات",
      availableSpace: "المساحة المتوفرة",
      securityNote: "ملفاتك آمنة ومشفرة",
      errorType: "نوع الملف غير مدعوم. يرجى رفع GIF أو فيديو.",
      errorSize: "الملف كبير جداً. الحد الأقصى 50 ميجابايت.",

      // Preview Section
      mediaPreview: "معاينة الوسائط",
      clearAll: "مسح الكل",
      analyzeWithAI: "تحليل بالذكاء الاصطناعي",
      basicAnalysis: "تحليل أساسي",
      scientificAnalysis: "تحليل علمي متقدم",
      startScientificAnalysis: "بدء التحليل العلمي",
      analyzing: "جاري التحليل...",
      uploadedFiles: "الملفات المرفوعة",
      noFiles: "لا توجد ملفات",
      startUpload: "ابدأ الرفع الآن",
      statusReady: "جاهز",
      statusError: "خطأ",
      statusUploading: "جاري الرفع...",
      statusProcessing: "معالجة...",
      statusFinishing: "إنهاء...",
      statusCompleted: "مكتمل",
      noMedia: "لا يوجد وسائط للعرض",
      download: "تحميل",
      share: "مشاركة",
      shareSuccess: "تم نسخ الرابط!",
      uploadSuccess: "تم الرفع بنجاح!",
      analysisFailed: "فشل التحليل. يرجى المحاولة مرة أخرى.",

      // Features
      smartAnalysis: "تحليل ذكي",
      smartAnalysisDesc: "فهم عميق للمحتوى باستخدام أحدث نماذج Gemini 2.5.",
      instantResults: "نتائج فورية",
      instantResultsDesc: "احصل على نتائج دقيقة في ثوانٍ.",
      fullSecurity: "أمان كامل",
      fullSecurityDesc: "تشفير على مستوى المؤسسات لملفاتك.",
      copyright: "© 2024 ستوديو فيفيد ميديا. جميع الحقوق محفوظة.",

      // Results Section
      analysisResults: "نتائج التحليل",
      tags: "الوسوم",
      mood: "المزاج العام",
      confidence: "مستوى الثقة",
      description: "الوصف",
      waitingResults: "بانتظار التحليل...",
      waitingDesc: "اختر ملفاً واضغط على 'تحليل بالذكاء الاصطناعي' للبدء",

      // Scientific Report
      scientificReportTitle: "التقرير العلمي المتقدم",
      scientificReportSubtitle: "تحليل كمي ونوعي متعمق للوسائط",
      quantitativeAnalysisTitle: "التحليل الكمي والإحصائي",
      qualitativeAnalysisTitle: "التقييم التعليمي والمهني",
      qualityIndicators: "مؤشرات الجودة",
      educationalLevelTitle: "المستوى التعليمي المناسب",
      recommendationsTitle: "توصيات الاستخدام",
      exportPDF: "تصدير كـ PDF",
      exportExcel: "تصدير كـ Excel",
      copyReport: "نسخ التقرير",

      // Scientific Analysis Data Keys
      overview: "نظرة عامة",
      quantitative: "تحليل كمي",
      qualitative: "تحليل نوعي",
      recommendations: "التوصيات",
      statistics: "إحصائيات",
      
      objectCounts: "عداد العناصر",
      colorDistribution: "توزيع الألوان",
      motionAnalysis: "تحليل الحركة",
      activityLevel: "مستوى النشاط",
      motionIntensity: "شدة الحركة",
      dominantMotion: "الحركة السائدة",
      
      complexity: "التعقيد",
      visualComplexity: "التعقيد البصري",
      informationDensity: "كثافة المعلومات",
      cognitiveLoad: "الحمل المعرفي",
      
      educationalValue: "القيمة التعليمية",
      educationalLevel: "المستوى المستهدف",
      clarity: "الوضوح",
      engagement: "التفاعل",
      elementary: "المرحلة الابتدائية",
      middle: "المرحلة المتوسطة",
      high: "المرحلة الثانوية",
      university: "المرحلة الجامعية",
      professional: "المستوى المهني",
      
      uniquenessScore: "درجة التفرد",
      technicalQuality: "الجودة التقنية",
      frequentElements: "العناصر المتكررة",
      
      forStudents: "للطلاب",
      forTeachers: "للمعلمين",
      forProfessionals: "للمحترفين",
      
      // Objects
      people: "أشخاص",
      vehicles: "مركبات",
      buildings: "مباني",
      animals: "حيوانات",
      
      // Colors
      blue: "أزرق",
      green: "أخضر",
      red: "أحمر",
      yellow: "أصفر",
      gray: "رمادي",
      other: "آخر"
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "en", // Default language
    fallbackLng: "en",
    interpolation: {
      escapeValue: false 
    }
  });

export default i18n;