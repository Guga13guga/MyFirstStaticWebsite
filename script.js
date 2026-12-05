const THEME_COLORS = { light: '#f6f7fb', dark: '#101523' };

const TRANSLATIONS = {
  ka: {
    skip_link: 'შიგთავსზე გადასვლა',
    logo_text: 'ჩემი სივრცე',
    logo_aria: 'ჩემი სივრცე — მთავარი',
    nav_aria: 'მთავარი ნავიგაცია',
    footer_nav_aria: 'ქვედა ნავიგაცია',
    nav_home: 'მთავარი',
    nav_about: 'ჩემ შესახებ',
    nav_projects: 'პროექტები',
    nav_contact: 'კონტაქტი',
    theme_dark: 'მუქი თემა',
    theme_light: 'ნათელი თემა',
    menu_open: 'მენიუ',
    menu_close: 'დახურვა',
    lang_aria: 'ენის გადართვა',
    footer_tagline: 'პატარა ნაბიჯებით, დიდი იდეებისკენ.',
    footer_github: 'GitHub-ზე ნახვა',
    footer_rights: 'ჩემი სივრცე. ყველა უფლება დაცულია.',
    back_to_top_aria: 'გვერდის თავში ასვლა',

    index_meta_title: 'მთავარი — ჩემი სივრცე',
    index_meta_description: 'პირადი ვებ-პროექტი — სწავლა იდეიდან ცოცხალ ვებსაიტამდე.',
    index_hero_eyebrow: 'ჩემი პირველი ვებ-პორტფოლიო',
    index_hero_title_pre: 'იდეებიდან ',
    index_hero_title_gradient: 'ცოცხალ ვებსაიტებამდე.',
    index_hero_description: 'ეს სივრცე ჩემი სწავლისა და ცდის პროცესს აერთიანებს. აქ ნახავ, რას ვქმნი, რას ვსწავლობ და რა იდეები მოდის შემდეგ.',
    index_cta_projects: 'პროექტების ნახვა',
    index_cta_about: 'ჩემ შესახებ',
    index_skills_aria: 'გამოყენებული ტექნოლოგიები',
    index_stat_pages: 'გვერდი საიტზე',
    index_stat_tech: 'ძირითადი ტექნოლოგია',
    index_stat_opensource: 'ღია კოდი GitHub-ზე',
    index_code_h1: 'გამარჯობა!',
    index_code_green: 'ვქმნი',
    index_code_yellow: 'რაღაც ახალს',
    index_art_top: 'კრეატიულობა',
    index_art_bottom: 'კოდი + იდეები',
    index_section_eyebrow: 'დაათვალიერე',
    index_section_title: 'ყველაფერი ერთ პატარა სივრცეში.',
    index_section_desc: 'ეს ვებსაიტი მუდმივად იზრდება — ისევე, როგორც ჩემი ცოდნა.',
    index_feature1_kicker: 'ვინ ვარ',
    index_feature1_title: 'ჩემ შესახებ',
    index_feature1_desc: 'ჩემი სასწავლო გზა, ინტერესები და ის, რაც ახალი საიტის შექმნაში მომწონს.',
    index_feature1_link: 'გაიცანი',
    index_feature2_kicker: 'რას ვქმნი',
    index_feature2_title: 'პროექტები',
    index_feature2_desc: 'პატარა ვებ-ექსპერიმენტები და იდეები, რომლებსაც შემდეგ განვახორციელებ.',
    index_feature2_link: 'დაათვალიერე',
    index_feature3_kicker: 'მომწერე',
    index_feature3_title: 'კონტაქტი',
    index_feature3_desc: 'გაქვს იდეა ან რჩევა? ნახე პროექტის რეპოზიტორია და გამომეხმაურე.',
    index_feature3_link: 'დაკავშირება',
    index_callout_eyebrow: 'ყოველი დღე ახალი შესაძლებლობაა',
    index_callout_title: 'საუკეთესო სწავლა კეთებით იწყება.',
    index_callout_desc: 'ეს საიტიც ასე შეიქმნა — ერთი გვერდით დაიწყო და ახლა უკვე ახალ იდეებს მასპინძლობს.',
    index_callout_button: 'ჩემი ნამუშევრები',

    about_meta_title: 'ჩემ შესახებ — ჩემი სივრცე',
    about_meta_description: 'გაიგე მეტი ჩემი სასწავლო გზისა და ვებდეველოპმენტისადმი ინტერესის შესახებ.',
    about_intro_eyebrow: 'ჩემ შესახებ',
    about_intro_title: 'ჩემი გზა ვებდეველოპმენტში სულ უფრო საინტერესო ხდება.',
    about_intro_desc: 'ვებდეველოპმენტი ჩემთვის იდეების რეალობად ქცევის გზაა. ეს საიტი ჩემი პირველი ნაბიჯია — სივრცე, სადაც ვსწავლობ, ვცდი და ნელ-ნელა უკეთეს შედეგს ვქმნი.',
    about_panel_title: 'როგორ ვსწავლობ',
    about_panel_desc: 'ახალ რამეს ყველაზე კარგად მაშინ ვიგებ, როცა თავად ვქმნი. ამიტომ თითოეულ გვერდს ვიყენებ პრაქტიკისთვის: ვაწყობ სტრუქტურას, ვამატებ სტილს და შემდეგ პატარა ინტერაქციებსაც ვცდი.',
    about_step1_label: '01 · სტრუქტურა',
    about_step1_desc: 'HTML-ით შინაარსს ვალაგებ და გვერდს ყველასთვის გასაგებს ვხდი.',
    about_step2_label: '02 · ვიზუალი',
    about_step2_desc: 'CSS-ით ვქმნი ფერებს, განლაგებას და ტელეფონზე მორგებულ დიზაინს.',
    about_step3_label: '03 · ინტერაქცია',
    about_step3_desc: 'JavaScript-ით საიტს პატარა, სასარგებლო მოქმედებებს ვამატებ.',
    about_value1_title: 'ცნობისმოყვარეობა',
    about_value1_desc: 'ყოველი ახალი იდეა კარგი მიზეზია რაღაც ახლის საცდელად.',
    about_value2_title: 'მარტივი გადაწყვეტა',
    about_value2_desc: 'ვცდილობ, გვერდი იყოს სწრაფი, გასაგები და ზედმეტი სირთულის გარეშე.',
    about_value3_title: 'პროგრესი',
    about_value3_desc: 'პატარა გაუმჯობესებებიც წინ გადადგმული ნაბიჯია.',

    projects_meta_title: 'პროექტები — ჩემი სივრცე',
    projects_meta_description: 'ჩემი ვებ-პროექტები და შემდეგი სასწავლო იდეები.',
    projects_intro_eyebrow: 'პროექტები და ექსპერიმენტები',
    projects_intro_title: 'სწავლა პრაქტიკით უფრო საინტერესოა.',
    projects_intro_desc: 'აქ ვაგროვებ იმ ვებ-იდეებს, რომლებზეც ვმუშაობ. ზოგი უკვე მზადაა, ზოგი კი შემდეგი პატარა გამოწვევაა.',
    projects_card1_tag: 'გამოქვეყნებულია',
    projects_card1_title: 'ჩემი პირველი ვებსაიტი',
    projects_card1_desc: 'მრავალგვერდიანი სტატიკური პორტფოლიო, რომელიც HTML, CSS და JavaScript-ით შეიქმნა. დიზაინი მობილურზეც კარგად მუშაობს და მუქი თემაც აქვს.',
    projects_card1_link1: 'საიტის ნახვა',
    projects_card1_link2: 'კოდი',
    projects_card2_tag: 'შემდეგი იდეა',
    projects_card2_title: 'ინტერაქტიული კალკულატორი',
    projects_card2_desc: 'მცირე JavaScript პროექტი, რომლითაც მოვლენების დამუშავებასა და შეყვანის კონტროლს შევისწავლი.',
    projects_card_status: 'გეგმაშია',
    projects_card3_tag: 'შემდეგი იდეა',
    projects_card3_title: 'სწავლის ჩანაწერები',
    projects_card3_desc: 'მარტივი გვერდი მოკლე ჩანაწერებისთვის, სასარგებლო ბმულებისა და ახალი აღმოჩენებისთვის.',

    contact_meta_title: 'კონტაქტი — ჩემი სივრცე',
    contact_meta_description: 'დაუკავშირდი პროექტის ავტორს GitHub-ის საშუალებით.',
    contact_intro_eyebrow: 'კონტაქტი',
    contact_intro_title: 'იდეა გაქვს? გავაგრძელოთ საუბარი.',
    contact_intro_desc: 'რჩევა, გამოხმაურება თუ ახალი იდეა — შეგიძლია პროექტის გვერდზე მომწერო ან კოდი დაათვალიერო.',
    contact_panel_title: 'მოდი, დავუკავშირდეთ',
    contact_panel_desc1: 'ეს ვებსაიტი მუდმივად ვითარდება. შენი გამოხმაურება დამეხმარება, შემდეგი ვერსია კიდევ უკეთესი გავხადო.',
    contact_panel_desc2: 'პროექტის GitHub გვერდზე შეგიძლია გახსნა issue, გააზიარო იდეა ან უბრალოდ ნახო, როგორ არის საიტი აწყობილი.',
    contact_actions_label: 'იპოვე პროექტი GitHub-ზე',
    contact_repo_button: 'გახსენი რეპოზიტორია',
    contact_copy_button: 'საიტის მისამართის კოპირება',
    contact_copy_success: 'მისამართი დაკოპირდა!',
    contact_copy_fail: 'კოპირება ვერ მოხერხდა — მისამართი ხელით მონიშნე.',

    notfound_meta_title: '404 — გვერდი ვერ მოიძებნა',
    notfound_meta_description: 'გვერდი ვერ მოიძებნა — დაბრუნდი მთავარ გვერდზე.',
    notfound_title: 'ეს გვერდი ვერ მოიძებნა.',
    notfound_desc: 'შეიძლება მისამართი შეიცვალა ან აკრეფისას შეცდომა მოხდა. დაბრუნდი მთავარ გვერდზე და იქიდან განაგრძე ნავიგაცია.',
    notfound_button: 'მთავარ გვერდზე დაბრუნება'
  },
  en: {
    skip_link: 'Skip to content',
    logo_text: 'My Space',
    logo_aria: 'My Space — Home',
    nav_aria: 'Main navigation',
    footer_nav_aria: 'Footer navigation',
    nav_home: 'Home',
    nav_about: 'About',
    nav_projects: 'Projects',
    nav_contact: 'Contact',
    theme_dark: 'Dark theme',
    theme_light: 'Light theme',
    menu_open: 'Menu',
    menu_close: 'Close',
    lang_aria: 'Switch language',
    footer_tagline: 'Small steps, toward big ideas.',
    footer_github: 'View on GitHub',
    footer_rights: 'My Space. All rights reserved.',
    back_to_top_aria: 'Back to top',

    index_meta_title: 'Home — My Space',
    index_meta_description: 'A personal web project — learning from an idea to a live website.',
    index_hero_eyebrow: 'My first web portfolio',
    index_hero_title_pre: 'From ideas ',
    index_hero_title_gradient: 'to live websites.',
    index_hero_description: 'This space brings together my learning and experimenting process. Here you can see what I build, what I learn, and what ideas come next.',
    index_cta_projects: 'View projects',
    index_cta_about: 'About me',
    index_skills_aria: 'Technologies used',
    index_stat_pages: 'pages on the site',
    index_stat_tech: 'core technologies',
    index_stat_opensource: 'open source on GitHub',
    index_code_h1: 'Hello!',
    index_code_green: 'building',
    index_code_yellow: 'something new',
    index_art_top: 'Creativity',
    index_art_bottom: 'Code + ideas',
    index_section_eyebrow: 'Explore',
    index_section_title: 'Everything in one small space.',
    index_section_desc: 'This website keeps growing — just like my knowledge.',
    index_feature1_kicker: 'Who I am',
    index_feature1_title: 'About me',
    index_feature1_desc: 'My learning path, interests, and what I enjoy about building new sites.',
    index_feature1_link: 'Get to know me',
    index_feature2_kicker: 'What I build',
    index_feature2_title: 'Projects',
    index_feature2_desc: 'Small web experiments and ideas that I plan to bring to life next.',
    index_feature2_link: 'Explore',
    index_feature3_kicker: 'Write to me',
    index_feature3_title: 'Contact',
    index_feature3_desc: 'Have an idea or a tip? Check out the project repository and reach out.',
    index_feature3_link: 'Get in touch',
    index_callout_eyebrow: 'Every day is a new opportunity',
    index_callout_title: 'The best learning starts by doing.',
    index_callout_desc: 'This site was built the same way — it started as one page and now hosts new ideas.',
    index_callout_button: 'My work',

    about_meta_title: 'About — My Space',
    about_meta_description: 'Learn more about my learning path and interest in web development.',
    about_intro_eyebrow: 'About me',
    about_intro_title: 'My path into web development keeps getting more interesting.',
    about_intro_desc: 'Web development, for me, is a way to turn ideas into reality. This site is my first step — a space where I learn, experiment, and gradually create better results.',
    about_panel_title: 'How I learn',
    about_panel_desc: 'I understand new things best when I build them myself. That is why I use every page as practice: I put together the structure, add style, and then try out small interactions too.',
    about_step1_label: '01 · Structure',
    about_step1_desc: 'I organize content with HTML and make the page understandable for everyone.',
    about_step2_label: '02 · Visuals',
    about_step2_desc: 'I create colors, layout, and a design adapted for phones with CSS.',
    about_step3_label: '03 · Interaction',
    about_step3_desc: 'I add small, useful actions to the site with JavaScript.',
    about_value1_title: 'Curiosity',
    about_value1_desc: 'Every new idea is a good reason to try something new.',
    about_value2_title: 'Simple solutions',
    about_value2_desc: 'I try to keep pages fast, clear, and free of unnecessary complexity.',
    about_value3_title: 'Progress',
    about_value3_desc: 'Even small improvements are a step forward.',

    projects_meta_title: 'Projects — My Space',
    projects_meta_description: 'My web projects and upcoming learning ideas.',
    projects_intro_eyebrow: 'Projects and experiments',
    projects_intro_title: 'Learning by doing is more interesting.',
    projects_intro_desc: 'Here I gather the web ideas I am working on. Some are already ready, others are the next small challenge.',
    projects_card1_tag: 'Published',
    projects_card1_title: 'My first website',
    projects_card1_desc: 'A multi-page static portfolio built with HTML, CSS and JavaScript. The design works well on mobile and has a dark theme too.',
    projects_card1_link1: 'View site',
    projects_card1_link2: 'Code',
    projects_card2_tag: 'Next idea',
    projects_card2_title: 'Interactive calculator',
    projects_card2_desc: 'A small JavaScript project to learn event handling and input control.',
    projects_card_status: 'Planned',
    projects_card3_tag: 'Next idea',
    projects_card3_title: 'Learning notes',
    projects_card3_desc: 'A simple page for short notes, useful links, and new discoveries.',

    contact_meta_title: 'Contact — My Space',
    contact_meta_description: 'Get in touch with the project author through GitHub.',
    contact_intro_eyebrow: 'Contact',
    contact_intro_title: 'Have an idea? Let\u2019s keep talking.',
    contact_intro_desc: 'A tip, feedback, or a new idea — you can write on the project page or check out the code.',
    contact_panel_title: 'Let\u2019s get in touch',
    contact_panel_desc1: 'This website is constantly evolving. Your feedback helps me make the next version even better.',
    contact_panel_desc2: 'On the project\u2019s GitHub page you can open an issue, share an idea, or just see how the site is put together.',
    contact_actions_label: 'Find the project on GitHub',
    contact_repo_button: 'Open the repository',
    contact_copy_button: 'Copy site address',
    contact_copy_success: 'Address copied!',
    contact_copy_fail: 'Copy failed — please select the address manually.',

    notfound_meta_title: '404 — Page not found',
    notfound_meta_description: 'Page not found — return to the home page.',
    notfound_title: 'This page could not be found.',
    notfound_desc: 'The address may have changed or there was a typo. Return to the home page and continue navigating from there.',
    notfound_button: 'Back to home page'
  }
};

function currentTheme() {
  return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
}

function currentLang() {
  return document.documentElement.getAttribute('lang') === 'en' ? 'en' : 'ka';
}

const themeToggle = document.getElementById('theme-toggle');
const themeColorMeta = document.querySelector('meta[name="theme-color"]');
const langToggle = document.getElementById('lang-toggle');
const menuToggle = document.querySelector('.menu-toggle');
const menuLabel = document.querySelector('.menu-label');

function updateThemeToggleText() {
  if (!themeToggle) {
    return;
  }
  const dict = TRANSLATIONS[currentLang()];
  const theme = currentTheme();
  themeToggle.setAttribute('aria-pressed', String(theme === 'dark'));
  themeToggle.textContent = theme === 'dark' ? dict.theme_light : dict.theme_dark;
}

function updateMenuToggleText() {
  if (!menuLabel || !menuToggle) {
    return;
  }
  const dict = TRANSLATIONS[currentLang()];
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuLabel.textContent = isOpen ? dict.menu_close : dict.menu_open;
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  updateThemeToggleText();
  if (themeColorMeta) {
    themeColorMeta.setAttribute('content', THEME_COLORS[theme]);
  }
}

function applyLang(lang) {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.ka;
  document.documentElement.setAttribute('lang', lang);

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
    el.getAttribute('data-i18n-attr').split(';').forEach((pair) => {
      const [attr, key] = pair.split(':');
      if (attr && key && dict[key] !== undefined) {
        el.setAttribute(attr, dict[key]);
      }
    });
  });

  if (langToggle) {
    langToggle.textContent = lang === 'ka' ? 'EN' : 'ქართ';
    langToggle.setAttribute('aria-pressed', String(lang === 'en'));
    langToggle.setAttribute('aria-label', dict.lang_aria);
  }

  updateThemeToggleText();
  updateMenuToggleText();
}

applyTheme(currentTheme());
applyLang(currentLang());

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const nextTheme = currentTheme() === 'dark' ? 'light' : 'dark';
    localStorage.setItem('theme', nextTheme);
    applyTheme(nextTheme);
  });
}

if (langToggle) {
  langToggle.addEventListener('click', () => {
    const nextLang = currentLang() === 'ka' ? 'en' : 'ka';
    localStorage.setItem('lang', nextLang);
    applyLang(nextLang);
  });
}

const siteNav = document.querySelector('.site-nav');

if (menuToggle && siteNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    siteNav.classList.toggle('is-open', !isOpen);
    updateMenuToggleText();
  });

  siteNav.addEventListener('click', (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      siteNav.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
      updateMenuToggleText();
    }
  });
}

const copyButton = document.querySelector('[data-copy-site]');

if (copyButton) {
  const copyStatus = document.querySelector('.copy-status');

  copyButton.addEventListener('click', async () => {
    const dict = TRANSLATIONS[currentLang()];
    try {
      await navigator.clipboard.writeText(window.location.origin + window.location.pathname.replace(/[^/]*$/, ''));
      copyStatus.textContent = dict.contact_copy_success;
    } catch (error) {
      copyStatus.textContent = dict.contact_copy_fail;
    }
  });
}

const revealTargets = document.querySelectorAll('.reveal');

if (revealTargets.length) {
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );
    revealTargets.forEach((target) => revealObserver.observe(target));
  } else {
    revealTargets.forEach((target) => target.classList.add('is-visible'));
  }
}

const backToTop = document.querySelector('.back-to-top');

if (backToTop) {
  const toggleBackToTop = () => {
    backToTop.classList.toggle('is-visible', window.scrollY > 480);
  };
  toggleBackToTop();
  window.addEventListener('scroll', toggleBackToTop, { passive: true });
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

const currentYearEl = document.getElementById('current-year');

if (currentYearEl) {
  currentYearEl.textContent = String(new Date().getFullYear());
}
