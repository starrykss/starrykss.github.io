import { techStackItems, toolingItems, certificateItems, courseItems } from './data.js?v=20261127-1';
import { translations } from './i18n.js?v=20261110-3';

const typedText = document.getElementById('typed-text');
const cursor = document.getElementById('cursor');
const languageButtons = document.querySelectorAll('[data-lang]');
const root = document.documentElement;
const floatingLanguage = document.getElementById('floating-language');
const floatingLanguageTrigger = document.getElementById(
  'floating-language-trigger',
);
const themeToggle = document.getElementById('theme-toggle');
const themeToggleIcon = document.getElementById('theme-toggle-icon');
const topbar = document.querySelector('.topbar');
const scrollProgressBar = document.getElementById('scroll-progress-bar');
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');

const moonIcon = `
  <svg viewBox="0 0 24 24" focusable="false">
    <path
      d="M14.89 3.32a1 1 0 0 1 .24 1.09a7.5 7.5 0 0 0 8.86 10.13a1 1 0 0 1 1.08.24a1.02 1.02 0 0 1 .16 1.1A10.5 10.5 0 1 1 13.79 2.16a1 1 0 0 1 1.1.16Z"
      fill="currentColor"
    />
  </svg>
`;

const sunIcon = `
  <svg viewBox="0 0 24 24" focusable="false">
    <path
      d="M12 6.25A5.75 5.75 0 1 0 17.75 12A5.76 5.76 0 0 0 12 6.25Zm0-4a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-1.5 0V3a.75.75 0 0 1 .75-.75Zm0 17a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-1.5 0V20a.75.75 0 0 1 .75-.75Zm9.75-8a.75.75 0 0 1 0 1.5h-1.5a.75.75 0 0 1 0-1.5h1.5Zm-17 0a.75.75 0 0 1 0 1.5H3.25a.75.75 0 0 1 0-1.5h1.5Zm12.02-6.27a.75.75 0 0 1 1.06 0l1.06 1.06a.75.75 0 0 1-1.06 1.06l-1.06-1.06a.75.75 0 0 1 0-1.06Zm-11.6 11.6a.75.75 0 0 1 1.06 0l1.06 1.06a.75.75 0 1 1-1.06 1.06l-1.06-1.06a.75.75 0 0 1 0-1.06Zm12.66 2.12a.75.75 0 0 1 0-1.06l1.06-1.06a.75.75 0 1 1 1.06 1.06l-1.06 1.06a.75.75 0 0 1-1.06 0Zm-11.6-11.6a.75.75 0 0 1 0-1.06L6.39 4.98a.75.75 0 1 1 1.06 1.06L6.39 7.1a.75.75 0 0 1-1.06 0Z"
      fill="currentColor"
    />
  </svg>
`;

const calendarIcon = `
  <svg viewBox="0 0 24 24" focusable="false" aria-hidden="true">
    <path
      d="M7.25 3.75a.75.75 0 0 1 .75.75v1h8v-1a.75.75 0 0 1 1.5 0v1h.75A2.75 2.75 0 0 1 21 9.25v8A2.75 2.75 0 0 1 18.25 20h-12.5A2.75 2.75 0 0 1 3 17.25v-8A2.75 2.75 0 0 1 5.75 6.5h.75v-1a.75.75 0 0 1 .75-.75Zm11.25 6H4.5v7.5c0 .69.56 1.25 1.25 1.25h12.5c.69 0 1.25-.56 1.25-1.25v-7.5Zm-12.75-1.75c-.69 0-1.25.56-1.25 1.25v.25h15v-.25c0-.69-.56-1.25-1.25-1.25h-12.5Z"
      fill="currentColor"
    />
  </svg>
`;

const elements = {
  metaDescription: document.querySelector('meta[name="description"]'),
  nav: document.querySelectorAll('.nav a'),
  heroActions: document.querySelectorAll('.hero-actions a'),
  aboutKicker: document.getElementById('about-kicker'),
  aboutTitle: document.getElementById('about-title'),
  profileRole: document.getElementById('profile-role'),
  profileName: document.getElementById('profile-name'),
  profileDescription: document.getElementById('profile-description'),
  githubProfileLink: document.getElementById('github-profile-link'),
  githubChart: document.getElementById('github-chart'),
  overviewKicker: document.getElementById('overview-kicker'),
  overviewTitle: document.getElementById('overview-title'),
  overviewItems: document.getElementById('overview-items'),
  experienceKicker: document.getElementById('experience-kicker'),
  experienceTitle: document.getElementById('experience-title'),
  experienceSummary: document.getElementById('experience-summary'),
  timeline: document.getElementById('timeline'),
  stackKicker: document.getElementById('stack-kicker'),
  stackTitle: document.getElementById('stack-title'),
  techStackGrid: document.getElementById('tech-stack-grid'),
  certKicker: document.getElementById('cert-kicker'),
  certTitle: document.getElementById('cert-title'),
  certGrid: document.getElementById('certificate-grid'),
  certViewToggle: document.getElementById('certificate-view-toggle'),
  certViewButtons: document.querySelectorAll('[data-certificate-view]'),
  courseKicker: document.getElementById('course-kicker'),
  courseTitle: document.getElementById('course-title'),
  courseGrid: document.getElementById('course-grid'),
  highlightItems: document.querySelectorAll('[data-highlight-index]'),
  blogKicker: document.getElementById('blog-kicker'),
  blogTitle: document.getElementById('blog-title'),
  blogDescription: document.getElementById('blog-description'),
  blogLinkLabel: document.getElementById('blog-link-label'),
  studyLogLinkLabel: document.getElementById('study-log-link-label'),
  contactKicker: document.getElementById('contact-kicker'),
  contactTitle: document.getElementById('contact-title'),
  contactLinks: document.getElementById('contact-links'),
  contactLabels: document.querySelectorAll('[data-contact-label]'),
  contactOpen: document.getElementById('contact-open'),
  contactOpenLabel: document.getElementById('contact-open-label'),
  contactSheet: document.getElementById('contact-sheet'),
  contactSheetClose: document.getElementById('contact-sheet-close'),
  contactForm: document.getElementById('contact-form'),
  contactFormTitle: document.getElementById('contact-form-title'),
  contactFormDescription: document.getElementById(
    'contact-form-description',
  ),
  contactEmailLabel: document.getElementById('contact-email-label'),
  contactEmail: document.getElementById('contact-email'),
  contactSubjectLabel: document.getElementById('contact-subject-label'),
  contactSubject: document.getElementById('contact-subject'),
  contactMessageLabel: document.getElementById('contact-message-label'),
  contactMessage: document.getElementById('contact-message'),
  contactSubmitLabel: document.getElementById('contact-submit-label'),
  contactFormStatus: document.getElementById('contact-form-status'),
};

let currentLang = getStoredPreference('github-home-lang', 'ko');
let typingToken = 0;
let currentTheme = root.dataset.theme === 'dark' ? 'dark' : 'light';
let revealObserver = null;
let observedRevealTargets = new WeakSet();
let scrollUpdateQueued = false;
let contactScrollY = 0;
let contactSheetAnimation = null;
let contactSheetClosing = false;
let contactBackdropPointerDown = false;
let githubContributions = null;
let githubActivityFailed = false;
const certificateElementCache = new WeakMap();

function getStoredPreference(key, fallback) {
  try {
    return localStorage.getItem(key) || fallback;
  } catch {
    return fallback;
  }
}

function storePreference(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Theme and language controls still work without persistent storage.
  }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => {
    const entities = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    };

    return entities[character];
  });
}

function getTechIconMarkup(item) {
  return `<img class="tech-icon-image" src="${escapeHtml(item.iconUrl)}" alt="" aria-hidden="true" width="30" height="30" loading="lazy" decoding="async" />`;
}

function buildTechStack(mainLabel) {
  const sortedTechStackItems = [...techStackItems].sort((a, b) => {
    if (a.isMain !== b.isMain) {
      return a.isMain ? -1 : 1;
    }

    if (a.proficiency !== b.proficiency) {
      return b.proficiency - a.proficiency;
    }

    return (a.sortAfter ?? a.name).localeCompare(b.sortAfter ?? b.name)
      || a.name.localeCompare(b.name);
  });

  elements.techStackGrid.innerHTML = sortedTechStackItems
    .map((item) => {
      const filled = Math.floor(item.proficiency / 20);
      const empty = 5 - filled;
      return `<article class="tech-card"><div class="tech-icon">${getTechIconMarkup(item)}</div><div class="tech-body"><p class="tech-name">${escapeHtml(item.name)}</p><div class="skill-boxes">${Array.from({ length: filled }, () => '<span class="skill-box skill-box-filled"></span>').join('')}${Array.from({ length: empty }, () => '<span class="skill-box"></span>').join('')}</div></div>${item.isMain ? `<span class="main-ribbon">${escapeHtml(mainLabel)}</span>` : ''}</article>`;
    })
    .join('');
}

function buildCertificates(lang) {
  elements.certGrid.innerHTML = certificateItems
    .map(
      (item) =>
        `<a class="certificate-card" href="${item.url}" target="_blank" rel="noreferrer"><span class="certificate-issued-date"><span class="certificate-issued-date-icon">${calendarIcon}</span><span>${item.issueDate}</span></span><div class="certificate-image-wrap"><img class="certificate-image certificate-image-light" src="${item.image}" alt="${item.title[lang]}" /><img class="certificate-image certificate-image-dark" src="${item.image.replace('/certificate/', '/certificate/dark/')}" data-source="${item.image}" alt="${item.title[lang]}" /></div><div class="certificate-body"><div class="certificate-heading"><span class="certificate-title-local">${item.title[lang]}</span><span class="certificate-issuer">${item.issuer}</span></div></div></a>`,
    )
    .join('');
  prepareCertificateImages();
}

function prepareCertificateImages() {
  return Promise.allSettled(
    [...document.querySelectorAll('.certificate-image-dark')].map((image) => {
      if (!certificateElementCache.has(image)) {
        certificateElementCache.set(image, new Promise((resolve) => {
          const finish = () => {
            image.classList.add('is-ready');
            resolve();
          };
          if (image.complete) {
            finish();
          } else {
            image.addEventListener('load', finish, { once: true });
            image.addEventListener('error', finish, { once: true });
          }
        }));
      }
      return certificateElementCache.get(image);
    }),
  );
}

function setCertificateView(view) {
  elements.certGrid.dataset.view = view;
  elements.certViewButtons.forEach((button) => {
    button.setAttribute(
      'aria-pressed',
      String(button.dataset.certificateView === view),
    );
  });
  requestScrollInterfaceUpdate();
}

function buildCourses(lang, emptyMessage) {
  if (!courseItems.length) {
    elements.courseGrid.innerHTML = '';
    return;
  }

  const getCompletedTimestamp = (item) => {
    if (!item.completedDate) {
      return Number.NEGATIVE_INFINITY;
    }

    return new Date(item.completedDate.replaceAll('.', '-')).getTime();
  };

  const getCourseDescription = (item) => {
    return (
      item.description?.[lang] ?? item.description?.description?.[lang] ?? ''
    );
  };

  const sortedCourseItems = [...courseItems].sort((a, b) => {
    return getCompletedTimestamp(b) - getCompletedTimestamp(a);
  });

  elements.courseGrid.innerHTML = sortedCourseItems
    .map((item) => {
      const techIcons = item.technologies
        .map((tech) => {
          const name = escapeHtml(tech.name);
          return `<span class="course-tech-icon" role="img" aria-label="${name}" title="${name}">${getTechIconMarkup(tech)}</span>`;
        })
        .join('');

      return `
        <li class="course-list-item">
          <a class="course-item" href="${item.url}" target="_blank" rel="noreferrer">
            ${item.completedDate ? `<span class="course-completed-date"><span class="course-completed-date-icon">${calendarIcon}</span><span>${item.completedDate}</span></span>` : '<span></span>'}
            <div class="course-content">
              <div class="course-provider">${item.provider}</div>
              <h3 class="course-title">${item.title[lang]}</h3>
              <p class="muted">${getCourseDescription(item)}</p>
              ${techIcons ? `<div class="course-tech-icons">${techIcons}</div>` : ''}
            </div>
            <span class="course-period">${item.period}</span>
          </a>
        </li>`;
    })
    .join('');
}

const overviewIcons = {
  Primary: `
    <g class="overview-icon-monitor">
      <rect x="2" y="4" width="14" height="11" rx="2" />
      <path d="M9 15v4m-4 0h8" />
    </g>
    <g class="overview-icon-phone">
      <rect x="16" y="9" width="6" height="12" rx="1.5" />
      <path d="M18.5 18.5h1" />
    </g>
  `,
  Tooling: `
    <path class="overview-icon-code-left" d="m8 7-5 5 5 5" />
    <path class="overview-icon-code-right" d="m16 7 5 5-5 5" />
    <path class="overview-icon-code-slash" d="m14 4-4 16" />
  `,
  Expansion: `
    <g class="overview-icon-rocket">
      <path d="m12 16-4-4c1-3 3-5.5 5.5-7C16 3.5 18.5 3 21 3c0 2.5-.5 5-2 7.5C17.5 13 15 15 12 16Z" />
      <circle cx="16" cy="8" r="2" />
      <path d="m8 12-4 1 1-5 6-2m1 10-1 4 5-1 2-6" />
    </g>
    <path class="overview-icon-flame" d="M7 17c-2 0-3 1-3 3 2 0 3-1 3-3Z" />
  `,
};

function buildOverview(items) {
  elements.overviewItems.innerHTML = items
    .map(([label, text]) => {
      const content = label === 'Tooling'
        ? `<ul class="tooling-badges">${toolingItems.map((item) => `<li class="tooling-badge"><span class="tooling-badge-icon">${getTechIconMarkup(item)}</span><span>${escapeHtml(item.name)}</span></li>`).join('')}</ul>`
        : `<p class="overview-description">${escapeHtml(text)}</p>`;

      return `<div class="overview-item"><span class="overview-icon" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false">${overviewIcons[label] ?? ''}</svg></span><h3 class="overview-title">${escapeHtml(label)}</h3>${content}</div>`;
    })
    .join('');
}

function buildTimeline(items, labels) {
  const companyIcon = `
    <svg viewBox="0 0 24 24" focusable="false" aria-hidden="true">
      <path d="M5.75 19.25V6.75c0-.55.45-1 1-1h10.5c.55 0 1 .45 1 1v12.5M4.5 19.25h15" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M9 8.75h1.5v1.5H9Zm0 3.25h1.5v1.5H9Zm4.5-3.25H15v1.5h-1.5Zm0 3.25H15v1.5h-1.5Z" fill="currentColor"/>
    </svg>
  `;
  const schoolIcon = `
    <svg viewBox="0 0 24 24" focusable="false" aria-hidden="true">
      <path d="M12 4.5 3 8.75 12 13l7.03-3.32v4.12a.75.75 0 1 0 1.5 0V9L21 8.75 12 4.5Zm-5.5 7.33v3.04c0 .57.32 1.08.83 1.34 3.07 1.57 6.77 1.57 9.84 0 .51-.26.83-.77.83-1.34v-3.04L12 14.96l-5.5-3.13Z" fill="currentColor"/>
    </svg>
  `;

  const isEducationItem = ([, title]) =>
    /school|university|학교|대학|schule|universit[aä]t/i.test(title);
  const experienceItems = items.filter((item) => !isEducationItem(item));
  const educationItems = items.filter(isEducationItem);

  const renderItems = (groupItems) =>
    groupItems
      .map(
        ([period, title, role, description]) =>
          `<li class="timeline-item"><span class="timeline-marker" aria-hidden="true"></span><span class="timeline-period">${escapeHtml(period)}</span><h4 class="timeline-title">${escapeHtml(title)}</h4><p class="timeline-role">${escapeHtml(role)}</p>${description ? `<p class="muted">${escapeHtml(description)}</p>` : ''}</li>`,
      )
      .join('');

  const renderGroup = (type, label, icon, groupItems) =>
    `<section class="timeline-group timeline-group-${type}" aria-labelledby="timeline-${type}-title"><div class="timeline-group-head"><span class="timeline-group-icon" aria-hidden="true">${icon}</span><h3 id="timeline-${type}-title">${escapeHtml(label)}</h3><span class="timeline-group-count" aria-hidden="true">${groupItems.length}</span></div><ol class="timeline-list">${renderItems(groupItems)}</ol></section>`;

  elements.timeline.innerHTML = [
    renderGroup(
      'experience',
      labels.experience,
      companyIcon,
      experienceItems,
    ),
    renderGroup('education', labels.education, schoolIcon, educationItems),
  ].join('');
}

function observeRevealTarget(target, direction = 'up', delay = 0) {
  if (!target || !revealObserver || observedRevealTargets.has(target)) return;

  observedRevealTargets.add(target);
  const bounds = target.getBoundingClientRect();
  // Content already on screen shares the page fade and must never be re-hidden.
  if (bounds.top < window.innerHeight && bounds.bottom > 0) return;

  target.dataset.reveal = direction;
  target.style.setProperty('--reveal-delay', `${delay}ms`);
  revealObserver.observe(target);
}

function observeRevealGroup(
  selector,
  { direction = 'up', stagger = 0, maxDelay = 320 } = {},
) {
  document.querySelectorAll(selector).forEach((target, index) => {
    observeRevealTarget(
      target,
      direction,
      Math.min(index * stagger, maxDelay),
    );
  });
}

function registerMotionTargets() {
  document.querySelectorAll('#about > .card').forEach((target, index) => {
    observeRevealTarget(target, index === 0 ? 'left' : 'right', index * 90);
  });

  observeRevealGroup('.site-content .content > .card:not(.hero) > .section-head', {
    stagger: 0,
  });

  document.querySelectorAll('#highlights > .card').forEach((target, index) => {
    observeRevealTarget(target, index === 0 ? 'left' : 'right', index * 90);
  });

  observeRevealGroup('.timeline-item', {
    stagger: 70,
    maxDelay: 280,
  });
  observeRevealGroup('.tech-card', {
    stagger: 36,
    maxDelay: 288,
  });
  observeRevealGroup('.certificate-card', {
    stagger: 55,
    maxDelay: 275,
  });
  observeRevealGroup('.course-list-item', {
    stagger: 36,
    maxDelay: 144,
  });
}

function initializeScrollMotion() {
  if (revealObserver) return;

  if (motionPreference.matches || !('IntersectionObserver' in window)) {
    root.classList.remove('motion-ready');
    return;
  }

  root.classList.add('motion-ready');
  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      });
    },
    {
      threshold: 0.01,
      // Begin a gentle fade just before content enters the viewport.
      rootMargin: '0px 0px 72px 0px',
    },
  );

  registerMotionTargets();
}

function handleMotionPreferenceChange(event) {
  if (event.matches) {
    root.classList.remove('motion-ready');
    revealObserver?.disconnect();
    revealObserver = null;
    document.querySelectorAll('[data-reveal]').forEach((target) => {
      target.classList.add('is-visible');
    });
    return;
  }

  observedRevealTargets = new WeakSet();
  initializeScrollMotion();
}

function renderTypedText(text) {
  if (currentLang === 'ko' && text.includes('김상순')) {
    typedText.innerHTML = text.replace(
      '김상순',
      '<span class="rainbow-name">김상순</span>',
    );
    return;
  }
  if (text.includes('Sangsun Kim')) {
    typedText.innerHTML = text.replace(
      'Sangsun Kim',
      '<span class="rainbow-name">Sangsun Kim</span>',
    );
    return;
  }
  typedText.textContent = text;
}

function startTyping(fullText, lang) {
  const token = ++typingToken;
  let index = 0;
  typedText.textContent = '';
  cursor.style.opacity = '1';

  function step() {
    if (token !== typingToken || currentLang !== lang) return;
    if (index <= fullText.length) {
      renderTypedText(fullText.slice(0, index));
      index += 1;
      window.setTimeout(step, 80);
      return;
    }
  }

  step();
}

function renderGitHubActivity() {
  const t = translations[currentLang];
  elements.githubProfileLink.setAttribute('aria-label', t.githubProfileLabel);
  elements.githubChart.setAttribute(
    'aria-busy',
    String(!githubContributions && !githubActivityFailed),
  );

  if (githubActivityFailed) {
    elements.githubChart.innerHTML = `<p class="github-status" role="status">${escapeHtml(t.githubError)}</p>`;
    return;
  }

  if (!githubContributions) {
    const months = Array.from({ length: 12 }, (_, index) =>
      `<rect x="${index * 44}" y="2" width="16" height="6" rx="2" />`,
    ).join('');
    const cells = Array.from({ length: 53 * 7 }, (_, index) =>
      `<rect x="${Math.floor(index / 7) * 10}" y="${18 + (index % 7) * 10}" width="8" height="8" rx="2" />`,
    ).join('');

    elements.githubChart.innerHTML = `
      <p class="visually-hidden" role="status">${escapeHtml(t.githubLoading)}</p>
      <div class="github-skeleton" aria-hidden="true">
        <div class="github-calendar-scroll">
          <svg class="github-calendar" viewBox="-1 0 530 88" focusable="false">${months}${cells}</svg>
        </div>
        <div class="github-activity-footer">
          <span class="skeleton-fill"></span><span class="skeleton-fill"></span>
        </div>
      </div>`;
    return;
  }

  const dateOptions = { timeZone: 'UTC' };
  const monthFormat = new Intl.DateTimeFormat(currentLang, { ...dateOptions, month: 'short' });
  const dayFormat = new Intl.DateTimeFormat(currentLang, { ...dateOptions, dateStyle: 'long' });
  const firstDate = new Date(`${githubContributions[0].date}T00:00:00Z`);
  const firstSunday = firstDate.getTime() - firstDate.getUTCDay() * 86400000;
  const total = githubContributions.reduce((sum, day) => sum + day.count, 0);
  const summary = t.githubSummary.replace('{count}', total.toLocaleString(currentLang));
  const cells = [];
  const months = [];
  let previousMonth = '';
  let lastMonthColumn = -4;
  let lastColumn = 0;

  githubContributions.forEach((day) => {
    const date = new Date(`${day.date}T00:00:00Z`);
    const column = Math.floor((date.getTime() - firstSunday) / (7 * 86400000));
    const month = day.date.slice(0, 7);
    // Leave enough room between month labels at either end of the year.
    if (month !== previousMonth && column - lastMonthColumn >= 3 && column <= 49) {
      months.push(`<text x="${column * 10}" y="10">${escapeHtml(monthFormat.format(date))}</text>`);
      lastMonthColumn = column;
    }
    previousMonth = month;
    lastColumn = column;
    const label = t.githubDay
      .replace('{date}', dayFormat.format(date))
      .replace('{count}', day.count.toLocaleString(currentLang));
    cells.push(`<rect class="github-day" data-level="${day.level}" x="${column * 10}" y="${18 + date.getUTCDay() * 10}" width="8" height="8" rx="2"><title>${escapeHtml(label)}</title></rect>`);
  });

  const legend = [0, 1, 2, 3, 4]
    .map((level) => `<span class="github-day" data-level="${level}"></span>`)
    .join('');
  elements.githubChart.innerHTML = `
    <div class="github-calendar-scroll" role="region" tabindex="0" aria-label="${escapeHtml(t.githubChartLabel)}">
      <svg class="github-calendar" viewBox="-1 0 ${(lastColumn + 1) * 10} 88" role="img" aria-labelledby="github-calendar-description">
        <title id="github-calendar-description">${escapeHtml(summary)}</title>
        <g aria-hidden="true">${months.join('')}${cells.join('')}</g>
      </svg>
    </div>
    <div class="github-activity-footer">
      <span>${escapeHtml(summary)}</span>
      <span class="github-legend" aria-hidden="true"><span class="github-legend-label">${escapeHtml(t.githubLess)}</span>${legend}<span class="github-legend-label">${escapeHtml(t.githubMore)}</span></span>
    </div>`;

  const scroll = elements.githubChart.querySelector('.github-calendar-scroll');
  scroll.scrollLeft = scroll.scrollWidth;
}

async function loadGitHubActivity() {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 10000);

  try {
    // This public API exposes GitHub's contribution calendar with browser CORS support.
    const response = await fetch('https://github-contributions-api.jogruber.de/v4/starrykss?y=last', {
      signal: controller.signal,
      credentials: 'omit',
    });
    if (!response.ok) throw new Error('GitHub activity is unavailable');
    const data = await response.json();
    if (!Array.isArray(data.contributions) || !data.contributions.length ||
        !data.contributions.every((day) =>
          /^\d{4}-\d{2}-\d{2}$/.test(day.date) &&
          Number.isFinite(Date.parse(`${day.date}T00:00:00Z`)) &&
          Number.isInteger(day.count) && day.count >= 0 &&
          Number.isInteger(day.level) && day.level >= 0 && day.level <= 4)) {
      throw new Error('Invalid GitHub activity');
    }
    githubContributions = [...data.contributions].sort((a, b) => a.date.localeCompare(b.date));
  } catch {
    githubActivityFailed = true;
  } finally {
    window.clearTimeout(timeout);
    renderGitHubActivity();
  }
}

function setLanguage(lang) {
  const t = translations[lang];
  currentLang = lang;
  root.lang = lang;
  elements.metaDescription.setAttribute('content', t.metaDescription);
  elements.nav.forEach((node, index) => {
    node.textContent = t.nav[index];
  });
  elements.heroActions.forEach((node, index) => {
    node.textContent = t.heroActions[index];
  });
  elements.aboutKicker.textContent = t.aboutKicker;
  elements.aboutTitle.textContent = t.aboutTitle;
  elements.profileRole.textContent = t.profileRole;
  elements.profileName.textContent = t.profileName;
  elements.profileDescription.textContent = t.profileDescription;
  renderGitHubActivity();
  elements.overviewKicker.textContent = t.overviewKicker;
  elements.overviewTitle.textContent = t.overviewTitle;
  buildOverview(t.overviewItems);
  elements.experienceKicker.textContent = t.experienceKicker;
  elements.experienceTitle.textContent = t.experienceTitle;
  elements.experienceSummary.textContent = t.experienceSummary;
  buildTimeline(t.timeline, {
    experience: t.experienceGroupTitle,
    education: t.educationGroupTitle,
  });
  elements.stackKicker.textContent = t.stackKicker;
  elements.stackTitle.textContent = t.stackTitle;
  buildTechStack(t.stackMainLabel);
  elements.certKicker.textContent = t.certKicker;
  elements.certTitle.textContent = t.certTitle;
  elements.certViewToggle.setAttribute('aria-label', t.certViewLabel);
  elements.certViewButtons.forEach((button) => {
    const label = button.dataset.certificateView === 'mini'
      ? t.certViewMini
      : t.certViewList;
    button.setAttribute('aria-label', label);
    button.title = label;
  });
  buildCertificates(lang);
  elements.courseKicker.textContent = t.courseKicker;
  elements.courseTitle.textContent = t.courseTitle;
  buildCourses(lang, t.courseEmpty);
  elements.highlightItems.forEach((node) => {
    node.textContent = t.highlights[Number(node.dataset.highlightIndex)];
  });
  elements.blogKicker.textContent = t.blogKicker;
  elements.blogTitle.textContent = t.blogTitle;
  elements.blogDescription.textContent = t.blogDescription;
  elements.blogLinkLabel.textContent = t.blogLinkLabel;
  elements.studyLogLinkLabel.textContent = t.studyLogLinkLabel;
  elements.contactKicker.textContent = t.contactKicker;
  elements.contactTitle.textContent = t.contactTitle;
  elements.contactLinks.setAttribute('aria-label', t.contactLinksLabel);
  elements.contactLabels.forEach((node) => {
    node.textContent = t.contactLinkLabels[node.dataset.contactLabel];
  });
  elements.contactFormTitle.textContent = t.contactFormTitle;
  elements.contactFormDescription.textContent = t.contactFormDescription;
  elements.contactOpenLabel.textContent = t.contactOpenLabel;
  elements.contactSheetClose.setAttribute('aria-label', t.contactCloseLabel);
  elements.contactEmailLabel.textContent = t.contactEmailLabel;
  elements.contactEmail.placeholder = t.contactEmailPlaceholder;
  elements.contactSubjectLabel.textContent = t.contactSubjectLabel;
  elements.contactSubject.placeholder = t.contactSubjectPlaceholder;
  elements.contactMessageLabel.textContent = t.contactMessageLabel;
  elements.contactMessage.placeholder = t.contactMessagePlaceholder;
  elements.contactSubmitLabel.textContent = t.contactSubmitLabel;
  elements.contactFormStatus.textContent = '';
  languageButtons.forEach((button) => {
    button.classList.toggle('is-active', button.dataset.lang === lang);
  });
  if (floatingLanguageTrigger) {
    floatingLanguageTrigger.setAttribute('aria-expanded', 'false');
  }
  if (floatingLanguage) {
    floatingLanguage.classList.remove('is-open');
  }
  storePreference('github-home-lang', lang);
  startTyping(t.heroText, lang);

  if (revealObserver) {
    registerMotionTargets();
  }
}

function applyTheme(theme) {
  currentTheme = theme;
  root.setAttribute('data-theme', theme);
  if (themeToggleIcon) {
    themeToggleIcon.innerHTML = theme === 'dark' ? sunIcon : moonIcon;
  }
  if (themeToggle) {
    themeToggle.setAttribute(
      'aria-label',
      theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode',
    );
  }
  storePreference('github-home-theme', theme);
}

function syncTopbarState() {
  if (!topbar) return;
  topbar.classList.toggle('is-scrolled', window.scrollY > 16);
}

function syncScrollInterface() {
  syncTopbarState();

  const scrollableHeight = Math.max(
    document.documentElement.scrollHeight - window.innerHeight,
    0,
  );
  const progress = scrollableHeight
    ? Math.min(Math.max(window.scrollY / scrollableHeight, 0), 1)
    : 0;

  if (scrollProgressBar) {
    scrollProgressBar.style.transform = `scaleX(${progress})`;
  }

  const activationLine = Math.min(window.innerHeight * 0.32, 220);
  let activeLink = null;

  elements.nav.forEach((link) => {
    const target = document.querySelector(link.getAttribute('href'));

    if (target && target.getBoundingClientRect().top <= activationLine) {
      activeLink = link;
    }
  });

  if (
    window.innerHeight + window.scrollY >=
    document.documentElement.scrollHeight - 4
  ) {
    activeLink = elements.nav[elements.nav.length - 1] || activeLink;
  }

  elements.nav.forEach((link) => {
    const isActive = link === activeLink;
    link.classList.toggle('is-active', isActive);

    if (isActive) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  });

  scrollUpdateQueued = false;
}

function requestScrollInterfaceUpdate() {
  if (scrollUpdateQueued) return;

  scrollUpdateQueued = true;
  window.requestAnimationFrame(syncScrollInterface);
}

function openContactSheet() {
  if (elements.contactSheet.open || contactSheetClosing) return;

  contactScrollY = window.scrollY;
  document.body.style.top = `-${contactScrollY}px`;
  root.classList.add('contact-sheet-open');
  elements.contactSheet.showModal();
  elements.contactOpen.setAttribute('aria-expanded', 'true');
  elements.contactForm.scrollTop = 0;

  if (!motionPreference.matches) {
    contactSheetAnimation = elements.contactSheet.animate(
      [{ transform: 'translateY(100%)' }, { transform: 'translateY(0)' }],
      { duration: 320, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' },
    );
  }
}

async function closeContactSheet() {
  if (!elements.contactSheet.open || contactSheetClosing) return;

  contactSheetClosing = true;
  const currentTransform = getComputedStyle(elements.contactSheet).transform;
  contactSheetAnimation?.cancel();
  elements.contactSheet.classList.add('is-closing');

  if (!motionPreference.matches) {
    contactSheetAnimation = elements.contactSheet.animate(
      [{ transform: currentTransform }, { transform: 'translateY(100%)' }],
      { duration: 200, easing: 'ease-in', fill: 'forwards' },
    );
    await contactSheetAnimation.finished.catch(() => {});
  }

  elements.contactSheet.close();
}

function isContactSheetBackdrop(event) {
  const bounds = elements.contactSheet.getBoundingClientRect();
  return event.target === elements.contactSheet && (
    event.clientX < bounds.left || event.clientX > bounds.right ||
    event.clientY < bounds.top || event.clientY > bounds.bottom
  );
}

function handleContactSubmit(event) {
  event.preventDefault();

  if (!elements.contactForm.reportValidity()) return;

  const senderEmail = elements.contactEmail.value.trim();
  const subject = elements.contactSubject.value.trim();
  const message = elements.contactMessage.value.trim().replace(/\r?\n/g, '\r\n');
  const t = translations[currentLang];
  const body = `${t.contactMailSenderLabel}: ${senderEmail}\r\n\r\n${message}`;
  const mailtoUrl = `mailto:dev.snykim@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  elements.contactFormStatus.textContent = t.contactFormStatus;
  window.location.href = mailtoUrl;
}

languageButtons.forEach((button) => {
  button.addEventListener('click', () => setLanguage(button.dataset.lang));
});

elements.certViewButtons.forEach((button) => {
  button.addEventListener('click', () => {
    setCertificateView(button.dataset.certificateView);
  });
});

if (floatingLanguageTrigger && floatingLanguage) {
  floatingLanguageTrigger.addEventListener('click', () => {
    const isOpen = floatingLanguage.classList.toggle('is-open');
    floatingLanguageTrigger.setAttribute('aria-expanded', String(isOpen));
  });

  document.addEventListener('click', (event) => {
    if (!floatingLanguage.contains(event.target)) {
      floatingLanguage.classList.remove('is-open');
      floatingLanguageTrigger.setAttribute('aria-expanded', 'false');
    }
  });
}

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
  });
}

if (elements.contactForm) {
  elements.contactForm.addEventListener('submit', handleContactSubmit);
}

elements.contactOpen.addEventListener('click', openContactSheet);
elements.contactSheetClose.addEventListener('click', closeContactSheet);
elements.contactSheet.addEventListener('cancel', (event) => {
  event.preventDefault();
  closeContactSheet();
});
elements.contactSheet.addEventListener('keydown', (event) => {
  if (event.key !== 'Tab') return;

  const focusable = elements.contactSheet.querySelectorAll(
    'button:not([disabled]), input:not([disabled]), textarea:not([disabled])',
  );
  const first = focusable[0];
  const last = focusable[focusable.length - 1];

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});
elements.contactSheet.addEventListener('pointerdown', (event) => {
  contactBackdropPointerDown = isContactSheetBackdrop(event);
});
elements.contactSheet.addEventListener('click', (event) => {
  if (contactBackdropPointerDown && isContactSheetBackdrop(event)) {
    closeContactSheet();
  }
  contactBackdropPointerDown = false;
});
elements.contactSheet.addEventListener('close', () => {
  contactSheetAnimation?.cancel();
  contactSheetAnimation = null;
  contactSheetClosing = false;
  contactBackdropPointerDown = false;
  elements.contactSheet.classList.remove('is-closing');
  root.classList.remove('contact-sheet-open');
  document.body.style.top = '';
  window.scrollTo({ top: contactScrollY, behavior: 'instant' });
  elements.contactOpen.setAttribute('aria-expanded', 'false');
  elements.contactOpen.focus({ preventScroll: true });
  requestScrollInterfaceUpdate();
});

window.addEventListener('scroll', requestScrollInterfaceUpdate, {
  passive: true,
});
window.addEventListener('resize', requestScrollInterfaceUpdate, {
  passive: true,
});
window.addEventListener('load', requestScrollInterfaceUpdate, { once: true });
motionPreference.addEventListener?.('change', handleMotionPreferenceChange);

applyTheme(currentTheme === 'dark' ? 'dark' : 'light');
setLanguage(translations[currentLang] ? currentLang : 'ko');
loadGitHubActivity();
initializeScrollMotion();
syncScrollInterface();

async function revealPage() {
  // Settle the hero image and font before showing the completed layout.
  const avatar = document.querySelector('.site-content .avatar');
  await Promise.race([
    Promise.allSettled([
      document.fonts?.load('700 1em Pretendard'),
      avatar?.decode(),
      prepareCertificateImages(),
    ]),
    new Promise((resolve) => window.setTimeout(resolve, 800)),
  ]);
  window.requestAnimationFrame(() => {
    window.requestAnimationFrame(() => window.finishPageLoading?.());
  });
}

revealPage();
