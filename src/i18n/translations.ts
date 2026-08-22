export type LanguageCode = 'en' | 'hi' | 'mr';

export interface LanguageOption {
  code: LanguageCode;
  label: string;
  nativeLabel: string;
  flag: string;
  subtitle: string;
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  {
    code: 'en',
    label: 'English',
    nativeLabel: 'English',
    flag: '🇬🇧',
    subtitle: 'Standard English interface'
  },
  {
    code: 'hi',
    label: 'Hindi',
    nativeLabel: 'हिंदी',
    flag: '🇮🇳',
    subtitle: 'हिंदी भाषा में संपूर्ण इंटरफ़ेस'
  },
  {
    code: 'mr',
    label: 'Marathi',
    nativeLabel: 'मराठी',
    flag: '🇮🇳',
    subtitle: 'मराठी भाषेमध्ये संपूर्ण इंटरफेस'
  }
];

export const TRANSLATIONS: Record<string, Record<LanguageCode, string>> = {
  // --- Global & Common ---
  'app.title': {
    en: 'EduLearn Adaptive Engine',
    hi: 'एड्यूलर्न अनुकूली इंजन',
    mr: 'एड्यूलर्न अडॅप्टिव्ह इंजिन'
  },
  'app.tagline': {
    en: 'AI-Powered Personal Education & Skill Roadmap Platform',
    hi: 'एआई-संचालित व्यक्तिगत शिक्षा और कौशल रोडमैप प्लेटफॉर्म',
    mr: 'एआय-आधारित वैयक्तिक शिक्षण आणि कौशल्य रोडमॅप प्लॅटफॉर्म'
  },
  'common.welcome': {
    en: 'Good Day',
    hi: 'शुभ दिन',
    mr: 'शुभ दिवस'
  },
  'common.activeTrack': {
    en: 'Active Track',
    hi: 'सक्रिय ट्रैक',
    mr: 'सक्रिय ट्रॅक'
  },
  'common.searchPlaceholder': {
    en: 'Search courses, skills, videos, topics...',
    hi: 'पाठ्यक्रम, कौशल, वीडियो, विषय खोजें...',
    mr: 'कोर्स, कौशल्ये, व्हिडिओ, विषय शोधा...'
  },
  'common.darkMode': {
    en: 'Dark Mode',
    hi: 'डार्क मोड',
    mr: 'डार्क मोड'
  },
  'common.lightMode': {
    en: 'Light Mode',
    hi: 'लाइट मोड',
    mr: 'लाइट मोड'
  },
  'common.profile': {
    en: 'Profile',
    hi: 'प्रोफाइल',
    mr: 'प्रोफाइल'
  },
  'common.signUp': {
    en: 'Sign Up',
    hi: 'साइन अप',
    mr: 'साइन अप'
  },
  'common.recovery': {
    en: 'Recovery',
    hi: 'रिकवरी',
    mr: 'रिकव्हरी'
  },
  'common.askEguru': {
    en: 'Ask eGuru',
    hi: 'eGuru से पूछें',
    mr: 'eGuru ला विचारा'
  },
  'common.selectLanguage': {
    en: 'Select Language',
    hi: 'भाषा चुनें',
    mr: 'भाषा निवडा'
  },
  'common.language': {
    en: 'Language',
    hi: 'भाषा',
    mr: 'भाषा'
  },
  'common.track': {
    en: 'Track',
    hi: 'ट्रैक',
    mr: 'ट्रॅक'
  },
  'common.weeks': {
    en: 'weeks',
    hi: 'सप्ताह',
    mr: 'आठवडे'
  },
  'common.hrsWeek': {
    en: 'hrs/week',
    hi: 'घंटे/सप्ताह',
    mr: 'तास/आठवडा'
  },
  'common.save': {
    en: 'Save',
    hi: 'सहेजें',
    mr: 'जतन करा'
  },
  'common.cancel': {
    en: 'Cancel',
    hi: 'रद्द करें',
    mr: 'रद्द करा'
  },
  'common.close': {
    en: 'Close',
    hi: 'बंद करें',
    mr: 'बंद करा'
  },
  'common.back': {
    en: 'Back',
    hi: 'पीछे',
    mr: 'मागे'
  },

  // --- Navigation Tabs ---
  'nav.home': {
    en: 'Home',
    hi: 'होम',
    mr: 'मुख्यपृष्ठ'
  },
  'nav.compiler': {
    en: 'Goal Compiler',
    hi: 'लक्ष्य संकलक',
    mr: 'ध्येय संकलक'
  },
  'nav.diagnostic': {
    en: 'Skill Diagnostic',
    hi: 'कौशल्य निदान',
    mr: 'कौशल्य निदान'
  },
  'nav.roadmap': {
    en: 'Adaptive Roadmap',
    hi: 'अनुकूलन योग्य रोडमैप',
    mr: 'अडॅप्टिव्ह रोडमॅप'
  },
  'nav.simulator': {
    en: 'Path Simulator',
    hi: 'पथ सिम्युलेटर',
    mr: 'पाथ सिम्युलेटर'
  },
  'nav.passport': {
    en: 'Knowledge Passport',
    hi: 'ज्ञान पासपोर्ट',
    mr: 'ज्ञान पासपोर्ट'
  },
  'nav.sundayArena': {
    en: 'Sunday Arena',
    hi: 'रविवार एरिना',
    mr: 'रविवार एरिना'
  },

  // --- Sunday Quiz Challenge & Leaderboard ---
  'sundayArena.title': {
    en: 'Sunday Weekly Quiz Challenge & Sprint Arena',
    hi: 'रविवार साप्ताहिक प्रश्नोत्तरी चुनौती और स्प्रिंट एरिना',
    mr: 'रविवार साप्ताहिक क्विझ आव्हान आणि स्प्रिंट एरिना'
  },
  'sundayArena.subtitle': {
    en: 'Weekly National Competition held every Sunday at 10:00 AM. Register your seat, solve real-time track questions under a 10-minute timer, and climb the live Sunday Leaderboard!',
    hi: 'हर रविवार सुबह 10:00 बजे आयोजित होने वाली साप्ताहिक राष्ट्रीय प्रतियोगिता। अपनी सीट आरक्षित करें, 10 मिनट के टाइमर में प्रश्नों को हल करें और रविवार लीडरबोर्ड पर शीर्ष रैंक हासिल करें!',
    mr: 'दर रविवारी सकाळी १०:०० वाजता आयोजित केली जाणारी साप्ताहिक राष्ट्रीय स्पर्धा. तुमची जागा आरक्षित करा, १० मिनिटांच्या टायमरमध्ये प्रश्नांची उत्तरे द्या आणि लाइव्ह लीडरबोर्डवर अव्वल रँक मिळवा!'
  },
  'sundayArena.countdownTitle': {
    en: 'Next Sunday Sprint Challenge Live In:',
    hi: 'अगली रविवार स्प्रिंट चुनौती लाइव होगी:',
    mr: 'पुढील रविवार स्प्रिंट आव्हान लाईव्ह होईल:'
  },
  'sundayArena.registerBtn': {
    en: 'Register for Sunday Challenge',
    hi: 'रविवार चुनौती के लिए पंजीकरण करें',
    mr: 'रविवार आव्हानासाठी नोंदणी करा'
  },
  'sundayArena.registeredBadge': {
    en: 'Reserved Seat Registered for Upcoming Sunday',
    hi: 'आगामी रविवार के लिए आरक्षित सीट पंजीकृत',
    mr: 'येत्या रविवारीसाठी आरक्षित जागा नोंदणीकृत'
  },
  'sundayArena.startQuiz': {
    en: 'Start Live Sunday Timed Challenge',
    hi: 'लाइव रविवार समयाबद्ध चुनौती शुरू करें',
    mr: 'लाईव्ह रविवार वेळबद्ध आव्हान सुरू करा'
  },
  'sundayArena.leaderboardTitle': {
    en: 'Sunday National Leaderboard Rankings',
    hi: 'रविवार राष्ट्रीय लीडरबोर्ड रैंकिंग',
    mr: 'रविवार राष्ट्रीय लीडरबोर्ड रँकिंग'
  },

  // --- Language Modal ---
  'langModal.title': {
    en: 'Select Your Comfortable Language',
    hi: 'अपनी आरामदायक भाषा चुनें',
    mr: 'आपली सोयीची भाषा निवडा'
  },
  'langModal.subtitle': {
    en: 'Choose your preferred language for personalized navigation, lessons, and eGuru assistance across EduLearn.',
    hi: 'एड्यूलर्न पर व्यक्तिगत नेविगेशन, पाठ और eGuru सहायता के लिए अपनी पसंदीदा भाषा चुनें।',
    mr: 'एड्यूलर्न वर वैयक्तिकृत नेव्हिगेशन, धडे आणि eGuru मदतीसाठी आपली पसंतीची भाषा निवडा.'
  },
  'langModal.confirm': {
    en: 'Continue in Selected Language',
    hi: 'चुनी गई भाषा में जारी रखें',
    mr: 'निवडलेल्या भाषेत पुढे जा'
  },
  'langModal.badge': {
    en: 'Multilingual Platform Support',
    hi: 'बहुभाषी प्लेटफॉर्म सहायता',
    mr: 'बहुभाषिक प्लॅटफॉर्म सपोर्ट'
  },

  // --- Landing Hero ---
  'hero.badge': {
    en: 'Next-Gen Adaptive Learning Engine v2.0',
    hi: 'नेक्स्ट-जेन अडैप्टिव लर्निंग इंजन v2.0',
    mr: 'नेक्स्ट-जेन अडॅप्टिव्ह लर्निंग इंजिन v2.0'
  },
  'hero.titlePrefix': {
    en: 'Master Skills',
    hi: 'कौशल सीखें',
    mr: 'कौशल्ये आत्मसात करा'
  },
  'hero.titleHighlight': {
    en: '10x Faster',
    hi: '10 गुना तेज़ी से',
    mr: '१० पट वेगाने'
  },
  'hero.titleSuffix': {
    en: 'With AI-Driven Personal Roadmaps',
    hi: 'एआई-संचालित व्यक्तिगत रोडमैप के साथ',
    mr: 'एआय-आधारित वैयक्तिक रोडमॅपसह'
  },
  'hero.subtitle': {
    en: 'Experience custom-tailored learning graphs, diagnostic skill assessments, real-time schedule replanning, and instant eGuru AI guidance.',
    hi: 'कस्टम-निर्मित लर्निंग ग्राफ, डायग्नोस्टिक कौशल मूल्यांकन, रीयल-टाइम रीप्लानिंग और त्वरित eGuru एआई मार्गदर्शन का अनुभव करें।',
    mr: 'सानुकूलित लर्निंग आलेख, निदान कौशल्य मूल्यमापन, रीअल-टाइम वेळापत्रक रीप्लॅनिंग आणि त्वरित eGuru AI मार्गदर्शनाचा अनुभव घ्या.'
  },
  'hero.startBtn': {
    en: 'Compile Your Learning Goal',
    hi: 'अपना शिक्षण लक्ष्य संकलित करें',
    mr: 'आपले शिक्षण ध्येय संकलित करा'
  },
  'hero.viewRoadmapBtn': {
    en: 'Explore Adaptive Roadmap',
    hi: 'अनुकूली रोडमैप देखें',
    mr: 'अडॅप्टिव्ह रोडमॅप पहा'
  },
  'hero.statLearners': {
    en: 'Active Learners',
    hi: 'सक्रिय शिक्षार्थी',
    mr: 'सक्रिय विद्यार्थी'
  },
  'hero.statRoadmaps': {
    en: 'Generated Roadmaps',
    hi: 'जनरेट किए गए रोडमैप',
    mr: 'तयार केलेले रोडमॅप'
  },
  'hero.statCompletion': {
    en: 'Average Completion Rate',
    hi: 'औसत पूर्णता दर',
    mr: 'सरासरी पूर्णता दर'
  },
  'hero.featuredDomains': {
    en: 'Featured Learning Showcase Tracks',
    hi: 'विशेष रुप से प्रदर्शित शिक्षण ट्रैक',
    mr: 'विशेष वैशिष्ट्यीकृत शिकण्याचे ट्रॅक'
  },
  'hero.selectTrack': {
    en: 'Select Track',
    hi: 'ट्रैक चुनें',
    mr: 'ट्रॅक निवडा'
  },
  'hero.videoLessons': {
    en: 'Curated Free Video Courses & Interactive Practice',
    hi: 'क्यूरेट किए गए मुफ़्त वीडियो पाठ्यक्रम और इंटरैक्टिव अभ्यास',
    mr: 'निवडलेले मोफत व्हिडिओ कोर्स आणि परस्परसंवादी सराव'
  },
  'hero.watchVideo': {
    en: 'Watch Course',
    hi: 'कोर्स देखें',
    mr: 'कोर्स पाहा'
  },

  // --- Goal Compiler View ---
  'compiler.title': {
    en: 'Learning Goal Compiler',
    hi: 'शिक्षण लक्ष्य संकलक',
    mr: 'शिक्षण ध्येय संकलक'
  },
  'compiler.subtitle': {
    en: 'Input your career goal, weekly time budget, and constraints to generate a personalized skill DAG and roadmap.',
    hi: 'व्यक्तिगत कौशल डीएजी और रोडमैप जनरेट करने के लिए अपना करियर लक्ष्य, साप्ताहिक समय और सीमाएं दर्ज करें।',
    mr: 'वैयक्तिकृत कौशल्य DAG आणि रोडमॅप तयार करण्यासाठी आपले करिअर ध्येय, साप्ताहिक वेळ आणि मर्यादा प्रविष्ट करा.'
  },
  'compiler.targetRole': {
    en: 'Target Role / Career Objective',
    hi: 'लक्षित भूमिका / करियर उद्देश्य',
    mr: 'लक्ष्य भूमिका / करिअरचे ध्येय'
  },
  'compiler.timeframe': {
    en: 'Target Timeframe (Weeks)',
    hi: 'लक्षित समय सीमा (सप्ताह)',
    mr: 'लक्ष्य कालावधी (आठवडे)'
  },
  'compiler.weeklyHours': {
    en: 'Weekly Time Commitment (Hours/Week)',
    hi: 'साप्ताहिक समय प्रतिबद्धता (घंटे/सप्ताह)',
    mr: 'साप्ताहिक वेळ (तास/आठवडा)'
  },
  'compiler.budget': {
    en: 'Budget Preference',
    hi: 'बजट प्राथमिकता',
    mr: 'बजेट पसंती'
  },
  'compiler.budgetAny': {
    en: 'Free & Premium Resources',
    hi: 'मुफ़्त और प्रीमियम संसाधन',
    mr: 'मोफत आणि प्रीमियम संसाधने'
  },
  'compiler.budgetFree': {
    en: '100% Free Resources Only',
    hi: 'केवल 100% मुफ़्त संसाधन',
    mr: 'फक्त १००% मोफत संसाधने'
  },
  'compiler.budgetPaid': {
    en: 'Premium Verified Courses Only',
    hi: 'केवल प्रीमियम सत्यापित पाठ्यक्रम',
    mr: 'फक्त प्रीमियम सत्यापित कोर्स'
  },
  'compiler.targetSkills': {
    en: 'Target Skill Contract',
    hi: 'लक्षित कौशल अनुबंध',
    mr: 'लक्ष्य कौशल्य करार'
  },
  'compiler.riskFlags': {
    en: 'AI Risk & Constraint Flags Detected',
    hi: 'एआई जोखिम और सीमा चेतावनियां',
    mr: 'एआय धोका आणि मर्यादा इशारे'
  },
  'compiler.compileBtn': {
    en: 'Compile Goal & Proceed to Skill Diagnostic',
    hi: 'लक्ष्य संकलित करें और कौशल निदान पर जाएं',
    mr: 'ध्येय संकलित करा आणि कौशल्य निदानावर जा'
  },
  'compiler.approvedNotice': {
    en: 'Goal Contract Verified & Active!',
    hi: 'लक्ष्य अनुबंध सत्यापित और सक्रिय!',
    mr: 'ध्येय करार सत्यापित आणि सक्रिय!'
  },

  // --- Skill Diagnostic View ---
  'diagnostic.title': {
    en: 'Skill Diagnostic Assessment',
    hi: 'कौशल्य निदान मूल्यांकन',
    mr: 'कौशल्य निदान मूल्यमापन'
  },
  'diagnostic.subtitle': {
    en: 'Test your prior knowledge to challenge out of basic topics and compress your learning timeline.',
    hi: 'बुनियादी विषयों से छूट पाने और अपने सीखने के समय को छोटा करने के लिए अपने पूर्व ज्ञान का परीक्षण करें।',
    mr: 'मूलभूत विषयांमधून सवलत मिळवण्यासाठी आणि आपला शिकण्याचा कालावधी कमी करण्यासाठी आपल्या पूर्वज्ञानाची चाचणी घ्या.'
  },
  'diagnostic.question': {
    en: 'Question',
    hi: 'प्रश्न',
    mr: 'प्रश्न'
  },
  'diagnostic.of': {
    en: 'of',
    hi: 'का',
    mr: 'पैकी'
  },
  'diagnostic.skipBtn': {
    en: 'Skip Diagnostic (Start Full Roadmap)',
    hi: 'निदान छोड़ें (पूरा रोडमैप शुरू करें)',
    mr: 'निदान वगळा (पूर्ण रोडमॅप सुरू करा)'
  },
  'diagnostic.submitBtn': {
    en: 'Submit Answer & Next',
    hi: 'उत्तर सबमिट करें और अगला',
    mr: 'उत्तर सबमिट करा आणि पुढील'
  },
  'diagnostic.completedTitle': {
    en: 'Diagnostic Completed!',
    hi: 'निदान पूरा हुआ!',
    mr: 'निदान पूर्ण झाले!'
  },
  'diagnostic.scoreText': {
    en: 'Diagnostic Score',
    hi: 'निदान स्कोर',
    mr: 'निदान गुण'
  },
  'diagnostic.challengedSkills': {
    en: 'Challenged Out Skills (Mastery Confirmed)',
    hi: 'छूट प्राप्त कौशल (मास्टरी की पुष्टि की गई)',
    mr: 'सवलत मिळालेली कौशल्ये (मास्टरी निश्चित)'
  },
  'diagnostic.proceedRoadmap': {
    en: 'Generate Personal Roadmap',
    hi: 'व्यक्तिगत रोडमैप जनरेट करें',
    mr: 'वैयक्तिक रोडमॅप तयार करा'
  },

  // --- Roadmap View ---
  'roadmap.title': {
    en: 'Adaptive Skill Roadmap',
    hi: 'अनुकूली कौशल रोडमैप',
    mr: 'अडॅप्टिव्ह कौशल्य रोडमॅप'
  },
  'roadmap.subtitle': {
    en: 'Your personalized sequence of learning modules, video resources, and practical projects.',
    hi: 'लर्निंग मॉड्यूल, वीडियो संसाधन और व्यावहारिक परियोजनाओं का आपका व्यक्तिगत अनुक्रम।',
    mr: 'लर्निंग मॉड्यूल्स, व्हिडिओ संसाधने आणि प्रात्यक्षिक प्रकल्पांचा आपला वैयक्तिक क्रम.'
  },
  'roadmap.versionBadge': {
    en: 'Version',
    hi: 'संस्करण',
    mr: 'आवृत्ती'
  },
  'roadmap.replanNotice': {
    en: 'Schedule modified due to adaptive replanning log',
    hi: 'अनुकूली पुनर्नियोजन लॉग के कारण अनुसूची संशोधित',
    mr: 'अडॅप्टिव्ह रीप्लॅनिंग लॉगमुळे वेळापत्रक सुधारित'
  },
  'roadmap.allSteps': {
    en: 'All Steps',
    hi: 'सभी चरण',
    mr: 'सर्व टप्पे'
  },
  'roadmap.inProgress': {
    en: 'In Progress',
    hi: 'प्रगति पर है',
    mr: 'प्रगतीपथावर आहे'
  },
  'roadmap.completed': {
    en: 'Completed',
    hi: 'पूर्ण हुआ',
    mr: 'पूर्ण झाले'
  },
  'roadmap.upcoming': {
    en: 'Upcoming',
    hi: 'आगामी',
    mr: 'आगामी'
  },
  'roadmap.skipped': {
    en: 'Skipped',
    hi: 'छोड़ा गया',
    mr: 'वगळलेले'
  },
  'roadmap.markCompleted': {
    en: 'Mark Completed',
    hi: 'पूर्ण के रूप में चिह्नित करें',
    mr: 'पूर्ण झाले म्हणून चिन्हांकित करा'
  },
  'roadmap.startStep': {
    en: 'Start Learning Step',
    hi: 'सीखने का चरण शुरू करें',
    mr: 'शिकण्याचा टप्पा सुरू करा'
  },
  'roadmap.viewDetails': {
    en: 'View Lesson Details',
    hi: 'पाठ विवरण देखें',
    mr: 'धड्याचे तपशील पाहा'
  },
  'roadmap.skipStep': {
    en: 'Skip Step',
    hi: 'चरण छोड़ें',
    mr: 'टप्पा वगळा'
  },

  // --- Step Detail Modal ---
  'stepDetail.title': {
    en: 'Step Learning Details',
    hi: 'चरण शिक्षण विवरण',
    mr: 'टप्प्याचे शिक्षण तपशील'
  },
  'stepDetail.whyThis': {
    en: 'Why Learn This Skill?',
    hi: 'यह कौशल क्यों सीखें?',
    mr: 'हे कौशल्य का शिकावे?'
  },
  'stepDetail.whatYouWillDo': {
    en: 'What You Will Accomplish',
    hi: 'आप क्या हासिल करेंगे',
    mr: 'आपण काय साध्य कराल'
  },
  'stepDetail.proofMastery': {
    en: 'Proof of Mastery Task',
    hi: 'मास्टरी का प्रमाण कार्य',
    mr: 'मास्टरीचे प्रात्यक्षिक कार्य'
  },
  'stepDetail.primaryResource': {
    en: 'Primary Learning Resource',
    hi: 'प्राथमिक शिक्षण संसाधन',
    mr: 'प्राथमिक शिक्षण संसाधन'
  },
  'stepDetail.altResources': {
    en: 'Alternative Resources',
    hi: 'वैकल्पिक संसाधन',
    mr: 'पर्यायी संसाधने'
  },
  'stepDetail.useResource': {
    en: 'Use This Resource',
    hi: 'इस संसाधन का उपयोग करें',
    mr: 'हे संसाधन वापरा'
  },
  'stepDetail.watchNow': {
    en: 'Watch & Practice Now',
    hi: 'अभी देखें और अभ्यास करें',
    mr: 'आत्ता पाहा आणि सराव करा'
  },

  // --- Path Simulator View ---
  'simulator.title': {
    en: 'What-If Path Simulator',
    hi: 'व्हाट-इफ पथ सिम्युलेटर',
    mr: 'व्हॉट-इफ पाथ सिम्युलेटर'
  },
  'simulator.subtitle': {
    en: 'Simulate changes in your weekly commitment or skipped topics to project your estimated completion date.',
    hi: 'अपनी अनुमानित पूर्णता तिथि का अनुमान लगाने के लिए अपनी साप्ताहिक प्रतिबद्धता या छूटे हुए विषयों में बदलाव का अनुकरण करें।',
    mr: 'आपल्या अंदाजित पूर्णतेच्या तारखेचा अंदाज घेण्यासाठी आपल्या साप्ताहिक वेळेत किंवा वगळलेल्या विषयांमध्ये बदलांचे सिम्युलेशन करा.'
  },
  'simulator.adjustHours': {
    en: 'Simulated Weekly Commitment (Hours)',
    hi: 'सिम्युलेटेड साप्ताहिक प्रतिबद्धता (घंटे)',
    mr: 'सिम्युलेटेड साप्ताहिक वेळ (तास)'
  },
  'simulator.projectedTimeline': {
    en: 'Projected Completion Timeline',
    hi: 'अनुमानित पूर्णता समयरेखा',
    mr: 'अंदाजित पूर्णता कालमर्यादा'
  },
  'simulator.weeksSaved': {
    en: 'Weeks Saved',
    hi: 'बचाए गए सप्ताह',
    mr: 'वाचवलेले आठवडे'
  },
  'simulator.estimatedCompletion': {
    en: 'Estimated Completion Date',
    hi: 'अनुमानित पूर्णता तिथि',
    mr: 'अंदाजित पूर्णतेची तारीख'
  },

  // --- Knowledge Passport View ---
  'passport.title': {
    en: 'Knowledge Passport & Verified Credentials',
    hi: 'ज्ञान पासपोर्ट और सत्यापित साख',
    mr: 'ज्ञान पासपोर्ट आणि पडताळलेले प्रमाणपत्र'
  },
  'passport.subtitle': {
    en: 'Track your mastered skills, total verified hours, and download your cryptographic skill badge.',
    hi: 'अपने मास्टर किए गए कौशल, कुल सत्यापित घंटे ट्रैक करें और अपना क्रिप्टोग्राफिक कौशल बैज डाउनलोड करें।',
    mr: 'आपली आत्मसात केलेली कौशल्ये, एकूण पडताळलेले तास ट्रॅक करा आणि आपले कौशल्य बॅज डाउनलोड करा.'
  },
  'passport.skillsMastered': {
    en: 'Skills Mastered',
    hi: 'मास्टर किए गए कौशल',
    mr: 'आत्मसात केलेली कौशल्ये'
  },
  'passport.hoursLearned': {
    en: 'Verified Hours Learned',
    hi: 'सत्यापित सीखे गए घंटे',
    mr: 'पडताळलेले शिकलेले तास'
  },
  'passport.overallScore': {
    en: 'Overall Mastery Index',
    hi: 'समग्र मास्टरी सूचकांक',
    mr: 'एकूण मास्टरी निर्देशांक'
  },
  'passport.downloadCert': {
    en: 'Download Verified Certificate (PDF)',
    hi: 'सत्यापित प्रमाणपत्र डाउनलोड करें (PDF)',
    mr: 'सत्यापित प्रमाणपत्र डाउनलोड करा (PDF)'
  },

  // --- Recovery Mode Modal ---
  'recovery.title': {
    en: 'Schedule Recovery & Adaptive Replan',
    hi: 'अनुसूची रिकवरी और अनुकूली पुनर्नियोजन',
    mr: 'वेळापत्रक रिकव्हरी आणि अडॅप्टिव्ह रीप्लॅन'
  },
  'recovery.subtitle': {
    en: 'Falling behind or feeling overwhelmed? Let AI recalculate your roadmap to keep you stress-free.',
    hi: 'क्या आप पीछे छूट रहे हैं? तनावमुक्त रहने के लिए एआई को अपने रोडमैप की पुनर्गणना करने दें।',
    mr: 'मागे पडत आहात? तणावमुक्त राहण्यासाठी AI ला आपला रोडमॅप पुन्हा मोजू द्या.'
  },
  'recovery.strategy': {
    en: 'Select Replan Strategy',
    hi: 'पुनर्नियोजन रणनीति चुनें',
    mr: 'रीप्लॅन धोरण निवडा'
  },
  'recovery.compress': {
    en: 'Compress Schedule (+3 hrs/week)',
    hi: 'अनुसूची संपीड़ित करें (+3 घंटे/सप्ताह)',
    mr: 'वेळापत्रक संक्षिप्त करा (+३ तास/आठवडा)'
  },
  'recovery.extend': {
    en: 'Extend Timeframe (+2 Weeks)',
    hi: 'समय सीमा बढ़ाएं (+2 सप्ताह)',
    mr: 'कालावधी वाढवा (+२ आठवडे)'
  },
  'recovery.dropOptional': {
    en: 'Drop Non-Core Electives',
    hi: 'गैर-मुख्य वैकल्पिक विषय हटाएं',
    mr: 'बिगर-महत्त्वाचे ऐच्छिक विषय वगळा'
  },
  'recovery.executeBtn': {
    en: 'Execute Adaptive Replan',
    hi: 'अनुकूली पुनर्नियोजन लागू करें',
    mr: 'अडॅप्टिव्ह रीप्लॅन लागू करा'
  },

  // --- AI Coach Drawer (eGuru) ---
  'coach.title': {
    en: 'eGuru AI Mentor',
    hi: 'eGuru एआई मेंटर',
    mr: 'eGuru एआय मार्गदर्शक'
  },
  'coach.subtitle': {
    en: '24/7 Academic & Career Guidance in your chosen language',
    hi: 'आपकी चुनी गई भाषा में 24/7 शैक्षणिक और करियर मार्गदर्शन',
    mr: 'आपल्या निवडलेल्या भाषेत २४/७ शैक्षणिक आणि करिअर मार्गदर्शन'
  },
  'coach.promptIdeas': {
    en: 'Suggested Prompts',
    hi: 'सुझाए गए प्रश्न',
    mr: 'सुचवलेले प्रश्न'
  },
  'coach.prompt1': {
    en: 'Explain Object-Oriented Programming concepts simply with real-world examples.',
    hi: 'वस्तु-उन्मुख प्रोग्रामिंग (OOPS) अवधारणाओं को वास्तविक उदाहरणों के साथ सरलता से समझाएं।',
    mr: 'ऑब्जेक्ट-ओरिएंटेड प्रोग्रामिंग (OOPS) संकल्पना वास्तविक उदाहरणांसह सोप्या भाषेत समजावून सांगा.'
  },
  'coach.prompt2': {
    en: 'How can I optimize my study schedule to finish 2 weeks early?',
    hi: 'मैं 2 सप्ताह पहले समाप्त करने के लिए अपने अध्ययन कार्यक्रम को कैसे अनुकूलित कर सकता हूं?',
    mr: '२ आठवडे आधी पूर्ण करण्यासाठी मी माझे अभ्यासाचे वेळापत्रक कसे सुधारू शकतो?'
  },
  'coach.prompt3': {
    en: 'Give me 3 practice interview questions for this skill module.',
    hi: 'मुझे इस कौशल मॉड्यूल के लिए 3 अभ्यास साक्षात्कार प्रश्न दें।',
    mr: 'मला या कौशल्य मॉड्यूल्ससाठी ३ सराव मुलाखत प्रश्न द्या.'
  },
  'coach.inputPlaceholder': {
    en: 'Ask eGuru anything about your learning path...',
    hi: 'eGuru से अपने सीखने के रास्ते के बारे में कुछ भी पूछें...',
    mr: 'eGuru ला आपल्या शिकण्याच्या मार्गाबद्दल काहीही विचारा...'
  },
  'coach.send': {
    en: 'Send',
    hi: 'भेजें',
    mr: 'पाठवा'
  },

  // --- Auth Modal ---
  'auth.title': {
    en: 'Learner Profile Settings',
    hi: 'शिक्षार्थी प्रोफाइल सेटिंग्स',
    mr: 'विद्यार्थी प्रोफाइल सेटिंग्ज'
  },
  'auth.subtitle': {
    en: 'Update your personal details, target career goal, and preferred learning language.',
    hi: 'अपना व्यक्तिगत विवरण, लक्षित करियर लक्ष्य और पसंदीदा शिक्षण भाषा अपडेट करें।',
    mr: 'आपला वैयक्तिक तपशील, लक्ष्य करिअर ध्येय आणि पसंतीची शिक्षण भाषा अपडेट करा.'
  },
  'auth.nameLabel': {
    en: 'Full Name',
    hi: 'पूरा नाम',
    mr: 'पूर्ण नाव'
  },
  'auth.emailLabel': {
    en: 'Email Address',
    hi: 'ईमेल पता',
    mr: 'ईमेल पत्ता'
  },
  'auth.collegeLabel': {
    en: 'University / Institution',
    hi: 'विश्वविद्यालय / संस्थान',
    mr: 'विद्यापीठ / संस्था'
  },
  'auth.saveProfile': {
    en: 'Save Profile & Update Preferences',
    hi: 'प्रोफाइल सहेजें और प्राथमिकताएं अपडेट करें',
    mr: 'प्रोफाइल जतन करा आणि पसंती अपडेट करा'
  },

  // --- Dynamic Showcase Domain Translations ---
  'domain.oops.name': {
    en: 'Software Engineering & OOPS',
    hi: 'सॉफ्टवेयर इंजीनियरिंग और ऊप्स (OOPS)',
    mr: 'सॉफ्टवेअर इंजिनिअरिंग आणि ओओपीएस (OOPS)'
  },
  'domain.oops.description': {
    en: 'Master Core Object-Oriented Principles, Design Patterns, and System Architecture.',
    hi: 'मुख्य ऑब्जेक्ट-ओरिएंटेड सिद्धांत, डिज़ाइन पैटर्न और सिस्टम आर्किटेक्चर में महारत हासिल करें।',
    mr: 'मुख्य ऑब्जेक्ट-ओरिएंटेड तत्त्वे, डिझाइन पॅटर्न आणि सिस्टम आर्किटेक्चर आत्मसात करा.'
  },
  'domain.uiux.name': {
    en: 'UI/UX & Product Design',
    hi: 'यूआई/यूएक्स और उत्पाद डिज़ाइन',
    mr: 'यूआय/यूएक्स आणि उत्पादन डिझाइन'
  },
  'domain.uiux.description': {
    en: 'Master User Research, Wireframing, Figma Prototyping, and Design Systems.',
    hi: 'उपयोगकर्ता अनुसंधान, वायरफ्रेमिंग, फिग्मा प्रोटोटाइपिंग और डिज़ाइन सिस्टम सीखें।',
    mr: 'वापरकर्ता संशोधन, वायरफ्रेमिंग, फिग्मा प्रोटोटायपिंग आणि डिझाइन सिस्टम्स शिका.'
  }
};

export function getTranslation(key: string, lang: LanguageCode, fallback?: string): string {
  if (TRANSLATIONS[key] && TRANSLATIONS[key][lang]) {
    return TRANSLATIONS[key][lang];
  }
  if (TRANSLATIONS[key] && TRANSLATIONS[key]['en']) {
    return TRANSLATIONS[key]['en'];
  }
  return fallback || key;
}
