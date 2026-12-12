'use client';

import { useEffect, useState } from 'react';
import {
  ArrowDown, ArrowRight, ArrowUpRight, BrainCircuit, BriefcaseBusiness, Code2,
  GraduationCap, Languages, Linkedin, Github, Mail, Menu, Moon, Sun, X,
  Lightbulb, Network, ScanFace, Video, BookOpen, Sparkles
} from 'lucide-react';

type Language = 'en' | 'ar';
type Theme = 'dark' | 'light';

const copy = {
  en: {
    nav: ['About', 'Experience', 'Projects', 'Education', 'Teaching'],
    eyebrow: 'TECHNOLOGY · LEADERSHIP · EDUCATION',
    titleA: 'Building technology.', titleB: 'Shaping minds.',
    intro: 'I am Mohamed Elmohamady — a technology leader, software engineer, and educator interested in building useful products and helping people develop the mindset to engineer them.',
    viewWork: 'Explore my work', contact: 'Get in touch', scroll: 'Scroll to explore',
    aboutLabel: 'A little about me', aboutTitle: 'Where engineering meets curiosity.',
    about: 'My work sits at the intersection of software engineering, artificial intelligence, and education. I enjoy turning complex ideas into practical systems, learning across disciplines, and helping aspiring developers build strong foundations — not just learn syntax.',
    focus: 'What I focus on', focusItems: [
      ['Software engineering', 'Designing and building practical software systems.'],
      ['AI & computer vision', 'Exploring visual intelligence and applied AI solutions.'],
      ['Technology education', 'Building programming foundations and an engineering mindset.']
    ],
    experienceLabel: 'Professional journey', experienceTitle: 'Experience built through practice.',
    roles: [
      ['CTO', 'OreelOreel', 'Nov 2026 — Present', 'Technology leadership and technical direction in a growing company.'],
      ['Course Instructor', 'Black Horse Courses', 'Sep 2025 — Oct 2026', 'Delivered programming, Python, and AI training with a focus on fundamentals, problem-solving, and computational thinking.'],
      ['Technology Educator', 'Lecturing & Technical Training', 'Ongoing', 'Teaching technical concepts and helping learners connect knowledge with practical problem-solving.']
    ],
    projectsLabel: 'Selected work', projectsTitle: 'Turning ideas into working systems.',
    projects: [
      ['VistaTrack AI', 'Computer Vision · Backend', 'An AI-powered factory monitoring project built around real-time video streams, object detection and tracking, heatmaps, and a FastAPI backend.', 'Python', 'YOLOv8', 'FastAPI'],
      ['Attendix', 'Academic Project · Computer Vision', 'A university attendance concept using face recognition and computer vision, designed to support attendance workflows and reporting.', 'Python', 'InsightFace', 'FastAPI']
    ],
    educationLabel: 'Academic background', educationTitle: 'Learning is part of the work.',
    education: [
      ['Postgraduate Diploma in Computer Science', 'Faculty of Graduate Studies for Statistical Research · Cairo University', 'In progress', 'Strengthening my academic foundations in computer science, software engineering, algorithms, and artificial intelligence. My academic interests include Artificial Intelligence, Computer Vision, and emerging technologies, with a long-term ambition to pursue advanced postgraduate research and contribute to technological innovation.'],
      ['Bachelor’s degree in Information Systems', 'Undergraduate studies', 'Completed']
    ],
    teachingLabel: 'Teaching philosophy', teachingTitle: 'Don’t just teach people to code. Help them learn to think.',
    teaching: 'I believe strong developers are built on more than programming languages. They need logical reasoning, problem-solving, technical awareness, curiosity, and the confidence to approach unfamiliar challenges. My goal is to help learners become independent thinkers who can keep learning long after a course ends.',
    teachingPill: 'Fundamentals first. Mindset always.',
    contactLabel: 'Let’s connect', contactTitle: 'Have an idea worth building?',
    contactText: 'I’m always interested in thoughtful conversations, meaningful collaborations, and opportunities to build useful technology.',
    footer: 'Building technology. Shaping minds.', rights: 'All rights reserved.',
    linkedin: 'LinkedIn', github: 'GitHub', email: 'Email', currently: 'Currently', based: 'Based in Egypt'
  },
  ar: {
    nav: ['نبذة عني', 'الخبرات', 'المشاريع', 'التعليم', 'التدريس'],
    eyebrow: 'التكنولوجيا · القيادة · التعليم',
    titleA: 'نبني التكنولوجيا.', titleB: 'ونصنع العقول.',
    intro: 'أنا محمد المحمدي — قائد تقني ومهندس برمجيات ومُعلّم، مهتم ببناء منتجات مفيدة ومساعدة الآخرين على اكتساب عقلية المهندس القادر على بنائها.',
    viewWork: 'استكشف أعمالي', contact: 'تواصل معي', scroll: 'اكتشف المزيد',
    aboutLabel: 'نبذة عني', aboutTitle: 'حيث تلتقي الهندسة بحب الاستكشاف.',
    about: 'أعمل عند تقاطع هندسة البرمجيات والذكاء الاصطناعي والتعليم. أستمتع بتحويل الأفكار المعقدة إلى أنظمة عملية، والتعلم عبر مجالات مختلفة، ومساعدة المطورين في بداية طريقهم على بناء أساس قوي، وليس مجرد تعلم كتابة الأكواد.',
    focus: 'مجالات تركيزي', focusItems: [
      ['هندسة البرمجيات', 'تصميم وبناء أنظمة برمجية عملية.'],
      ['الذكاء الاصطناعي والرؤية الحاسوبية', 'استكشاف الذكاء البصري وتطبيقات الذكاء الاصطناعي.'],
      ['التعليم التقني', 'تأسيس المبرمجين وبناء عقلية التفكير الهندسي.']
    ],
    experienceLabel: 'المسيرة المهنية', experienceTitle: 'خبرة تُبنى بالممارسة.',
    roles: [
      ['مدير التكنولوجيا CTO', 'OreelOreel', 'نوفمبر 2026 — الآن', 'القيادة التقنية وتحديد التوجه الهندسي داخل شركة في مرحلة النمو.'],
      ['محاضر دورات', 'Black Horse Courses', 'سبتمبر 2025 — أكتوبر 2026', 'تدريس البرمجة وPython والذكاء الاصطناعي مع التركيز على الأساسيات وحل المشكلات والتفكير الحاسوبي.'],
      ['مُعلّم تقني', 'المحاضرات والتدريب التقني', 'مستمر', 'شرح المفاهيم التقنية ومساعدة المتعلمين على ربط المعرفة بالتطبيق العملي وحل المشكلات.']
    ],
    projectsLabel: 'أعمال مختارة', projectsTitle: 'نحوّل الأفكار إلى أنظمة تعمل.',
    projects: [
      ['VistaTrack AI', 'الرؤية الحاسوبية · Backend', 'مشروع لمراقبة بيئات المصانع باستخدام بث الفيديو المباشر واكتشاف الأشخاص وتتبعهم وإنشاء الخرائط الحرارية، مع Backend مبني باستخدام FastAPI.', 'Python', 'YOLOv8', 'FastAPI'],
      ['Attendix', 'مشروع أكاديمي · رؤية حاسوبية', 'نظام مقترح لإدارة الحضور الجامعي باستخدام التعرف على الوجوه والرؤية الحاسوبية لدعم تسجيل الحضور وإعداد التقارير.', 'Python', 'InsightFace', 'FastAPI']
    ],
    educationLabel: 'الخلفية الأكاديمية', educationTitle: 'التعلّم جزء من الرحلة.',
    education: [
      ['دبلوم الدراسات العليا في علوم الحاسب', 'كلية الدراسات العليا للبحوث الإحصائية · جامعة القاهرة', 'قيد الدراسة', 'أعمل على تعزيز أساسي الأكاديمي في علوم الحاسب وهندسة البرمجيات والخوارزميات والذكاء الاصطناعي. تشمل اهتماماتي الأكاديمية الذكاء الاصطناعي والرؤية الحاسوبية والتقنيات الناشئة، وطموحي على المدى الطويل هو مواصلة البحث العلمي في الدراسات العليا والمساهمة في الابتكار التقني.'],
      ['بكالوريوس نظم المعلومات', 'مرحلة الدراسة الجامعية', 'مكتمل']
    ],
    teachingLabel: 'فلسفتي في التعليم', teachingTitle: 'مش بس نعلّم الناس تكتب كود. نساعدهم يتعلموا يفكروا.',
    teaching: 'المبرمج القوي بيتأسس على أكثر من مجرد لغة برمجة. هو محتاج منطق، وقدرة على حل المشكلات، ووعي تقني، وفضول معرفي، وثقة في التعامل مع التحديات الجديدة. هدفي أساعد المتعلمين يبقوا مفكرين مستقلين قادرين على مواصلة التعلم حتى بعد انتهاء أي كورس.',
    teachingPill: 'الأساس أولًا. والعقلية دائمًا.',
    contactLabel: 'خلينا نتواصل', contactTitle: 'عندك فكرة تستحق التنفيذ؟',
    contactText: 'يسعدني دائمًا خوض نقاشات مفيدة، والتعاون في مشاريع لها قيمة، والمشاركة في بناء تكنولوجيا عملية.',
    footer: 'نبني التكنولوجيا. ونصنع العقول.', rights: 'جميع الحقوق محفوظة.',
    linkedin: 'LinkedIn', github: 'GitHub', email: 'البريد الإلكتروني', currently: 'حاليًا', based: 'مصر'
  }
};

const icons = [Code2, BrainCircuit, Lightbulb];

export default function Home() {
  const [language, setLanguage] = useState<Language>('en');
  const [theme, setTheme] = useState<Theme>('dark');
  const [menuOpen, setMenuOpen] = useState(false);
  const t = copy[language];
  const isArabic = language === 'ar';

  useEffect(() => {
    const savedTheme = localStorage.getItem('me-theme') as Theme | null;
    const savedLanguage = localStorage.getItem('me-language') as Language | null;
    if (savedTheme === 'dark' || savedTheme === 'light') setTheme(savedTheme);
    if (savedLanguage === 'en' || savedLanguage === 'ar') setLanguage(savedLanguage);
  }, []);
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = isArabic ? 'rtl' : 'ltr';
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('me-theme', theme);
    localStorage.setItem('me-language', language);
  }, [theme, language, isArabic]);

  const navIds = ['about', 'experience', 'projects', 'education', 'teaching'];
  const socialLinks = [
    { href: 'https://www.linkedin.com/in/mohamedmohamady3/', label: t.linkedin, icon: Linkedin },
    { href: 'https://github.com/mohamedmohamady188-rgb', label: t.github, icon: Github }
  ];

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Mohamed Elmohamady home">ME<span>.</span></a>
        <nav className={`nav-links ${menuOpen ? 'open' : ''}`} aria-label="Main navigation">
          {t.nav.map((item, i) => <a key={navIds[i]} href={`#${navIds[i]}`} onClick={() => setMenuOpen(false)}>{item}</a>)}
        </nav>
        <div className="header-actions">
          <button className="icon-button" aria-label="Toggle language" onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}><Languages size={18}/><span>{language === 'en' ? 'عربي' : 'EN'}</span></button>
          <button className="icon-button theme-button" aria-label="Toggle theme" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>{theme === 'dark' ? <Sun size={18}/> : <Moon size={18}/>}</button>
          <button className="icon-button mobile-menu" aria-label="Toggle menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={20}/> : <Menu size={20}/>}</button>
        </div>
      </header>

      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot"/>{t.eyebrow}</div>
          <h1>{t.titleA}<br/><span>{t.titleB}</span></h1>
          <p className="hero-intro">{t.intro}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">{t.viewWork}<ArrowUpRight size={17}/></a>
            <a className="button button-quiet" href="#contact">{t.contact}<ArrowRight size={17}/></a>
          </div>
          <div className="hero-meta"><span><span className="tiny-dot"/>{t.based}</span><span>·</span><span>Mohamed Elmohamady · محمد المحمدي</span></div>
        </div>
        <div className="hero-visual">
          <div className="visual-grid"/>
          <div className="portrait-frame">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="portrait-photo" src="/portrait.jpg" alt="Mohamed Elmohamady — محمد المحمدي" width={800} height={1067} fetchPriority="high"/>
            <div className="portrait-corner corner-tl"/><div className="portrait-corner corner-br"/>
          </div>
          <div className="floating-card card-top"><Sparkles size={15}/><span>Build with purpose</span></div>
          <div className="floating-card card-bottom"><span className="mini-bars"><i/><i/><i/><i/></span><span>Engineer · Lead · Teach</span></div>
          <div className="visual-index">01 / 06</div>
        </div>
        <a className="scroll-cue" href="#about"><span>{t.scroll}</span><ArrowDown size={15}/></a>
      </section>

      <section className="section section-wrap" id="about">
        <div className="section-heading"><span className="section-kicker">01 / {t.aboutLabel}</span><span className="heading-line"/></div>
        <div className="about-layout">
          <h2>{t.aboutTitle}</h2>
          <div className="about-content"><p className="large-copy">{t.about}</p><div className="focus-grid"><h3>{t.focus}</h3>{t.focusItems.map((item, i) => { const Icon = icons[i]; return <div className="focus-item" key={item[0]}><div className="focus-icon"><Icon size={19}/></div><div><h4>{item[0]}</h4><p>{item[1]}</p></div></div>; })}</div></div>
        </div>
      </section>

      <section className="section section-wrap" id="experience">
        <div className="section-heading"><span className="section-kicker">02 / {t.experienceLabel}</span><span className="heading-line"/></div>
        <div className="section-title-row"><h2>{t.experienceTitle}</h2><BriefcaseBusiness className="section-mark" size={28}/></div>
        <div className="timeline">{t.roles.map((role, i) => <article className="timeline-item" key={role[1]}><div className="timeline-marker">0{i + 1}</div><div className="timeline-main"><div className="timeline-top"><div><h3>{role[0]}</h3><p className="company">{role[1]}</p></div><span className="date-label">{role[2]}</span></div><p className="body-copy">{role[3]}</p></div></article>)}</div>
      </section>

      <section className="section section-wrap" id="projects">
        <div className="section-heading"><span className="section-kicker">03 / {t.projectsLabel}</span><span className="heading-line"/></div>
        <div className="section-title-row"><h2>{t.projectsTitle}</h2><Code2 className="section-mark" size={28}/></div>
        <div className="project-grid">{t.projects.map((project, i) => <article className="project-card" key={project[0]}><div className={`project-art project-art-${i + 1}`}><div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/>{i === 0 ? <Video size={48}/> : <ScanFace size={48}/>}<span className="art-number">0{i + 1}</span></div><div className="project-content"><span className="project-type">{project[1]}</span><h3>{project[0]}</h3><p>{project[2]}</p><div className="tag-list">{project.slice(3).map(tag => <span key={tag}>{tag}</span>)}</div></div></article>)}</div>
      </section>

      <section className="section section-wrap" id="education">
        <div className="section-heading"><span className="section-kicker">04 / {t.educationLabel}</span><span className="heading-line"/></div>
        <div className="section-title-row"><h2>{t.educationTitle}</h2><GraduationCap className="section-mark" size={30}/></div>
        <div className="education-list">{t.education.map((item, i) => <article className="education-item" key={item[0]}><div className="education-icon"><GraduationCap size={21}/></div><div className="education-copy"><h3>{item[0]}</h3><p>{item[1]}</p>{item[3] && <p className="education-desc">{item[3]}</p>}</div><span className="education-status">{item[2]}</span></article>)}</div>
      </section>

      <section className="teaching-section" id="teaching"><div className="section-wrap teaching-inner"><div className="section-heading"><span className="section-kicker">05 / {t.teachingLabel}</span><span className="heading-line"/></div><div className="teaching-content"><div className="quote-mark">“</div><h2>{t.teachingTitle}</h2><p>{t.teaching}</p><div className="teaching-pill"><BookOpen size={16}/>{t.teachingPill}</div></div><Network className="teaching-watermark" size={210}/></div></section>

      <section className="contact-section section-wrap" id="contact"><div className="contact-panel"><div className="contact-orb"/><div className="section-kicker">06 / {t.contactLabel}</div><h2>{t.contactTitle}</h2><p>{t.contactText}</p><div className="contact-actions"><a className="button button-primary" href="https://www.linkedin.com/in/mohamedmohamady3/" target="_blank" rel="noreferrer">{t.linkedin}<ArrowUpRight size={17}/></a><a className="button button-outline" href="https://github.com/mohamedmohamady188-rgb" target="_blank" rel="noreferrer">{t.github}<ArrowUpRight size={17}/></a></div></div></section>

      <footer className="footer section-wrap"><a className="brand" href="#home">ME<span>.</span></a><p>{t.footer}</p><div className="footer-links">{socialLinks.map(({href, label, icon: Icon}) => <a href={href} key={label} target="_blank" rel="noreferrer" aria-label={label}><Icon size={17}/></a>)}</div><span className="copyright">© {new Date().getFullYear()} Mohamed Elmohamady. {t.rights}</span></footer>
    </main>
  );
}
