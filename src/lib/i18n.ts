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
    siteRole: "UI/UX Designer & Front-End Developer",
    skipToContent: "Skip to content",
    nav: {
      work: "Work",
      notes: "Field Notes",
      showreel: "Showreel",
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
        "UI/UX designer and front-end developer. I design and ship product interfaces with React and Next.js, including Persian RTL.",
      subline:
        "I also edit video and study sociology — so I care about pacing, clarity, and how real people actually use what we build.",
      ctaWork: "View work",
      ctaContact: "Contact",
      availability: "Available for freelance & remote/relocation roles",
    },
    home: {
      featuredTitle: "Selected Work",
      featuredSubtitle:
        "Three case studies spanning pure interface design, design-to-code, and commercial product work.",
      timecodeWork: "00:00:18",
      rtlDemoTitle: "RTL as a Craft",
      rtlDemoSubtitle:
        "Right-to-left isn't just flipping text alignment. Arrows, timelines, and reading rhythm all mirror. Try toggling this mini player.",
      timecodeRtl: "00:00:42",
      showreelTitle: "Showreel & Motion",
      showreelSubtitle:
        "Editing, motion graphics, and Persian subtitles — pacing stories frame by frame.",
      showreelCta: "Watch full showreel",
      timecodeReel: "00:01:05",
      notesTitle: "Field Notes",
      notesSubtitle:
        "Short sociological observations on how people scan, hesitate, and remember interfaces.",
      notesCta: "Read all field notes",
      timecodeNotes: "00:01:28",
      aboutTitle: "A bit about me",
      aboutBody:
        "I sit at the intersection of interface design, front-end engineering, and video editing. Studying sociology trained me to watch what users actually do rather than what a spec assumes. I work independently and occasionally collaborate with a small creative team.",
      aboutCta: "More about me & skills",
      timecodeAbout: "00:01:50",
      teamLabel: "Collaborations",
      teamNote:
        "I also collaborate on select multimedia projects with my team (symbolized by our hoopoe mark).",
      finalTitle: "Let's build something clear and thoughtful",
      finalSubtitle:
        "Open to freelance product design/front-end engagements and international remote or relocation roles.",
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
      sampleBadge: "Sample / Draft",
      todoNote: "TODO: Replace with final project metrics and assets.",
      links: {
        figma: "Figma file",
        demo: "Live demo",
        repo: "Source repo",
      },
      kinds: {
        design: "Design",
        "design-code": "Design + Code",
        commercial: "Commercial",
      },
    },
    notes: {
      title: "Field Notes",
      subtitle:
        "Short, first-person observations about how people actually use interfaces.",
      readMore: "Read note",
      backToNotes: "All field notes",
      sampleBadge: "Sample",
    },
    showreel: {
      title: "Showreel",
      subtitle:
        "Video editing, motion graphics, and Persian subtitling. Hover or move across cards to scrub a preview.",
      captionsLabel: "Captions included",
      duration: "Duration",
      todoVideo: "TODO: Replace placeholder reel with final self-hosted MP4/WebM & VTT captions.",
    },
    about: {
      title: "About Hosein Paryab",
      intro:
        "I'm a UI/UX designer and front-end developer from Iran, with a background in video editing and a strong interest in sociology.",
      skillsTitle: "Core Craft",
      availabilityTitle: "Availability",
      availabilityBody:
        "Currently open to freelance product & front-end work, as well as full-time remote or relocation opportunities abroad.",
    },
    contact: {
      title: "Contact",
      subtitle:
        "Have a product problem to solve, or hiring for a UI/UX & front-end role? Send a note.",
      name: "Your name",
      email: "Email address",
      message: "How can I help?",
      send: "Send message",
      sentTitle: "Message drafted",
      sentBody:
        "This static form is a placeholder (TODO: wire to Formspree / Resend / API route). You can also reach me directly via email below.",
      directTitle: "Direct links",
    },
    simple: {
      title: "Hosein Paryab — Plain Summary",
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
    siteRole: "طراح UI/UX و توسعه‌دهنده فرانت‌اند",
    skipToContent: "رفتن به محتوای اصلی",
    nav: {
      work: "نمونه‌کارها",
      notes: "یادداشت‌های میدانی",
      showreel: "شوریل",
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
        "طراح UI/UX و توسعه‌دهنده فرانت‌اند. رابط‌های محصول را با React و Next.js طراحی و پیاده‌سازی می‌کنم، از جمله رابط‌های راست‌به‌چپ فارسی.",
      subline:
        "تدوین ویدیو هم انجام می‌دهم و به جامعه‌شناسی علاقه‌مندم؛ برای همین ریتم، وضوح و رفتار واقعی کاربر برایم مهم است.",
      ctaWork: "مشاهده کارها",
      ctaContact: "تماس با من",
      availability: "آماده همکاری فریلنسری، ریموت یا مهاجرت کاری",
    },
    home: {
      featuredTitle: "کارهای برگزیده",
      featuredSubtitle:
        "سه مطالعه موردی شامل طراحی رابط، طراحی تا کد، و یک پروژه تجاری واقعی.",
      timecodeWork: "00:00:18",
      rtlDemoTitle: "راست‌به‌چپ به عنوان یک مهارت",
      rtlDemoSubtitle:
        "RTL فقط چپ‌چین و راست‌چین کردن متن نیست. فلش‌ها، تایم‌لاین و ریتم خواندن هم باید آینه شوند. این دموی کوچک را امتحان کنید.",
      timecodeRtl: "00:00:42",
      showreelTitle: "شوریل و موشن",
      showreelSubtitle:
        "تدوین، موشن‌گرافیک و زیرنویس فارسی — روایت داستان فریم‌به‌فریم.",
      showreelCta: "مشاهده شوریل کامل",
      timecodeReel: "00:01:05",
      notesTitle: "یادداشت‌های میدانی",
      notesSubtitle:
        "مشاهدات کوتاه جامعه‌شناختی درباره اینکه آدم‌ها چطور اسکن می‌کنند، مکث می‌کنند و رابط‌ها را به خاطر می‌سپارند.",
      notesCta: "همه یادداشت‌ها",
      timecodeNotes: "00:01:28",
      aboutTitle: "کمی درباره من",
      aboutBody:
        "کار من در نقطه تلاقی طراحی رابط، مهندسی فرانت‌اند و تدوین ویدیو است. جامعه‌شناسی به من یاد داد به جای حدس زدن، رفتار واقعی کاربر را ببینم. به صورت مستقل کار می‌کنم و گاهی با یک تیم کوچک خلاق همکاری دارم.",
      aboutCta: "بیشتر درباره من و مهارت‌ها",
      timecodeAbout: "00:01:50",
      teamLabel: "همکاری تیمی",
      teamNote:
        "در برخی پروژه‌های چندرسانه‌ای با تیم خودمان هم همکاری می‌کنم (با نشان هدهد تیم).",
      finalTitle: "بیایید چیزی شفاف و خوش‌ساخت بسازیم",
      finalSubtitle:
        "آماده پروژه‌های فریلنسری طراحی محصول و فرانت‌اند و همچنین موقعیت‌های شغلی ریموت یا بین‌المللی.",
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
      sampleBadge: "نمونه / پیش‌نویس",
      todoNote: "TODO: جایگزینی با متریک‌ها و تصاویر نهایی پروژه.",
      links: {
        figma: "فایل فیگما",
        demo: "دموی زنده",
        repo: "مخزن کد",
      },
      kinds: {
        design: "طراحی",
        "design-code": "طراحی + کد",
        commercial: "تجاری",
      },
    },
    notes: {
      title: "یادداشت‌های میدانی",
      subtitle:
        "مشاهدات کوتاه اول‌شخص درباره اینکه آدم‌ها چطور از رابط‌های کاربری استفاده می‌کنند.",
      readMore: "خواندن یادداشت",
      backToNotes: "همه یادداشت‌ها",
      sampleBadge: "نمونه",
    },
    showreel: {
      title: "شوریل",
      subtitle:
        "تدوین ویدیو، موشن‌گرافیک و زیرنویس فارسی. نشانگر را روی کارت‌ها حرکت دهید تا پیش‌نمایش اسکرول شود.",
      captionsLabel: "دارای زیرنویس",
      duration: "مدت",
      todoVideo: "TODO: جایگزینی ویدیوی نمونه با فایل MP4/WebM و زیرنویس VTT نهایی.",
    },
    about: {
      title: "درباره حسین پاریاب",
      intro:
        "طراح UI/UX و توسعه‌دهنده فرانت‌اند هستم؛ با سابقه تدوین ویدیو و علاقه جدی به جامعه‌شناسی.",
      skillsTitle: "مهارت‌های اصلی",
      availabilityTitle: "وضعیت همکاری",
      availabilityBody:
        "در حال حاضر آماده پذیرش پروژه‌های فریلنسری طراحی و فرانت‌اند و همچنین همکاری تمام‌وقت ریموت یا مهاجرت کاری هستم.",
    },
    contact: {
      title: "تماس",
      subtitle:
        "مسئله‌ای در محصول دارید یا به دنبال طراح UI/UX و توسعه‌دهنده فرانت‌اند هستید؟ پیام بفرستید.",
      name: "نام شما",
      email: "ایمیل",
      message: "چطور می‌توانم کمک کنم؟",
      send: "ارسال پیام",
      sentTitle: "پیش‌نویس پیام آماده شد",
      sentBody:
        "این فرم ایستا یک نمونه است (TODO: اتصال به Formspree / Resend / API). می‌توانید مستقیماً از طریق ایمیل زیر هم پیام دهید.",
      directTitle: "راه‌های ارتباط مستقیم",
    },
    simple: {
      title: "حسین پاریاب — خلاصه متنی",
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
