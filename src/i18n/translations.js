// All user-facing copy lives here so English and Arabic stay in sync.
// Non-text data (URLs, ids, icons, images) remains in src/data/portfolio.js.

export const DEFAULT_LANGUAGE = 'en';

export const translations = {
  en: {
    skipToContent: 'Skip to content',
    nav: {
      about: 'About',
      skills: 'Skills',
      projects: 'Projects',
      contact: 'Contact',
      resume: 'Resume',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      languageLabel: 'Switch language',
    },
    hero: {
      badge: 'Front-End Software Engineer',
      greeting: "Hi, I'm",
      intro:
        'Front-End Software Engineer based in Gaza, Palestine, specializing in building modern, performant, and user-centric web applications with React and Tailwind CSS.',
      contactMe: 'Contact Me',
      viewProjects: 'View Projects',
    },
    profile: {
      name: 'Abdulrahman Elattar',
      role: 'Front-End Software Engineer',
      specialties: 'React & Tailwind CSS',
      location: 'Gaza — Palestine',
      availability: 'Available for Opportunities',
      stack: ['React', 'JavaScript (ES6+)', 'Tailwind CSS', 'Vite', 'REST APIs'],
      openTo: 'Open to remote & on-site',
      letsTalk: "Let's talk",
      githubAria: 'GitHub profile',
      linkedinAria: 'LinkedIn profile',
    },
    about: {
      eyebrow: 'About Me',
      heading: 'Driven by clean code and immersive digital experiences',
      paragraphOne:
        'I am a dedicated Front-End Software Engineer based in Gaza, Palestine, with a strong foundation in modern front-end architectures. My journey is fueled by a desire to transform complex requirements into clean, scalable, and intuitive user interfaces.',
      paragraphTwo:
        'My academic background is in Software Engineering at Al-Azhar University – Gaza. Whether working with React, JavaScript (ES6+), Tailwind CSS, Vite, REST APIs, or Git/GitHub workflows, I prioritize performance, accessibility, and high-quality design standards.',
      frontEndTitle: 'Front-End',
      frontEndDescription: 'Responsive web apps, design systems, and REST API integrations.',
      educationTitle: 'Education',
      educationDescription: 'Software Engineering at Al-Azhar University – Gaza.',
    },
    skills: {
      eyebrow: 'Expertise',
      title: 'Tech Stack & Skills',
      description: 'The core technologies and tools I utilize to bring ideas to life.',
      groups: {
        core: {
          title: 'Core Front-End',
          description: 'The foundation behind every interface I build.',
          skills: ['React', 'JavaScript (ES6+)', 'REST APIs', 'HTML5', 'CSS3'],
        },
        styling: {
          title: 'Styling & UI',
          description: 'Design systems and pixel-perfect responsive layouts.',
          skills: ['Tailwind CSS', 'Responsive Design', 'Figma', 'Accessibility'],
        },
        workflow: {
          title: 'Tools & Workflow',
          description: 'Shipping clean code with a reliable developer workflow.',
          skills: ['Vite', 'Git & GitHub', 'VS Code', 'Oxlint'],
        },
      },
    },
    projects: {
      eyebrow: 'Portfolio',
      title: 'Featured Projects',
      description: 'A selection of recent web applications and interactive interfaces.',
      liveDemo: 'Live Demo',
      gitHub: 'GitHub',
      linksComingSoon: 'Links coming soon',
      screenshotComingSoon: 'Screenshot coming soon',
      screenshotAlt: 'screenshot',
      logoAlt: 'logo',
      items: {
        masahati: {
          title: 'Masahati',
          type: 'Web App · Dashboard',
          role: 'Front-End Developer',
          description:
            'A responsive, Arabic-first (RTL) coworking space booking platform and admin dashboard built at TAQAT Academy, featuring real-time slot reservations and role-based management.',
        },
        'interactive-web-apps': {
          title: 'Interactive Web Applications',
          type: 'UI Playground',
          role: 'Front-End Developer',
          description:
            'Lightweight dynamic tools and interactive components focused on UI animations, fluid layouts, and smooth user experience.',
        },
      },
    },
    contact: {
      eyebrow: 'Get In Touch',
      heading: "Let's build something amazing together",
      description:
        'Have a project in mind, a question, or just want to connect? Drop a message or reach out through my social channels.',
      downloadCv: 'Download my CV',
      emailAria: 'Open Gmail compose and copy my email address',
      mailtoAria: 'Open my email address in your mail app',
      copied: 'Copied!',
      form: {
        nameLabel: 'Your Name',
        namePlaceholder: 'Your name',
        nameError: 'Please enter your name (at least 2 characters).',
        emailLabel: 'Your Email',
        emailPlaceholder: 'Your email address',
        emailError: 'Please enter a valid email address.',
        messageLabel: 'Message',
        messagePlaceholder: 'Tell me about your project...',
        messageError: 'Please write a message of at least 10 characters.',
        submit: 'Send Message',
        sending: 'Sending...',
        successTitle: 'Message sent!',
        successText: "Thanks{name} — your message is on its way. I'll get back to you soon.",
        sendAnother: 'Send another message',
        errorText: "Your message couldn't be sent. Please try again, or email me directly at:",
        helper: 'Messages are sent directly to my inbox — no email app needed.',
      },
    },
    footer: '© {year} Abdulrahman Elattar. Built with React & Tailwind CSS.',
  },

  ar: {
    skipToContent: 'تخطَّ إلى المحتوى',
    nav: {
      about: 'عنّي',
      skills: 'المهارات',
      projects: 'المشاريع',
      contact: 'تواصل معي',
      resume: 'السيرة الذاتية',
      openMenu: 'فتح القائمة',
      closeMenu: 'إغلاق القائمة',
      languageLabel: 'تغيير اللغة',
    },
    hero: {
      badge: 'مهندس برمجيات واجهات أمامية',
      greeting: 'مرحبًا، أنا',
      intro:
        'مهندس برمجيات واجهات أمامية مقيم في غزة، فلسطين، متخصص في بناء تطبيقات ويب حديثة وسريعة تركز على تجربة المستخدم باستخدام React و Tailwind CSS.',
      contactMe: 'تواصل معي',
      viewProjects: 'عرض المشاريع',
    },
    profile: {
      name: 'عبد الرحمن العطار',
      role: 'مهندس برمجيات واجهات أمامية',
      specialties: 'React و Tailwind CSS',
      location: 'غزة — فلسطين',
      availability: 'متاح لفرص عمل',
      stack: ['React', 'JavaScript (ES6+)', 'Tailwind CSS', 'Vite', 'واجهات REST'],
      openTo: 'متاح للعمل عن بُعد وفي المكتب',
      letsTalk: 'لنتحدث',
      githubAria: 'ملف GitHub',
      linkedinAria: 'ملف LinkedIn',
    },
    about: {
      eyebrow: 'نبذة عنّي',
      heading: 'شغف بالكود النظيف وتجارب رقمية مميزة',
      paragraphOne:
        'أنا مهندس برمجيات واجهات أمامية مقيم في غزة، فلسطين، لدي أساس متين في معماريات الواجهات الأمامية الحديثة. يدفعني شغفي لتحويل المتطلبات المعقدة إلى واجهات مستخدم نظيفة وقابلة للتوسع وسهلة الاستخدام.',
      paragraphTwo:
        'خلفيتي الأكاديمية في هندسة البرمجيات من الجامعة الأزهرية – غزة. سواء العمل مع React أو JavaScript (ES6+) أو Tailwind CSS أو Vite أو واجهات REST أو سير عمل Git/GitHub، أهتم بالأداء وإمكانية الوصول ومعايير التصميم عالية الجودة.',
      frontEndTitle: 'الواجهات الأمامية',
      frontEndDescription: 'تطبيقات ويب متجاوبة، وأنظمة تصميم، وربط بواجهات REST.',
      educationTitle: 'التعليم',
      educationDescription: 'هندسة البرمجيات في الجامعة الأزهرية – غزة.',
    },
    skills: {
      eyebrow: 'خبراتي',
      title: 'التقنيات والمهارات',
      description: 'التقنيات والأدوات الأساسية التي أستخدمها لتحويل الأفكار إلى واقع.',
      groups: {
        core: {
          title: 'أساسيات الواجهات الأمامية',
          description: 'الأساس الذي أبني عليه كل واجهة.',
          skills: ['React', 'JavaScript (ES6+)', 'واجهات REST', 'HTML5', 'CSS3'],
        },
        styling: {
          title: 'التصميم والواجهات',
          description: 'أنظمة تصميم وتخطيطات متجاوبة دقيقة.',
          skills: ['Tailwind CSS', 'تصميم متجاوب', 'Figma', 'إمكانية الوصول'],
        },
        workflow: {
          title: 'الأدوات وسير العمل',
          description: 'تسليم كود نظيف بسير عمل موثوق.',
          skills: ['Vite', 'Git و GitHub', 'VS Code', 'Oxlint'],
        },
      },
    },
    projects: {
      eyebrow: 'معرض أعمالي',
      title: 'مشاريع مميزة',
      description: 'مجموعة من تطبيقات الويب والواجهات التفاعلية التي أنجزتها مؤخرًا.',
      liveDemo: 'عرض مباشر',
      gitHub: 'GitHub',
      linksComingSoon: 'الروابط قريبًا',
      screenshotComingSoon: 'لقطة الشاشة قريبًا',
      screenshotAlt: 'لقطة شاشة',
      logoAlt: 'شعار',
      items: {
        masahati: {
          title: 'مساحاتي',
          type: 'تطبيق ويب · لوحة تحكم',
          role: 'مطوّر واجهات أمامية',
          description:
            'منصة لحجز مساحات العمل المشترك، متجاوبة وتدعم العربية أولًا (RTL)، مع لوحة تحكم إدارية بُنيت في أكاديمية تقاطع، وتتميز بحجوزات فورية في الوقت الفعلي وإدارة قائمة على الأدوار.',
        },
        'interactive-web-apps': {
          title: 'تطبيقات ويب تفاعلية',
          type: 'مساحة تجريبية للواجهات',
          role: 'مطوّر واجهات أمامية',
          description:
            'أدوات ديناميكية خفيفة ومكوّنات تفاعلية تركز على حركات الواجهة والتخطيطات السلسة وتجربة مستخدم مريحة.',
        },
      },
    },
    contact: {
      eyebrow: 'تواصل معي',
      heading: 'لنبنِ شيئًا رائعًا معًا',
      description:
        'لديك مشروع في ذهنك، أو سؤال، أو تريد التواصل فقط؟ أرسل رسالة أو تواصل عبر قنواتي الاجتماعية.',
      downloadCv: 'حمّل سيرتي الذاتية',
      emailAria: 'فتح Gmail لإنشاء رسالة ونسخ بريدي الإلكتروني',
      mailtoAria: 'فتح بريدي الإلكتروني في تطبيق البريد',
      copied: 'تم النسخ!',
      form: {
        nameLabel: 'اسمك',
        namePlaceholder: 'اكتب اسمك',
        nameError: 'يرجى إدخال اسمك (حرفان على الأقل).',
        emailLabel: 'بريدك الإلكتروني',
        emailPlaceholder: 'بريدك الإلكتروني',
        emailError: 'يرجى إدخال بريد إلكتروني صالح.',
        messageLabel: 'الرسالة',
        messagePlaceholder: 'أخبرني عن مشروعك...',
        messageError: 'يرجى كتابة رسالة من 10 أحرف على الأقل.',
        submit: 'إرسال الرسالة',
        sending: 'جارٍ الإرسال...',
        successTitle: 'تم إرسال الرسالة!',
        successText: 'شكرًا{name} — رسالتك في طريقها إليّ. سأرد عليك قريبًا.',
        sendAnother: 'إرسال رسالة أخرى',
        errorText: 'تعذّر إرسال رسالتك. يرجى المحاولة مرة أخرى، أو مراسلتي مباشرة على:',
        helper: 'تُرسل الرسائل مباشرة إلى بريدي — لا حاجة لفتح تطبيق البريد.',
      },
    },
    footer: '© {year} عبد الرحمن العطار. بُني باستخدام React و Tailwind CSS.',
  },
};
