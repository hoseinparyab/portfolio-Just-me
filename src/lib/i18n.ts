export type Locale = "en" | "fa";

export function localePath(locale: Locale, path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (locale === "en") {
    return normalized;
  }
  return normalized === "/" ? "/fa" : `/fa${normalized}`;
}

export function alternateLocale(locale: Locale): Locale {
  return locale === "en" ? "fa" : "en";
}

export const dictionary = {
  en: {
    siteName: "Hosein Paryab",
    siteRole: "Back-End Developer · PHP / Laravel / MySQL",
    skipToContent: "Skip to content",
    nav: {
      work: "Work",
      about: "About",
      contact: "Contact",
      simple: "Simple",
    },
    controls: {
      themeToDark: "Switch to dark theme",
      themeToLight: "Switch to light theme",
      soundOn: "Sound effects on (click to mute)",
      soundOff: "Sound effects off (click to enable)",
      switchLang: "فارسی",
      switchLangAria: "Switch language to Persian",
      menuOpen: "Open menu",
      menuClose: "Close menu",
    },
    hero: {
      timecode: "00:00:00",
      greeting: "Hi, I'm Hosein Paryab",
      headline:
        "Back-end developer with 6 years of experience building content-management systems and online stores with PHP, Laravel and MySQL — plus the front-end skills to ship the whole page.",
      subline:
        "I care about clean code, security, performance and systems that scale. Based in Qaem Shahr, Iran; open to remote work.",
      ctaWork: "View work",
      ctaContact: "Contact",
      availability: "Open to freelance and remote back-end roles",
    },
    home: {
      featuredTitle: "Selected Work",
      featuredSubtitle:
        "Live products I built and shipped, plus Laravel and PHP platforms for e-commerce, content and client work.",
      timecodeWork: "00:00:18",
      stackTitle: "Tools I work with",
      stackSubtitle:
        "A back-end-first stack, with enough front-end range to ship the interface as well.",
      timecodeStack: "00:00:42",
      experienceTitle: "Experience & Education",
      experienceSubtitle:
        "Six years of hands-on back-end work, grounded in a software engineering degree and focused courses.",
      timecodeExperience: "00:01:05",
      aboutTitle: "A bit about me",
      aboutBody:
        "I've spent six years building CMS platforms and online stores with PHP, Laravel and MySQL. I like clean, secure code and systems that stay fast as they grow — and I'm comfortable in the front end with HTML5, CSS3, JavaScript and Bootstrap.",
      aboutCta: "More about me & skills",
      timecodeAbout: "00:01:50",
      factsLabel: "Quick facts",
      facts: [
        { label: "Experience", value: "6 years" },
        { label: "Live products", value: "2 launched" },
        { label: "Online stores", value: "6 shipped" },
        { label: "Focus", value: "CMS & e-commerce" },
        { label: "Based in", value: "Qaem Shahr, Iran" },
      ],
      teamLabel: "Team I manage",
      teamName: "Najino",
      teamUrl: "https://najino.com/",
      teamNote: "I also lead and manage our team projects at",
      finalTitle: "Let's build a back end that holds up",
      finalSubtitle:
        "Open to freelance Laravel/PHP projects and full-time remote back-end roles.",
      timecodeEnd: "00:02:14",
      github: "GitHub",
      linkedin: "LinkedIn",
      resume: "Resume (PDF)",
    },
    work: {
      problem: "The Problem",
      role: "My Role",
      process: "Process",
      solution: "Solution",
      result: "Result",
      whoUsesIt: "Who uses this & why",
      backToWork: "Back to home",
      sampleBadge: "Draft",
      published: "Published",
      todoNote: "Project details.",
      links: {
        figma: "Figma file",
        demo: "Visit live site",
        repo: "Source repo",
      },
      kinds: {
        product: "Live product",
        laravel: "Laravel",
        php: "PHP",
        commercial: "Commercial",
      },
    },
    about: {
      title: "About Hosein Paryab",
      intro:
        "I'm a back-end developer from Qaem Shahr, Iran, with six years of experience building content-management systems and online stores with PHP, Laravel and MySQL.",
      skillsTitle: "Core Skills",
      availabilityTitle: "Availability",
      availabilityBody:
        "Currently open to freelance Laravel/PHP projects and full-time remote back-end roles.",
      experienceTitle: "Experience",
      productsTitle: "Products I built",
      educationTitle: "Education",
      coursesTitle: "Courses",
    },
    contact: {
      title: "Contact",
      subtitle:
        "Have a Laravel/PHP back-end project, or hiring for a back-end role? Send a note.",
      name: "Your name",
      email: "Email address",
      message: "How can I help?",
      send: "Send message",
      sentTitle: "Message drafted",
      sentBody:
        "This static form is a placeholder (TODO: wire to Formspree / Resend / API route). You can also reach me directly via email below.",
      directTitle: "Direct links",
      phone: "Phone",
      location: "Location",
      locationValue: "Qaem Shahr, Mazandaran, Iran",
    },
    simple: {
      title: "Hosein Paryab — Back-End Developer",
      subtitle: "Fast, text-first overview for recruiters and hiring managers.",
      backToFull: "View full interactive portfolio",
    },
    footer: {
      copyright: "Hosein Paryab",
      builtWith: "Built with Next.js, TypeScript, CSS logical properties & care.",
      simpleLink: "Simple text version",
    },
  },
  fa: {
    siteName: "حسین پاریاب",
    siteRole: "برنامه‌نویس بک‌اند · PHP / Laravel / MySQL",
    skipToContent: "رفتن به محتوای اصلی",
    nav: {
      work: "نمونه‌کارها",
      about: "درباره من",
      contact: "تماس",
      simple: "نسخه ساده",
    },
    controls: {
      themeToDark: "تغییر به تم تیره",
      themeToLight: "تغییر به تم روشن",
      soundOn: "صدا روشن است (برای بی‌صدا کردن کلیک کنید)",
      soundOff: "صدا خاموش است (برای روشن کردن کلیک کنید)",
      switchLang: "English",
      switchLangAria: "تغییر زبان به انگلیسی",
      menuOpen: "باز کردن منو",
      menuClose: "بستن منو",
    },
    hero: {
      timecode: "00:00:00",
      greeting: "سلام، من حسین پاریاب هستم",
      headline:
        "برنامه‌نویس بک‌اند با ۶ سال تجربه در ساخت سیستم‌های مدیریت محتوا و فروشگاه‌های آنلاین با PHP، Laravel و MySQL — همراه با مهارت فرانت‌اند برای تکمیل صفحه.",
      subline:
        "کدنویسی تمیز، امنیت، بهینه‌سازی عملکرد و مقیاس‌پذیری برایم مهم است. ساکن قائم‌شهر، مازندران؛ آماده همکاری ریموت.",
      ctaWork: "مشاهده کارها",
      ctaContact: "تماس با من",
      availability: "آماده همکاری فریلنسری و موقعیت‌های ریموت بک‌اند",
    },
    home: {
      featuredTitle: "کارهای برگزیده",
      featuredSubtitle:
        "محصولاتی که ساخته و منتشر کرده‌ام، همراه با پلتفرم‌های Laravel و PHP برای فروشگاه، محتوا و پروژه‌های کارفرما.",
      timecodeWork: "00:00:18",
      stackTitle: "ابزارهایی که با آن‌ها کار می‌کنم",
      stackSubtitle:
        "یک استک بک‌اند‌محور، با مهارت کافی در فرانت‌اند برای تحویل کامل رابط.",
      timecodeStack: "00:00:42",
      experienceTitle: "سابقه کاری و تحصیلات",
      experienceSubtitle:
        "شش سال کار عملی بک‌اند، بر پایه مدرک مهندسی نرم‌افزار و دوره‌های تخصصی.",
      timecodeExperience: "00:01:05",
      aboutTitle: "کمی درباره من",
      aboutBody:
        "شش سال است که سیستم‌های مدیریت محتوا و فروشگاه‌های آنلاین را با PHP، Laravel و MySQL می‌سازم. کدنویسی تمیز و امن و سیستمی که با رشد کسب‌وکار سریع بماند برایم مهم است — و در فرانت‌اند هم با HTML5، CSS3، JavaScript و Bootstrap راحت کار می‌کنم.",
      aboutCta: "بیشتر درباره من و مهارت‌ها",
      timecodeAbout: "00:01:50",
      factsLabel: "خلاصه سریع",
      facts: [
        { label: "تجربه", value: "۶ سال" },
        { label: "محصول منتشرشده", value: "۲ محصول" },
        { label: "فروشگاه آنلاین", value: "۶ پروژه" },
        { label: "تمرکز", value: "CMS و فروشگاه" },
        { label: "محل", value: "قائم‌شهر، ایران" },
      ],
      teamLabel: "تیم تحت مدیریت",
      teamName: "ناجینو (Najino)",
      teamUrl: "https://najino.com/",
      teamNote: "مدیریت و راهبری پروژه‌های تیمی در",
      finalTitle: "بیایید بک‌اندی بسازیم که دوام بیاورد",
      finalSubtitle:
        "آماده پروژه‌های فریلنسری Laravel/PHP و موقعیت‌های شغلی ریموت بک‌اند.",
      timecodeEnd: "00:02:14",
      github: "گیت‌هاب",
      linkedin: "لینکدین",
      resume: "رزومه (PDF)",
    },
    work: {
      problem: "مسئله",
      role: "نقش من",
      process: "فرآیند",
      solution: "راه‌حل",
      result: "نتیجه",
      whoUsesIt: "چه کسی و چرا استفاده می‌کند",
      backToWork: "بازگشت به خانه",
      sampleBadge: "پیش‌نویس",
      published: "منتشرشده",
      todoNote: "جزئیات پروژه.",
      links: {
        figma: "فایل فیگما",
        demo: "مشاهده سایت",
        repo: "مخزن کد",
      },
      kinds: {
        product: "محصول زنده",
        laravel: "Laravel",
        php: "PHP",
        commercial: "تجاری",
      },
    },
    about: {
      title: "درباره حسین پاریاب",
      intro:
        "برنامه‌نویس بک‌اند از قائم‌شهر، مازندران، با شش سال تجربه در ساخت سیستم‌های مدیریت محتوا و فروشگاه‌های آنلاین با PHP، Laravel و MySQL.",
      skillsTitle: "مهارت‌های اصلی",
      availabilityTitle: "وضعیت همکاری",
      availabilityBody:
        "در حال حاضر آماده پذیرش پروژه‌های فریلنسری Laravel/PHP و همکاری تمام‌وقت ریموت بک‌اند هستم.",
      experienceTitle: "سابقه کاری",
      productsTitle: "محصولاتی که ساخته‌ام",
      educationTitle: "تحصیلات",
      coursesTitle: "دوره‌های گذرانده‌شده",
    },
    contact: {
      title: "تماس",
      subtitle:
        "پروژه بک‌اند Laravel/PHP دارید یا به دنبال برنامه‌نویس بک‌اند هستید؟ پیام بفرستید.",
      name: "نام شما",
      email: "ایمیل",
      message: "چطور می‌توانم کمک کنم؟",
      send: "ارسال پیام",
      sentTitle: "پیش‌نویس پیام آماده شد",
      sentBody:
        "این فرم ایستا یک نمونه است (TODO: اتصال به Formspree / Resend / API). می‌توانید مستقیماً از طریق ایمیل زیر هم پیام دهید.",
      directTitle: "راه‌های ارتباط مستقیم",
      phone: "تلفن",
      location: "موقعیت",
      locationValue: "قائم‌شهر، مازندران، ایران",
    },
    simple: {
      title: "حسین پاریاب — برنامه‌نویس بک‌اند",
      subtitle: "نمای سریع و متنی برای استخدام‌کنندگان و مدیران فنی.",
      backToFull: "مشاهده نسخه کامل تعاملی",
    },
    footer: {
      copyright: "حسین پاریاب",
      builtWith: "ساخته‌شده با Next.js، TypeScript، ویژگی‌های منطقی CSS و دقت.",
      simpleLink: "نسخه متنی ساده",
    },
  },
} as const;
