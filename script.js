const skills = [
  { title: 'PROGRAMMING & WEB', items: ['HTML', 'CSS', 'React.js', 'JavaScript', 'Python'] },
  { title: 'DATA & AI', items: ['Machine Learning', 'RAG', 'Data Visualization', 'Business Intelligence'] },
  { title: 'TOOLS', items: ['Git', 'GitHub', 'VS Code', 'MySQL Workbench', 'MongoDB Atlas', 'Power BI'] }
];

const projects = [
  {
    name: 'KalviAI', category: 'AI', color: '#2457E6',
    description: 'An AI-powered teaching platform for rural school teachers, combining context-aware learning with textbook question answering using retrieval-augmented generation (RAG).',
    details: ['Combines an Ollama language model with Whisper voice recognition.', 'Uses retrieval-augmented generation to answer questions from uploaded textbooks.'],
    technologies: ['Ollama', 'Whisper', 'RAG'],
    links: [{ label: 'TRY LIVE', type: 'Live Demo', href: 'https://kalvi-ai.vercel.app/' }]
  },
  {
    name: 'Prompt Analyzer', category: 'AI', color: '#FFD23F',
    description: 'A Python and NLP prompt-analysis tool built with FastAPI and Scikit-learn to assess clarity, relevance, completeness, and ambiguity, then provide actionable improvements.',
    details: ['Analyzes user prompts to identify unclear, incomplete, or ambiguous instructions.', 'Provides actionable feedback to improve prompt quality and help generate more relevant AI responses.'],
    technologies: ['Python', 'FastAPI', 'Scikit-learn', 'NLP']
  },
  {
    name: 'Accident Prediction with KNN', category: 'Data Science', color: '#E63B2E',
    description: 'A MATLAB data-science analysis of 2025 Indian road accident data, using preprocessing and a K-Nearest Neighbors (KNN) model to classify accident records.',
    details: ['Preprocessed accident data for analysis.', 'Applied KNN to classify accident data.'],
    technologies: ['MATLAB', 'KNN', 'Data preprocessing'],
    links: [{ label: 'LAB LOG', type: 'Lab Log', href: 'AI%20ROAD%20ACCIDENT%20DASHBOARD.pdf' }]
  },
  {
    name: 'Logistics Warehouse BI', category: 'Analytics', color: '#FFD23F',
    description: 'A MySQL logistics data warehouse built with ETL and dimensional modeling, paired with a Power BI dashboard for operational and business performance analysis.',
    details: ['Built a MySQL warehouse using ETL and dimensional modeling with fact and dimension tables.', 'Created a dashboard covering revenue, loads, trips, fuel, maintenance, customers, and operations.'],
    technologies: ['MySQL', 'ETL', 'Dimensional modeling', 'Power BI'],
    links: [{ label: 'FLEET HUD', type: 'Dashboard', href: 'https://app.powerbi.com/links/85AbcyC9A4?ctid=ca51afa4-43e6-4d01-9a9a-633374b0618e&pbi_source=linkShare' }]
  }
];

const chapters = [
  ['Sep 2023–Feb 2025', 'NCC Cadet', 'Completed the NCC B Certificate with an A grade. Attended the National-level Advanced Leadership Camp and won its public-speaking competition.'],
  ['Jun–Sep 2024', 'Bhumi Volship Leader', 'Volunteered on a youth-development initiative in Kondalampatti, Salem, supporting 25 Class 12 students with career planning, brainstorming, and information about bank-loan schemes and opportunities.'],
  ['2024–2026', 'Yi Yuva Co-Chair', 'Led the health vertical at the college chapter of Young Indians Yuva. Organized emergency-responder training for KSRCT class representatives, lab technicians, and KSREI drivers, and served on the organizing committee for the 2025 Erode City Yi Yuva Youth Parliament.'],
  ['Aug 2025–Jun 2026', 'Department Secretary', 'Served as secretary of the Zealous Information Technology Association. Organized workshops, alumni connections, and a decade meet, and helped coordinate curricular and extracurricular activities between students and the department.'],
  ['Present', 'Campus Ambassador · KSRCT', 'Promote campus activities, connect students with college resources, and help create opportunities for students to explore their interests.']
];
const chapterPhotos = {
  'NCC Cadet': [
    ['assets/ncc-camp-1-960.webp', 'NCC cadets at the Advanced Leadership Camp', 'Leadership Camp', 'assets/ncc-camp-1-960.webp 960w, assets/ncc-camp-1-1920.webp 1920w'],
    ['assets/ncc-camp-2-960.webp', 'NCC cadet group at camp', 'NCC Group', 'assets/ncc-camp-2-960.webp 960w, assets/ncc-camp-2-1920.webp 1920w']
  ],
  'Bhumi Volship Leader': [
    ['assets/bhumi-1.jpg', 'Bhumi volunteer supporting a youth development activity', 'Youth Development'],
    ['assets/bhumi-2.jpg', 'Bhumi volunteer activity with local students', 'Student Outreach']
  ],
  'Yi Yuva Co-Chair': [
    ['assets/yuva-1.jpg', 'Yi Yuva Co-Chair at a college event', 'Yi Yuva · 1'],
    ['assets/yuva-2.jpg', 'Yi Yuva Co-Chair at a college event', 'Yi Yuva · 2']
  ],
  'Department Secretary': [
    ['assets/secretary-1.jpg', 'Department Secretary at a college event', 'Department Secretary'],
    ['assets/secretary-2.jpg', 'Department Secretary at an association event', 'Association Event']
  ],
  'Campus Ambassador · KSRCT': [
    ['assets/ambassdor-1.jpg', 'KSRCT Campus Ambassador at a campus event', 'Campus Ambassador']
  ]
};

const awards = [
  ['2025', 'Best Innovative Idea', 'Recognized at the Xplore Eventure Hackathon hosted by SRM Institute of Science and Technology for an innovative project idea.'],
  ['EDII-TN Voucher-A', '₹3,00,000 Prototype Funding', 'Secured ₹3,00,000 through the Tamil Nadu Government’s EDII-TN Voucher-A to develop and scale a prototype for Ecometrisx Solutions.'],
  ['2025', 'Gold Medal in Public Speaking', 'Won the public-speaking competition at the National Cadet Corps Advanced Leadership Camp.'],
  ['2019 & 2025', 'A Grade — NCC A & B Certificates', 'Earned an A grade in the NCC A Certificate examination in 2019 and the NCC B Certificate examination in 2025.'],
  ['2025', 'Best Readers Club Member Award', 'Recognized by K. S. Rangasamy College of Technology for contributions to the Readers Club, including organizing more than 10 events and its signature “Marathon of Literary Voices.”']
];

const $ = (selector) => document.querySelector(selector);

$('#skillGrid').innerHTML = skills.map((group) => `
  <article class="panel card sk reveal">
    <h3>${group.title}</h3>
    <div class="skill-tags">${group.items.map((item) => `<span class="tag">${item}</span>`).join('')}</div>
  </article>`).join('');

$('#awardGrid').innerHTML = awards.map(([date, title, description]) => `
  <article class="panel award-card sk reveal">
    <small>${date}</small><h3>${title}</h3><p>${description}</p>
  </article>`).join('');

const categories = ['All', ...new Set(projects.map((project) => project.category))];
$('#tabs').innerHTML = categories.map((category, index) =>
  `<button class="tab ${index === 0 ? 'on' : ''}" type="button" data-category="${category}" aria-pressed="${index === 0}">${category}</button>`
).join('');

$('#projects').innerHTML = projects.map((project, index) => {
  const technologies = project.technologies.map((item) => `<span class="tag">${item}</span>`).join('');
  const actions = (project.links || []).map(({ label, type, href }) => {
    const external = /^https?:\/\//i.test(href);
    const safeHref = href.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
    const security = external ? ' target="_blank" rel="noopener noreferrer"' : '';
    return `<a class="proj-action" href="${safeHref}" aria-label="${type}: ${project.name}"${security}>${label} ↗</a>`;
  }).join('');
  return `
  <article class="panel proj sk reveal" data-index="${index}" data-category="${project.category}">
    <button class="proj-open" type="button" aria-label="View ${project.name} project details"><span class="sr-only">Open project details</span></button>
    <div class="art" style="background-color:${project.color};background-image:radial-gradient(rgba(0,0,0,.22) 2px,transparent 2.4px)">
      <em class="no">#${index + 1}</em><span>${project.name.slice(0, 2).toUpperCase()}!</span>
    </div>
    <div class="body"><h3>${project.name}</h3><p>${project.description}</p><div class="proj-meta"><div class="proj-tags">${technologies}</div><div class="proj-actions">${actions}</div></div></div>
  </article>`;
}).join('');
$('#strip').innerHTML = chapters.map(([date, title, description]) => {
  const photos = chapterPhotos[title];
  if (!photos) return `<article class="panel chap sk reveal"><small>${date}</small><h3>${title}</h3><p>${description}</p></article>`;
  const photoMarkup = photos.map(([src, alt, caption, srcset]) => `<figure><img src="${src}"${srcset ? ` srcset="${srcset}" sizes="(max-width: 640px) 92vw, (max-width: 900px) 46vw, 42vw"` : ''} alt="${alt}" loading="lazy" decoding="async"><figcaption>${caption}</figcaption></figure>`).join('');
  return `<article class="panel chap sk reveal chap-flippable">
    <div class="chap-copy"><small>${date}</small><h3>${title}</h3><p>${description}</p><button class="chap-photo-hint chap-photo-trigger" type="button" aria-label="Show ${title} photos" aria-expanded="false">Tap</button></div>
    <div class="chap-photo-side" aria-hidden="true"><h3>${title} · Photos</h3><div class="chap-photos ${photos.length === 1 ? 'single' : ''}">${photoMarkup}</div><button class="chap-back" type="button" tabindex="-1">BACK TO EXPERIENCE</button></div>
  </article>`;
}).join('');

$('#strip').addEventListener('click', (event) => {
  const trigger = event.target.closest('.chap-photo-trigger');
  const back = event.target.closest('.chap-back');
  if (!trigger && !back) return;
  const card = event.target.closest('.chap-flippable');
  const isOpening = Boolean(trigger);
  card.classList.toggle('flipped', isOpening);
  card.querySelector('.chap-photo-trigger').setAttribute('aria-expanded', String(isOpening));
  card.querySelector('.chap-photo-side').setAttribute('aria-hidden', String(!isOpening));
  card.querySelector('.chap-back').tabIndex = isOpening ? 0 : -1;
  if (isOpening) card.querySelector('.chap-back').focus();
  else card.querySelector('.chap-photo-trigger').focus();
});

$('#tabs').addEventListener('click', (event) => {
  const button = event.target.closest('.tab');
  if (!button) return;
  document.querySelectorAll('.tab').forEach((tab) => {
    const selected = tab === button;
    tab.classList.toggle('on', selected);
    tab.setAttribute('aria-pressed', String(selected));
  });
  document.querySelectorAll('.proj').forEach((project) => {
    project.classList.toggle('hide', button.dataset.category !== 'All' && project.dataset.category !== button.dataset.category);
  });
});

const dialog = $('#dlg');
$('#projects').addEventListener('click', (event) => {
  if (event.target.closest('.proj-action')) return;
  const card = event.target.closest('.proj');
  if (!card) return;
  const project = projects[Number(card.dataset.index)];
  $('#dh').style.background = project.color;
  $('#dt').textContent = project.name;
  $('#dc').innerHTML = `<p>${project.description}</p><ul>${project.details.map((detail) => `<li>${detail}</li>`).join('')}</ul>${project.technologies.map((item) => `<span class="tag">${item}</span>`).join('')}`;
  dialog.showModal();
});
$('#dx').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });

const burger = $('#burger');
const menu = $('#menu');
const closeMenu = () => {
  menu.classList.remove('open');
  burger.setAttribute('aria-expanded', 'false');
};
burger.addEventListener('click', () => {
  const opened = menu.classList.toggle('open');
  burger.setAttribute('aria-expanded', String(opened));
});
menu.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    closeMenu();
    burger.focus();
  }
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.classList.contains('open')) {
    closeMenu();
    burger.focus();
  }
});
const mobileNavigation = window.matchMedia('(max-width: 980px)');
mobileNavigation.addEventListener('change', (event) => { if (!event.matches) closeMenu(); });

document.querySelectorAll('.contact-reveal').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.contact-reveal.open').forEach((otherButton) => {
      if (otherButton === button) return;
      otherButton.classList.remove('open');
      otherButton.setAttribute('aria-expanded', 'false');
    });
    const isOpen = button.classList.toggle('open');
    button.setAttribute('aria-expanded', String(isOpen));
  });
});
document.addEventListener('click', (event) => {
  if (event.target.closest('.contact-reveal')) return;
  document.querySelectorAll('.contact-reveal.open').forEach((button) => {
    button.classList.remove('open');
    button.setAttribute('aria-expanded', 'false');
  });
});

const revealObserver = new IntersectionObserver((entries) => entries.forEach((entry) => {
  if (!entry.isIntersecting) return;
  entry.target.classList.add('in');
  revealObserver.unobserve(entry.target);
  entry.target.querySelectorAll('[data-n]').forEach((counter) => {
    const target = Number(counter.dataset.n);
    let value = 0;
    const timer = setInterval(() => {
      value = Math.min(target, value + Math.ceil(target / 30));
      counter.textContent = `${value}${counter.dataset.s || ''}`;
      if (value >= target) clearInterval(timer);
    }, 30);
  });
}), { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

const soundWords = ['POW!', 'ZAP!', 'BAM!', 'KAPOW!', 'BOOM!', 'WHAM!'];
const soundColors = ['#E63B2E', '#2457E6', '#FFD23F', '#fff'];
const cover = $('#cover');
let lastComicPop = 0;
const triggerComicEffect = (x, y) => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const effect = document.createElement('div');
  effect.className = 'fx';
  effect.setAttribute('aria-hidden', 'true');
  effect.textContent = soundWords[Math.random() * soundWords.length | 0];
  effect.style.left = `${x - 50}px`;
  effect.style.top = `${y - 30}px`;
  effect.style.color = soundColors[Math.random() * soundColors.length | 0];
  document.body.appendChild(effect);
  setTimeout(() => effect.remove(), 800);
};
document.addEventListener('pointerdown', (event) => {
  if (event.button !== 0) return;
  const now = Date.now();
  if (now - lastComicPop < 260) return;
  lastComicPop = now;
  triggerComicEffect(event.clientX, event.clientY);
});
cover.addEventListener('keydown', (event) => {
  if (event.key !== 'Enter' && event.key !== ' ') return;
  event.preventDefault();
  const bounds = cover.getBoundingClientRect();
  triggerComicEffect(bounds.left + bounds.width / 2, bounds.top + bounds.height / 2);
});

$('#form').addEventListener('submit', (event) => {
  event.preventDefault();
  if (!event.currentTarget.reportValidity()) return;
  const name = $('#fn').value.trim();
  const message = $('#fm').value.trim();
  const subject = encodeURIComponent(`Portfolio message from ${name}`);
  const body = encodeURIComponent(message);
  $('#msg').textContent = 'Opening your email app…';
  window.location.href = `mailto:aathavang1@gmail.com?subject=${subject}&body=${body}`;
});



const certificationCard = document.querySelector('.cert-stat');
const certificationFlip = certificationCard.querySelector('.cert-flip');
const certificationBack = certificationCard.querySelector('.cert-back');
const certificationLinks = certificationCard.querySelectorAll('.cert-drive, .cert-credly');
const certificationReturn = certificationCard.querySelector('.cert-return');
const setCertificationSide = (flipped) => {
  certificationCard.classList.toggle('flipped', flipped);
  certificationFlip.setAttribute('aria-expanded', String(flipped));
  certificationBack.setAttribute('aria-hidden', String(!flipped));
  certificationLinks.forEach((link) => { link.tabIndex = flipped ? 0 : -1; });
  certificationReturn.tabIndex = flipped ? 0 : -1;
};
certificationFlip.addEventListener('click', () => {
  setCertificationSide(true);
  certificationReturn.focus();
});
certificationReturn.addEventListener('click', () => {
  setCertificationSide(false);
  certificationFlip.focus();
});


const navLinks = [...document.querySelectorAll('nav li a')];
const navObserver = new IntersectionObserver((entries) => entries.forEach((entry) => {
  if (!entry.isIntersecting) return;
  navLinks.forEach((link) => {
    const current = link.getAttribute('href') === `#${entry.target.id}`;
    link.classList.toggle('on', current);
    if (current) link.setAttribute('aria-current', 'page'); else link.removeAttribute('aria-current');
  });
}), { rootMargin: '-35% 0px -55% 0px' });
document.querySelectorAll('header.hero[id], section[id]').forEach((section) => navObserver.observe(section));

