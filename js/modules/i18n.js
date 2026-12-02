/* ============================================================
   SONY Vannet — CV / Portfolio
   Bilingual dictionary (English / ខ្មែរ)
   ============================================================ */

(() => {
  'use strict';

  const TRANSLATIONS = {
    en: {
      /* meta */
      'meta.title': 'SONY Vannet — Product & Payments Engineer',
      'meta.desc':
        'Portfolio and CV of SONY Vannet — product engineering, payment integration and B2B banking partnerships in Phnom Penh, Cambodia.',

      /* navigation */
      'nav.menu': 'Main navigation',
      'nav.home': 'Home',
      'nav.about': 'About',
      'nav.skill': 'Skills',
      'nav.experience': 'Experience',
      'nav.experienceShort': 'Work',
      'nav.education': 'Education',
      'nav.contact': 'Contact',

      /* hero */
      'hero.status': 'Available for opportunities',
      'hero.greet': "Hello, I'm",
      'hero.name': 'SONY Vannet',
      'hero.lead':
        'Product engineer in Phnom Penh, Cambodia — four years across payment API integration, transaction reconciliation, software support and B2B banking partnerships, now working on the payment unit from discovery through to release.',
      'hero.cta1': 'Explore my CV',
      'hero.cta2': 'Get in touch',
      'hero.stat1': 'Certificates',
      'hero.stat2': 'Experience',
      'hero.stat2suffix': ' yrs',
      'hero.stat3': 'Graduated',
      'hero.scroll': 'Scroll',
      'hero.photoAlt': 'Illustration of Vannet working at a desk',
      'chip.api': 'Payment API',
      'chip.b2b': 'B2B & Banking',
      'chip.support': 'Software Support',

      /* about */
      'about.kicker': 'About me',
      'about.title': 'A little about <span class="gradient-text">who I am</span>',
      'about.p1':
        'My name is <span class="name">SONY Vannet</span>, I\'m <span class="name">23 years old</span> and I was born on February 21, 2002 in Kandal Province. I now live and work in Phnom Penh, Cambodia.',
      'about.p2':
        "I hold a bachelor's degree in Computer Science (Information Technology) from the <strong>Royal University of Phnom Penh</strong>, after finishing Hun Sen Kampong Phnom High School and Prek Touch Secondary School.",
      'about.p3':
        "I have completed training in Visual Studio C# Programming (Foundation & OOP with databases), C & C++ programming, graphic design with Photoshop & Illustrator, Microsoft Office, and accounting & taxation. I'm currently deepening my HTML, CSS, JavaScript and UX/UI skills.",
      'about.chip1': 'Front-end',
      'about.chip2': 'SQL',
      'about.chip3': 'OOP',
      'about.chip4': 'UI Design',
      'about.interests': 'Interests',
      'about.i1': 'Researching on the internet',
      'about.i2': 'Learning new technology',
      'about.i3': 'Listening to music & playing guitar',
      'about.loc1': 'Phnom Penh',
      'about.loc2': 'Cambodia',
      'about.photoAlt': 'Portrait of SONY Vannet',

      /* skills */
      'skill.kicker': 'Skills',
      'skill.title': 'My <span class="gradient-text">toolkit</span>',
      'skill.prog': 'Programming languages',
      'skill.tools': 'Tools I use',
      'skill.d1': 'Semantic, accessible markup',
      'skill.d2': 'Responsive layouts & animation',
      'skill.d3': 'Interactive, dynamic interfaces',
      'skill.d4': 'OOP & database fundamentals',
      'skill.tool2': 'SQL Server',
      'skill.g1': 'Payments & integration',
      'skill.g2': 'Engineering',
      'skill.g3': 'Professional',
      'skill.s1': 'Payment API integration',
      'skill.s1d': 'Specs, SIT/UAT, callbacks, timeouts, duplicate handling',
      'skill.s2': 'Reconciliation',
      'skill.s2d': 'Transaction matching, discrepancy tracking, daily reporting',
      'skill.s3': 'Testing & release',
      'skill.s3d': 'SIT/UAT, regression, production readiness',
      'skill.s4': 'Partner coordination',
      'skill.s4d': 'Banks, billers, merchants; agreements and milestones',
      'skill.s5d': 'Queries, data checks, automation',
      'skill.p1': 'Incident management',
      'skill.p2': 'Root-cause follow-up',
      'skill.p3': 'SOPs & documentation',
      'skill.p4': 'Requirements review',
      'skill.p5': 'Cross-team collaboration',
      'skill.p6': 'Stakeholder communication',
      'skill.p7': 'Technical writing',
      'skill.p8': 'Product delivery cycle',
      'level.advanced': 'Advanced',
      'level.proficient': 'Proficient',
      'level.working': 'Working',
      'exp.employer': 'Bill24 Co., Ltd',
      'exp.tenure': 'Jan 2023 — Present',
      'exp.r1.role': 'Product Engineering — Payment Unit',
      'exp.r1.dept': 'Product Engineering Department',
      'exp.r1.dates': 'Nov 2026 — Present',
      'exp.r1.summary':
        'Moved from support into the product side to work on the payment unit, following a full delivery cycle from discovery through to release and monitoring.',
      'exp.r1.s1': 'Discover',
      'exp.r1.s1d': 'Problem · business goal · users',
      'exp.r1.s2': 'Define',
      'exp.r1.s2d': 'Scope · requirements · backlog',
      'exp.r1.s3': 'Design',
      'exp.r1.s3d': 'Journey · wireframe · prototype',
      'exp.r1.s4': 'Build',
      'exp.r1.s4d': 'Architecture · code · reviews',
      'exp.r1.s5': 'Verify',
      'exp.r1.s5d': 'QA · regression · UAT',
      'exp.r1.s6': 'Release',
      'exp.r1.s6d': 'Deploy · smoke test · monitor',
      'exp.r2.role': 'Software Support',
      'exp.r2.dept': 'Frontier & Customer Loyalty Department',
      'exp.r2.dates': 'Jan 2023 — Nov 2026',
      'exp.r2.len': '3 yrs 10 mos',
      'about.i4': 'Working and discussing in groups',
      'about.i5': 'Reading books and newspapers',
      'about.langs': 'Languages',
      'lang.khmer': 'Khmer',
      'lang.english': 'English',
      'lang.native': 'Native',
      'lang.good': 'Good',
      'edu.y1': '2020 — 2024',
      'edu.y2': '2022',
      'edu.y3': '2023',
      'edu.y4': '2020',
      'edu.y5': '2017 — 2020',
      'edu.y6': '2014 — 2017',
      'edu.tag5': 'Secondary',
      'edu.tag6': 'Secondary',
      'edu.d5': 'High school diploma, Kandal Province.',
      'edu.d6': 'Lower secondary diploma, Kandal Province.',
      'edu.certs': 'Certificates',
      'cert.1': 'C/C++ / OOP & Project Courses',
      'cert.1y': '2021 · ETEC Center',
      'cert.2': 'Foundation Year Course',
      'cert.2y': '2020 — 2021 · RUPP',
      'cert.3': 'General Education — Grade 12',
      'cert.3y': '2017 — 2020',
      'cert.4': 'Diploma — Grade 9',
      'cert.4y': '2014 — 2017',
      'exp.kicker': 'Experience',
      'exp.title': 'Where I\'ve <span class="gradient-text">worked</span>',
      'exp.role': 'Payment Unit — Product Engineering',
      'exp.company': 'Frontier Team',
      'exp.current': 'Current',
      'exp.summary':
        'Four years in the Frontier & Customer Loyalty department, covering software support, transaction reconciliation, payment API integration and B2B partner coordination.',
      'exp.b1': 'Software Support',
      'exp.b1i1': 'Review and utilise applications and systems.',
      'exp.b1i2': 'Troubleshoot issues and manage incidents.',
      'exp.b1i3': 'Escalate to the UAT or infrastructure teams when necessary.',
      'exp.b1i4': 'Address recurring issues to prevent future occurrences.',
      'exp.b2': 'Reconciliation',
      'exp.b2i1': 'Reconcile transaction data from relevant stakeholders.',
      'exp.b2i2': 'Identify and track discrepancies.',
      'exp.b2i3': 'Prepare daily reconciliation reports.',
      'exp.b2i4': 'Monitor unresolved transactions until resolved.',
      'exp.b3': 'Payment API Integration',
      'exp.b3i1': 'Review API specifications and technical requirements.',
      'exp.b3i2': 'Test APIs using Postman and other tooling.',
      'exp.b3i3': 'Conduct SIT/UAT and ensure production readiness.',
      'exp.b3i4': 'Monitor callbacks, timeouts, duplicates and payment statuses.',
      'exp.b4': 'B2B & Banking Partners',
      'exp.b4i1': 'Coordinate with banks, billers and merchants.',
      'exp.b4i2': 'Track agreements, access requirements and milestones.',
      'exp.b4i3': 'Prepare presentations, minutes and follow-up emails.',
      'exp.b4i4': 'Manage technical and business-related issues.',
      'exp.b5': 'Other responsibilities',
      'exp.b5i1': 'Prepare SOPs and technical documentation.',
      'exp.b5i2': 'Assist in reviewing requirements and proposing system improvements.',
      'exp.b5i3': 'Collaborate across Product, Development, QA, Finance and Operations.',
      'exp.b5i4': 'Continue learning SQL automation, API testing and product engineering.',

      /* education */
      'edu.kicker': 'Education',
      'edu.title': 'Where I <span class="gradient-text">learned</span>',
      'edu.tag1': 'University',
      'edu.tag2': 'Professional training',
      'edu.tag3': 'Online course',
      'edu.tag4': '2021',
      'edu.d1': 'Completed a bachelor\'s degree in Computer Science of Information Technology (IT).',
      'edu.d2': 'Completed Visual Studio C# Programming Foundation & OOP with Database.',
      'edu.d3': 'Completed the basic webpage languages: HTML, CSS and JavaScript.',
      'edu.d4': 'Completed the C & C++ programming language course.',
      'edu.link1': 'Visit RUPP',
      'edu.link2': 'Visit Master IT',
      'edu.link3': 'Visit Reanmore',
      'edu.link4': 'Visit ETEC',
      'edu.artAlt': 'Education illustration',

      /* contact */
      'contact.kicker': 'Contact',
      'contact.title': 'Let\'s <span class="gradient-text">work together</span>',
      'contact.lead':
        'Have a project, an internship or just a question? Send me a message — I usually reply within a day.',
      'contact.loc': 'Phnom Penh, Cambodia',

      /* form */
      'form.name': 'Your name',
      'form.email': 'Your email',
      'form.msg': 'Your message',
      'form.submit': 'Send message',
      'form.sending': 'Sending…',
      'form.mailtoNote':
        'Your mail app is opening with the message ready — just press Send. Or write directly to vannet.sony@gmail.com.',
      'form.sentSend': 'Thank you! Your message was sent — I usually reply within a day.',
      'form.failed': 'Sorry, the message could not be sent. Please email vannet.sony@gmail.com instead.',
      'err.name': 'Please enter your name.',
      'err.email': 'Please enter a valid email address.',
      'err.msg': 'Please enter a message.',

      /* footer & controls */
      'footer.copy': '© {year} SONY Vannet — All rights reserved.',
      'footer.meta': 'Designed &amp; built in Phnom Penh, Cambodia. <i class="fas fa-heart"></i>',
      'aria.top': 'Back to top',
      'aria.lang': 'Switch to Khmer',
      'aria.themeLight': 'Switch to light theme',
      'aria.themeDark': 'Switch to dark theme',
      'aria.menuOpen': 'Open menu',
      'aria.menuClose': 'Close menu',

      /* typed roles */
      heroRoles: ['Product & Payments Engineer', 'Payment API Integration', 'Software Support', 'SQL & Reconciliation'],
    },

    km: {
      /* meta */
      'meta.title': 'សូនី វ៉ាន់នេត — វិស្វករផលិតផល និងការទូទាត់',
      'meta.desc': 'ប្រវត្តិរូប និងផ្ទាំងស្នាដៃរបស់ សូនី វ៉ាន់នេត — វិស្វករផលិតផល ការរួមបញ្ចូលការទូទាត់ និងភាពជាដៃគូ B2B ជាមួយធនាគារ នៅរាជធានីភ្នំពេញ ប្រទេសកម្ពុជា។',

      /* navigation */
      'nav.menu': 'ម៉ឺនុយមេ',
      'nav.home': 'ទំព័រដើម',
      'nav.about': 'អំពីខ្ញុំ',
      'nav.skill': 'ជំនាញ',
      'nav.experience': 'បទពិសោធន៍',
      'nav.experienceShort': 'ការងារ',
      'nav.education': 'ការអប់រំ',
      'nav.contact': 'ទំនាក់ទំនង',

      /* hero */
      'hero.status': 'អាចទទួលយកឱកាសបាន',
      'hero.greet': 'សួស្តី ខ្ញុំឈ្មោះ',
      'hero.name': 'សូនី វ៉ាន់នេត',
      'hero.lead':
        'វិស្វករផលិតផលនៅរាជធានីភ្នំពេញ ប្រទេសកម្ពុជា — បួនឆ្នាំនៃការងារលើការរួមបញ្ចូល Payment API ការផ្ទៀងផ្ទាត់ប្រតិបត្តិការ ការគាំទ្រកម្មវិធី និងភាពជាដៃគូ B2B ជាមួយធនាគារ ហើយបច្ចុប្បន្នធ្វើការលើផ្នែកទូទាត់ ចាប់ពីការស្វែងយល់រហូតដល់ការចេញផ្សាយ។',
      'hero.cta1': 'មើលប្រវត្តិរូបខ្ញុំ',
      'hero.cta2': 'ទំនាក់ទំនងមកខ្ញុំ',
      'hero.stat1': 'វិញ្ញាបនបត្រ',
      'hero.stat2': 'បទពិសោធន៍',
      'hero.stat2suffix': ' ឆ្នាំ',
      'hero.stat3': 'បញ្ចប់ការសិក្សា',
      'hero.scroll': 'រំកិលចុះក្រោម',
      'hero.photoAlt': 'រូបភាពពន្យល់ពី វ៉ាន់នេត កំពុងធ្វើការនៅតុ',
      'chip.api': 'Payment API',
      'chip.b2b': 'B2B និងធនាគារ',
      'chip.support': 'គាំទ្រកម្មវិធី',

      /* about */
      'about.kicker': 'អំពីខ្ញុំ',
      'about.title': 'បន្តិចអំពី <span class="gradient-text">ខ្ញុំ</span>',
      'about.p1':
        'ខ្ញុំឈ្មោះ <span class="name">សូនី វ៉ាន់នេត</span> អាយុ <span class="name">២៣ ឆ្នាំ</span> កើតនៅថ្ងៃទី ២១ ខែកុម្ភៈ ឆ្នាំ ២០០២ នៅខេត្តកណ្តាល។ បច្ចុប្បន្នខ្ញុំរស់នៅ និងធ្វើការនៅរាជធានីភ្នំពេញ ប្រទេសកម្ពុជា។',
      'about.p2':
        'ខ្ញុំបានបញ្ចប់ថ្នាក់បរិញ្ញាបត្រ ផ្នែកវិទ្យាសាស្ត្រកុំព្យូទ័រ (បច្ចេកវិទ្យាព័ត៌មាន) ពី <strong>សាកលវិទ្យាល័យភូមិន្ទភ្នំពេញ</strong> បន្ទាប់ពីបញ្ចប់ថ្នាក់វិទ្យាល័យហ៊ុនសែនកំពង់ផ្នែក និងអនុវិទ្យាល័យព្រែកទូច។',
      'about.p3':
        'ខ្ញុំបានបញ្ចប់ការបណ្តុះបណ្តាល Visual Studio C# (Foundation និង OOP ជាមួយ Database), ភាសា C និង C++, ការរចនាក្រាហ្វិក (Photoshop និង Illustrator), Microsoft Office និងគណនេយ្យ-ពន្ធដារ។ បច្ចុប្បន្នខ្ញុំកំពុងបង្កើនជំនាញ HTML, CSS, JavaScript និង UX/UI។',
      'about.chip1': 'Front-end',
      'about.chip2': 'SQL',
      'about.chip3': 'OOP',
      'about.chip4': 'រចនា UI',
      'about.interests': 'ចំណាប់អារម្មណ៍',
      'about.i1': 'ស្រាវជ្រាវតាមអ៊ីនធឺណិត',
      'about.i2': 'រៀនបច្ចេកវិទ្យាថ្មីៗ',
      'about.i3': 'ស្តាប់តន្ត្រី និងលេងហ្គីតា',
      'about.loc1': 'រាជធានីភ្នំពេញ',
      'about.loc2': 'កម្ពុជា',
      'about.photoAlt': 'រូបថតរបស់ សូនី វ៉ាន់នេត',

      /* skills */
      'skill.kicker': 'ជំនាញ',
      'skill.title': '<span class="gradient-text">ឧបករណ៍</span>របស់ខ្ញុំ',
      'skill.prog': 'ភាសាកម្មវិធី',
      'skill.tools': 'ឧបករណ៍ដែលខ្ញុំប្រើ',
      'skill.d1': 'កូដសម្គាល់ដែលមានអត្ថន័យ និងងាយស្រួលប្រើ',
      'skill.d2': 'ប្លង់ឆ្លើយតប និងចលនា',
      'skill.d3': 'ផ្ទាំងអន្តរកម្មរស់រវើក',
      'skill.d4': 'មូលដ្ឋាន OOP និង Database',
      'skill.tool2': 'SQL Server',
      'skill.g1': 'ការទូទាត់ និងការរួមបញ្ចូល',
      'skill.g2': 'វិស្វកម្ម',
      'skill.g3': 'ជំនាញវិជ្ជាជីវៈ',
      'skill.s1': 'ការរួមបញ្ចូល Payment API',
      'skill.s1d': 'លក្ខណៈបច្ចេកទេស SIT/UAT callback timeout និងសំណើស្ទួន',
      'skill.s2': 'ការផ្ទៀងផ្ទាត់ទិន្នន័យ',
      'skill.s2d': 'ផ្ទៀងផ្ទាត់ប្រតិបត្តិការ តាមដានភាពមិនស៊ីគ្នា របាយការណ៍ប្រចាំថ្ងៃ',
      'skill.s3': 'ការសាកល្បង និងការចេញផ្សាយ',
      'skill.s3d': 'SIT/UAT regression និងភាពរួចរាល់ production',
      'skill.s4': 'សម្របសម្រួលដៃគូ',
      'skill.s4d': 'ធនាគារ អ្នកទូទាត់វិក្កយបត្រ ពាណិជ្ជករ កិច្ចព្រមព្រៀង',
      'skill.s5d': 'សំណួរ SQL ការត្រួតពិនិត្យទិន្នន័យ automation',
      'skill.p1': 'គ្រប់គ្រងឧប្បត្តិហេតុ',
      'skill.p2': 'តាមដានដកឫសបញ្ហា',
      'skill.p3': 'SOP និងឯកសារ',
      'skill.p4': 'ពិនិត្យតម្រូវការ',
      'skill.p5': 'សហការឆ្លងក្រុម',
      'skill.p6': 'ទំនាក់ទំនងភាគីពាក់ព័ន្ធ',
      'skill.p7': 'ការសរសេរឯកសារបច្ចេកទេស',
      'skill.p8': 'ដំណើរការចេញផលិតផល',
      'level.advanced': 'កម្រិតខ្ពស់',
      'level.proficient': 'មានជំនាញ',
      'level.working': 'កំពុងប្រើ',
      'exp.employer': 'ក្រុមហ៊ុន Bill24',
      'exp.tenure': 'មករា ២០២៣ — បច្ចុប្បន្ន',
      'exp.r1.role': 'វិស្វកម្មផលិតផល — ផ្នែកទូទាត់',
      'exp.r1.dept': 'ដេប៉ាតឺម៉ង់វិស្វកម្មផលិតផល',
      'exp.r1.dates': 'វិច្ឆិកា ២០២៦ — បច្ចុប្បន្ន',
      'exp.r1.summary':
        'បានផ្លាស់ពីការគាំទ្រទៅផ្នែកផលិតផល ដើម្បីធ្វើការលើផ្នែកទូទាត់ ដោយឆ្លងកាត់ដំណើរការពេញលេញពីការស្វែងយល់ដល់ការចេញផ្សាយ និងការត្រួតពិនិត្យ។',
      'exp.r1.s1': 'ស្វែងយល់',
      'exp.r1.s1d': 'បញ្ហា · គោលដៅអាជីវកម្ម · អ្នកប្រើ',
      'exp.r1.s2': 'កំណត់',
      'exp.r1.s2d': 'វិសាលភាព · តម្រូវការ · backlog',
      'exp.r1.s3': 'រចនា',
      'exp.r1.s3d': 'ដំណើរអ្នកប្រើ · wireframe · prototype',
      'exp.r1.s4': 'សាងសង់',
      'exp.r1.s4d': 'ស្ថាបត្យកម្ម · កូដ · ការពិនិត្យ',
      'exp.r1.s5': 'ផ្ទៀងផ្ទាត់',
      'exp.r1.s5d': 'QA · regression · UAT',
      'exp.r1.s6': 'ចេញផ្សាយ',
      'exp.r1.s6d': 'deploy · smoke test · ត្រួតពិនិត្យ',
      'exp.r2.role': 'គាំទ្រកម្មវិធី',
      'exp.r2.dept': 'ដេប៉ាតឺម៉ង់ Frontier និងភាពស្មោះត្រង់អតិថិជន',
      'exp.r2.dates': 'មករា ២០២៣ — វិច្ឆិកា ២០២៦',
      'exp.r2.len': '៣ ឆ្នាំ ១០ ខែ',
      'about.i4': 'ធ្វើការ និងពិភាក្សាជាក្រុម',
      'about.i5': 'អានសៀវភៅ និងកាសែត',
      'about.langs': 'ភាសា',
      'lang.khmer': 'ខ្មែរ',
      'lang.english': 'អង់គ្លេស',
      'lang.native': 'ភាសាកំណើត',
      'lang.good': 'ល្អ',
      'edu.y1': '២០២០ — ២០២៤',
      'edu.y2': '២០២២',
      'edu.y3': '២០២៣',
      'edu.y4': '២០២០',
      'edu.y5': '២០១៧ — ២០២០',
      'edu.y6': '២០១៤ — ២០១៧',
      'edu.tag5': 'អនុវិទ្យាល័យ',
      'edu.tag6': 'អនុវិទ្យាល័យ',
      'edu.d5': 'សញ្ញាបត្រវិទ្យាល័យ ខេត្តកណ្តាល។',
      'edu.d6': 'សញ្ញាបត្រអនុវិទ្យាល័យ ខេត្តកណ្តាល។',
      'edu.certs': 'វិញ្ញាបនបត្រ',
      'cert.1': 'វគ្គ C/C++ / OOP និងគម្រោង',
      'cert.1y': '២០២១ · ETEC Center',
      'cert.2': 'វគ្គមូលដ្ឋាន (Foundation Year)',
      'cert.2y': '២០២០ — ២០២១ · RUPP',
      'cert.3': 'ការអប់រំទូទៅ — ថ្នាក់ទី១២',
      'cert.3y': '២០១៧ — ២០២០',
      'cert.4': 'សញ្ញាបត្រ — ថ្នាក់ទី៩',
      'cert.4y': '២០១៤ — ២០១៧',
      'exp.kicker': 'បទពិសោធន៍',
      'exp.title': 'កន្លែងដែលខ្ញុំ <span class="gradient-text">ធ្លាប់ធ្វើការ</span>',
      'exp.role': 'ផ្នែកទូទាត់ — វិស្វកម្មផលិតផល',
      'exp.company': 'ក្រុម Frontier',
      'exp.current': 'បច្ចុប្បន្ន',
      'exp.summary':
        'បួនឆ្នាំនៅដេប៉ាតឺម៉ង់ Frontier និងភាពស្មោះត្រង់អតិថិជន ដោយគ្របដណ្តប់លើការគាំទ្រកម្មវិធី ការផ្ទៀងផ្ទាត់ប្រតិបត្តិការ ការរួមបញ្ចូល Payment API និងការសម្របសម្រួលជាមួយដៃគូ B2B។',
      'exp.b1': 'គាំទ្រកម្មវិធី',
      'exp.b1i1': 'ពិនិត្យ និងប្រើប្រាស់កម្មវិធី និងប្រព័ន្ធ។',
      'exp.b1i2': 'ដោះស្រាយបញ្ហា និងគ្រប់គ្រងឧប្បត្តិហេតុ។',
      'exp.b1i3': 'បញ្ជូនបន្តទៅក្រុម UAT ឬហេដ្ឋារចនាសម្ព័ន្ធនៅពេលចាំបាច់។',
      'exp.b1i4': 'ដោះស្រាយបញ្ហាដែលកើតឡើងដដែលៗ ដើម្បីការពារកុំឲ្យកើតឡើងម្តងទៀត។',
      'exp.b2': 'ការផ្ទៀងផ្ទាត់ទិន្នន័យ',
      'exp.b2i1': 'ផ្ទៀងផ្ទាត់ទិន្នន័យប្រតិបត្តិការពីភាគីពាក់ព័ន្ធ។',
      'exp.b2i2': 'កំណត់ និងតាមដានភាពមិនស៊ីគ្នា។',
      'exp.b2i3': 'រៀបចំរបាយការណ៍ផ្ទៀងផ្ទាត់ប្រចាំថ្ងៃ។',
      'exp.b2i4': 'តាមដានប្រតិបត្តិការដែលមិនទាន់ដោះស្រាយរហូតដល់បានដោះស្រាយ។',
      'exp.b3': 'ការរួមបញ្ចូល Payment API',
      'exp.b3i1': 'ពិនិត្យលក្ខណៈបច្ចេកទេស API និងតម្រូវការបច្ចេកទេស។',
      'exp.b3i2': 'សាកល្បង API ដោយប្រើ Postman និងឧបករណ៍ផ្សេងៗ។',
      'exp.b3i3': 'ធ្វើ SIT/UAT និងធានាភាពរួចរាល់សម្រាប់ production។',
      'exp.b3i4': 'តាមដាន callback, timeout, សំណើស្ទួន និងស្ថានភាពទូទាត់។',
      'exp.b4': 'ដៃគូ B2B និងធនាគារ',
      'exp.b4i1': 'សម្របសម្រួលជាមួយធនាគារ អ្នកទូទាត់វិក្កយបត្រ និងពាណិជ្ជករ។',
      'exp.b4i2': 'តាមដានកិច្ចព្រមព្រៀង តម្រូវការសិទ្ធិចូលប្រើ និងដំណាក់កាលគម្រោង។',
      'exp.b4i3': 'រៀបចំបទបង្ហាញ កំណត់ហេតុការប្រជុំ និងអ៊ីមែលតាមដាន។',
      'exp.b4i4': 'គ្រប់គ្រងបញ្ហាបច្ចេកទេស និងអាជីវកម្ម។',
      'exp.b5': 'ភារកិច្ចផ្សេងទៀត',
      'exp.b5i1': 'រៀបចំ SOP និងឯកសារបច្ចេកទេស។',
      'exp.b5i2': 'ជួយពិនិត្យតម្រូវការ និងស្នើការកែលម្អប្រព័ន្ធ។',
      'exp.b5i3': 'សហការជាមួយ Product, Development, QA, Finance និង Operations។',
      'exp.b5i4': 'បន្តរៀន SQL automation, API testing និង product engineering។',

      /* education */
      'edu.kicker': 'ការអប់រំ',
      'edu.title': 'កន្លែងដែលខ្ញុំ <span class="gradient-text">បានរៀន</span>',
      'edu.tag1': 'សាកលវិទ្យាល័យ',
      'edu.tag2': 'ការបណ្តុះបណ្តាលវិជ្ជាជីវៈ',
      'edu.tag3': 'វគ្គសិក្សាអនឡាញ',
      'edu.tag4': 'ឆ្នាំ ២០២១',
      'edu.d1': 'បានបញ្ចប់ថ្នាក់បរិញ្ញាបត្រ ផ្នែកវិទ្យាសាស្ត្រកុំព្យូទ័រ (បច្ចេកវិទ្យាព័ត៌មាន)។',
      'edu.d2': 'បានបញ្ចប់ Visual Studio C# Programming Foundation និង OOP ជាមួយ Database។',
      'edu.d3': 'បានបញ្ចប់ភាសាគេហទំព័រមូលដ្ឋាន៖ HTML, CSS និង JavaScript។',
      'edu.d4': 'បានបញ្ចប់វគ្គសិក្សាភាសា C និង C++។',
      'edu.link1': 'មើល RUPP',
      'edu.link2': 'មើល Master IT',
      'edu.link3': 'មើល Reanmore',
      'edu.link4': 'មើល ETEC',
      'edu.artAlt': 'រូបភាពពន្យល់ពីការអប់រំ',

      /* contact */
      'contact.kicker': 'ទំនាក់ទំនង',
      'contact.title': 'តោះ <span class="gradient-text">ធ្វើការជាមួយគ្នា</span>',
      'contact.lead':
        'មានគម្រោង ការកម្មសិក្សា ឬសំណួរ? ផ្ញើសារមកខ្ញុំ — ជាធម្មតាខ្ញុំឆ្លើយតបក្នុងរយៈពេលមួយថ្ងៃ។',
      'contact.loc': 'រាជធានីភ្នំពេញ, កម្ពុជា',

      /* form */
      'form.name': 'ឈ្មោះរបស់អ្នក',
      'form.email': 'អ៊ីមែលរបស់អ្នក',
      'form.msg': 'សាររបស់អ្នក',
      'form.submit': 'ផ្ញើសារ',
      'form.sending': 'កំពុងផ្ញើ…',
      'form.mailtoNote': 'កម្មវិធីអ៊ីមែលរបស់អ្នកកំពុងបើក ជាមួយសារដែលរៀបចំរួច — សូមចុច ផ្ញើ។ ឬផ្ញើផ្ទាល់មក vannet.sony@gmail.com។',
      'form.sentSend': 'អរគុណ! សាររបស់អ្នកបានផ្ញើរួចហើយ — ជាធម្មតាខ្ញុំឆ្លើយតបក្នុងរយៈពេលមួយថ្ងៃ។',
      'form.failed': 'សូមអភ័យទោស សារមិនអាចផ្ញើបានទេ។ សូមផ្ញើអ៊ីមែលមក vannet.sony@gmail.com ជំនួសវិញ។',
      'err.name': 'សូមបញ្ចូលឈ្មោះរបស់អ្នក។',
      'err.email': 'សូមបញ្ចូលអ៊ីមែលឲ្យបានត្រឹមត្រូវ។',
      'err.msg': 'សូមបញ្ចូលសារ។',

      /* footer & controls */
      'footer.copy': '© {year} សូនី វ៉ាន់នេត — រក្សាសិទ្ធិគ្រប់យ៉ាង។',
      'footer.meta': 'រចនា និងបង្កើតនៅភ្នំពេញ ប្រទេសកម្ពុជា។ <i class="fas fa-heart"></i>',
      'aria.top': 'ត្រឡប់ទៅខាងលើ',
      'aria.lang': 'ប្តូរទៅភាសាអង់គ្លេស',
      'aria.themeLight': 'ប្តូរទៅផ្ទាំងភ្លឺ',
      'aria.themeDark': 'ប្តូរទៅផ្ទាំងងងឹត',
      'aria.menuOpen': 'បើកម៉ឺនុយ',
      'aria.menuClose': 'បិទម៉ឺនុយ',

      /* typed roles */
      heroRoles: [
        'វិស្វករផលិតផល និងការទូទាត់',
        'ការរួមបញ្ចូល Payment API',
        'គាំទ្រកម្មវិធី',
        'SQL និងការផ្ទៀងផ្ទាត់ទិន្នន័យ',
      ],
    },
  };

  const STORAGE_KEY = 'lang';
  const root = document.documentElement;
  const btn = document.getElementById('lang-toggle');

  const dictFor = (lang) => TRANSLATIONS[lang] || TRANSLATIONS.en;

  // expose for other modules (typed headline, form notes)
  window.CV_I18N = {
    get(lang) {
      return dictFor(lang === 'km' ? 'km' : 'en');
    },
    t(key, lang = root.lang) {
      return dictFor(lang === 'km' ? 'km' : 'en')[key] ?? TRANSLATIONS.en[key] ?? '';
    },
  };

  const interpolate = (value) =>
    typeof value === 'string' ? value.replace('{year}', String(new Date().getFullYear())) : value;

  const applyTexts = (lang) => {
    const dict = dictFor(lang);

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const value = dict[el.dataset.i18n];
      if (value == null) return;

      if (el.dataset.i18nHtml === 'true') el.innerHTML = interpolate(value);
      else el.textContent = interpolate(value);
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const value = dict[el.dataset.i18nAria];
      if (value) el.setAttribute('aria-label', interpolate(value));
    });

    document.querySelectorAll('[data-i18n-title]').forEach((el) => {
      const value = dict[el.dataset.i18nTitle];
      if (value) el.setAttribute('title', interpolate(value));
    });

    document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
      const value = dict[el.dataset.i18nAlt];
      if (value) el.setAttribute('alt', interpolate(value));
    });

    const title = dict['meta.title'];
    if (title) document.title = title;

    const desc = document.querySelector('meta[name="description"]');
    if (desc && dict['meta.desc']) desc.setAttribute('content', dict['meta.desc']);
  };

  const syncControlState = (lang) => {
    // The button shows the language you would switch TO, so it always reads
    // as the next action: EN page -> "ខ្មែរ", KH page -> "English".
    if (btn) {
      const label = dictFor(lang)['aria.lang'];
      btn.setAttribute('aria-label', label);
      btn.setAttribute('title', label);
      // data-show tells CSS which flag/name pair to reveal
      btn.dataset.show = lang === 'km' ? 'en' : 'km';
    }
  };

  let currentLang = 'en';

  const setLang = (lang, { persist = true, announce = true } = {}) => {
    currentLang = lang === 'km' ? 'km' : 'en';

    root.lang = currentLang;
    root.dataset.lang = currentLang;

    applyTexts(currentLang);
    syncControlState(currentLang);

    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, currentLang);
      } catch (_) {
        /* storage may be unavailable — language still applies for this visit */
      }
    }

    if (announce) {
      document.dispatchEvent(new CustomEvent('cv:langchange', { detail: { lang: currentLang } }));
    }
  };

  // initial language: stored choice, otherwise English
  let stored = null;
  try {
    stored = localStorage.getItem(STORAGE_KEY);
  } catch (_) {
    stored = null;
  }

  setLang(stored === 'km' ? 'km' : 'en', { persist: false, announce: false });

  btn?.addEventListener('click', () => {
    setLang(currentLang === 'km' ? 'en' : 'km');
  });
})();
