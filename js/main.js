/* ==========================================================================
   Abdulsalam Khadijat Ajoke — Portfolio Interactive Controller
   ========================================================================== */

(() => {
  'use strict';

  const GITHUB_BASE = 'https://github.com/abdulsalamka2020-cloud';
  const GITHUB_REPOS = `${GITHUB_BASE}?tab=repositories`;

  /* ------------------------------------------------------------------------
     1. Complete Verified Project Catalogue (21 Documented Projects)
     ------------------------------------------------------------------------ */
  const PROJECTS = [
    {
      id: 'brain-tumor',
      title: 'Brain Tumor Distribution Analysis',
      featuredAnchor: '#project-brain-tumor',
      featured: true,
      origin: 'Independent Portfolio',
      originType: 'independent',
      categories: ['bi', 'healthcare'],
      primaryLabel: 'Healthcare Analytics',
      tools: ['Power BI', 'DAX', 'Data Modelling'],
      summary:
        'Interactive Power BI analysis of 10,000 brain tumor records (2015–2025) with grade and histology-confirmation slicers; reported 48.6% high-grade (Grades 3–4) and 25.3% unconfirmed histology cases.',
      repoUrl: `${GITHUB_BASE}/Brain-tumor-distribution-analysis`,
      directRepo: true,
      images: [
        {
          src: 'assets/images/project-brain-tumor-1.webp',
          alt: 'Brain Tumor Distribution Analysis Power BI dashboard showing Grade filter, 680 filtered patients, average age 42.35, average tumor size 4.01, tumor type donut chart, affected brain regions, and annual diagnosis trend',
          caption: 'Brain Tumor Distribution Analysis — Filtered Grade Slice (680 Patients)',
        },
        {
          src: 'assets/images/project-brain-tumor-2.webp',
          alt: 'Brain Tumor Distribution Analysis Power BI dashboard showing Grade 1 slice with 2,428 patients, average age 51.15, pituitary tumor distribution, and age group breakdown',
          caption: 'Brain Tumor Distribution Analysis — Grade 1 Cohort View (2,428 Patients)',
        },
      ],
    },
    {
      id: 'consumer-complaints',
      title: 'Consumer Complaint Monitoring Dashboard',
      featuredAnchor: '#project-consumer-complaints',
      featured: true,
      origin: 'AnalystLab Africa',
      originType: 'intern',
      categories: ['bi', 'sql'],
      primaryLabel: 'Business Intelligence',
      tools: ['MySQL', 'Power BI', 'DAX'],
      summary:
        'Four-page Power BI report on CFPB Bank of America complaints (2017–2023) cleaned in MySQL: Executive Overview, Product & Issue Analysis, Company Responses, and Complaint Timelines with YoY DAX KPIs.',
      repoUrl: GITHUB_REPOS,
      directRepo: false,
      images: [],
    },
    {
      id: 'forgith-pharma',
      title: 'Forgith Pharmaceutical Executive Dashboard',
      featuredAnchor: '#project-forgith',
      featured: true,
      origin: 'Independent Portfolio',
      originType: 'independent',
      categories: ['bi', 'excel', 'healthcare'],
      primaryLabel: 'Business Intelligence',
      tools: ['Excel', 'Power Query', 'Power BI', 'DAX'],
      summary:
        'Four-page commercial executive report ($11.12bn total revenue, 31.44% YoY growth, 131.7% target achievement across 549 cities) covering Executive Overview, Sales, Team Performance, and Geography.',
      repoUrl: `${GITHUB_BASE}/FORGGITH-S-PHARMACEUTICAL-ANALYSIS`,
      directRepo: true,
      images: [
        {
          src: 'assets/images/project-forgith-1.webp',
          alt: 'Forgith Pharmaceutical Executive Overview dashboard showing $11.12bn total revenue, 27M quantity sold, 31.44% YoY growth, yearly sales trend, product class breakdown, and pharmacy vs hospital channel split',
          caption: 'Page 1 of 4 — Executive Sales & Marketing Overview (2022–2025)',
        },
        {
          src: 'assets/images/project-forgith-2.webp',
          alt: 'Forgith Pharmaceutical Sales Performance dashboard showing 131.70% target achievement, actual vs target quantity trend, and distributor performance breakdown',
          caption: 'Page 2 of 4 — Sales Performance & Distributor Breakdown',
        },
        {
          src: 'assets/images/project-forgith-3.webp',
          alt: 'Forgith Pharmaceutical Sales Team Performance dashboard showing 13 sales representatives across Alfa, Bravo, Charlie, and Delta teams with target achievement comparison',
          caption: 'Page 3 of 4 — Commercial Team & Representative Performance',
        },
        {
          src: 'assets/images/project-forgith-4.webp',
          alt: 'Forgith Pharmaceutical Geographic Performance Analysis dashboard mapping revenue across 549 cities in Germany and neighbouring regions',
          caption: 'Page 4 of 4 — Geographic Performance Across 549 Cities',
        },
      ],
    },
    {
      id: 'teen-mental-health',
      title: 'Teen Mental Health & Social Media Analytics',
      featuredAnchor: '#project-teen-mental-health',
      featured: true,
      origin: 'Independent Portfolio',
      originType: 'independent',
      categories: ['bi', 'healthcare'],
      primaryLabel: 'Healthcare Analytics',
      tools: ['Power Query', 'Power BI', 'DAX'],
      summary:
        'Two-page Power BI study of 1,200 teens (aged 13–19) examining sleep deficit (40.0% sleeping under 6h), pre-bed screen use (1.7h avg), and mental-health risk segmentation. Analytical associations only.',
      repoUrl: `${GITHUB_BASE}/-Teen-Mental-Health-Social-Media-Analytics`,
      directRepo: true,
      images: [
        {
          src: 'assets/images/project-teen-mental-health-2.webp',
          alt: 'Digital Wellbeing and Behaviour Overview Power BI page showing 1,200 teens, 1.7h pre-sleep screen time, 6.4h average sleep, 40.0% sleep deficit, and platform usage splits',
          caption: 'Page 1 of 2 — Digital Wellbeing & Behaviour Overview',
        },
        {
          src: 'assets/images/project-teen-mental-health-1.webp',
          alt: 'Mental Health Risk and Correlation Power BI page showing 2.6% depression rate, 15.5% high risk teens, 75.4% moderate risk, and age/social-media risk distributions',
          caption: 'Page 2 of 2 — Mental Health Risk & Correlation Analysis',
        },
      ],
    },
    {
      id: 'hospital-operations',
      title: 'Hospital Operations, Cost & Patient Flow Dashboard',
      featuredAnchor: '#project-hospital-operations',
      featured: true,
      origin: 'AnalystLab Africa',
      originType: 'intern',
      categories: ['bi', 'healthcare', 'sql'],
      primaryLabel: 'Healthcare Analytics',
      tools: ['SQL', 'MySQL', 'Power BI', 'DAX'],
      summary:
        'Healthcare operations and financial intelligence report analysing encounters, patients, procedures, payers, and operating costs using SQL data preparation and Power BI reporting.',
      repoUrl: GITHUB_REPOS,
      directRepo: false,
      images: [],
    },
    {
      id: 'diabetes-risk',
      title: 'Diabetes Risk Analysis Dashboard',
      featuredAnchor: '#project-diabetes-risk',
      featured: true,
      origin: 'Independent Portfolio',
      originType: 'independent',
      categories: ['bi', 'healthcare', 'excel'],
      primaryLabel: 'Healthcare Analytics',
      tools: ['Excel', 'Power BI', 'DAX'],
      summary:
        'Two-page screening overview built on the public Pima diabetes dataset (768 records, 34.9% prevalence), treating invalid zeros in glucose, insulin, and BMI via mean imputation. Educational project only.',
      repoUrl: `${GITHUB_BASE}/DIABETICS-RISK-ANALYSIS`,
      directRepo: true,
      images: [
        {
          src: 'assets/images/project-diabetes-2.webp',
          alt: 'Diabetes Risk Analysis Screening Overview Power BI dashboard showing 768 total patients screened, 34.9% prevalence, 121.68 average glucose, and prevalence by age group and BMI category',
          caption: 'View 1 of 2 — Full Screening Overview (768 Records)',
        },
        {
          src: 'assets/images/project-diabetes-1.webp',
          alt: 'Diabetes Risk Analysis filtered view showing 500 non-diabetic patients, 110.71 average glucose, and clinical metrics by age group',
          caption: 'View 2 of 2 — Filtered Cohort View (Non-Diabetic Group)',
        },
      ],
    },
    {
      id: 'shopsmart-retail',
      title: 'ShopSmart Retail Sales Analysis',
      featuredAnchor: '#project-shopsmart',
      featured: true,
      origin: 'AnalystLab Africa',
      originType: 'intern',
      categories: ['excel', 'bi'],
      primaryLabel: 'Excel Analytics',
      tools: ['Microsoft Excel', 'PivotTables', 'Pivot Charts', 'Data Dictionary'],
      summary:
        'Retail executive workbook analysing 50,000 orders and ₦6.82B revenue across Nigerian stores, product categories, and customer segments with interactive Excel slicers and full GitHub documentation.',
      repoUrl: `${GITHUB_BASE}/ShopSmart-Analysis`,
      directRepo: true,
      images: [
        {
          src: 'assets/images/project-shopsmart-1.webp',
          alt: 'ShopSmart Retail Ltd Executive Overview Excel dashboard displaying ₦6,818,849,032 total revenue, 50,000 orders, 5,000 customers, 4.88% return rate, monthly trend, store and category charts, and slicers',
          caption: 'ShopSmart Retail Ltd — Interactive Excel Executive Overview',
        },
      ],
    },
    {
      id: 'remote-work',
      title: 'Remote Work Intelligence Dashboard (2020–2021)',
      featuredAnchor: '#project-remote-work',
      featured: true,
      origin: 'AnalystLab Africa',
      originType: 'intern',
      categories: ['bi', 'sql'],
      primaryLabel: 'SQL & Database Analysis',
      tools: ['PostgreSQL', 'SQL', 'Power BI', 'DAX'],
      summary:
        'Cleaned and validated two survey datasets (~1,500 respondents each) in PostgreSQL and developed a Power BI dashboard examining remote employee productivity and workplace experience.',
      repoUrl: GITHUB_REPOS,
      directRepo: false,
      images: [],
    },
    {
      id: 'excelerate-eda',
      title: 'Excelerate Programme Database & Exploratory Analysis',
      featured: false,
      origin: 'Excelerate Internship',
      originType: 'intern',
      categories: ['sql', 'bi'],
      primaryLabel: 'SQL & Database Analysis',
      tools: ['PostgreSQL', 'SQL', 'Looker Studio'],
      summary:
        'Built a three-table PostgreSQL database (enrolments, learner demographics, organisation programmes) from raw Excel data, resolved UTF-8 import issues, ran exploratory SQL, and tested Looker Studio refresh.',
      repoUrl: GITHUB_REPOS,
      directRepo: false,
      images: [],
    },
    {
      id: 'excelerate-validation',
      title: 'Excelerate Data Cleaning & Validation Report',
      featured: false,
      origin: 'Excelerate Internship',
      originType: 'intern',
      categories: ['sql'],
      primaryLabel: 'SQL & Database Analysis',
      tools: ['PostgreSQL', 'SQL', 'Data Validation'],
      summary:
        'Follow-up data-quality audit on the three relational programme tables, documenting cleaning rules, assumptions, SQL validation checks, and before-and-after integration record counts.',
      repoUrl: GITHUB_REPOS,
      directRepo: false,
      images: [],
    },
    {
      id: 'manufacturing-downtime',
      title: 'Manufacturing Line Productivity & Downtime Analysis',
      featured: false,
      origin: 'AnalystLab Africa',
      originType: 'intern',
      categories: ['bi', 'sql'],
      primaryLabel: 'Business Intelligence',
      tools: ['SQL', 'Power BI', 'DAX'],
      summary:
        'Operational efficiency report for a bottling line evaluating production output, downtime drivers, and shift performance across manufacturing stages.',
      repoUrl: GITHUB_REPOS,
      directRepo: false,
      images: [],
    },
    {
      id: 'globalmart-supply',
      title: 'GlobalMart Supply Chain & Sales Performance',
      featured: false,
      origin: 'AnalystLab Africa',
      originType: 'intern',
      categories: ['bi', 'excel', 'sql'],
      primaryLabel: 'Business Intelligence',
      tools: ['Excel', 'Power Query', 'SQL', 'Power BI'],
      summary:
        'End-to-end commercial and supply-chain analytics case study with structured data preparation, executive Power BI reporting, README documentation, and summary deck.',
      repoUrl: GITHUB_REPOS,
      directRepo: false,
      images: [],
    },
    {
      id: 'insurance-claims',
      title: 'Insurance Claims Portfolio Dashboard',
      featured: false,
      origin: 'Independent Portfolio',
      originType: 'independent',
      categories: ['bi'],
      primaryLabel: 'Business Intelligence',
      tools: ['Power BI', 'DAX', 'Drill-through'],
      summary:
        'Four-page report (Landing, Overview, Portfolio, Performance) featuring KPI cards for claims, premiums, loss ratio, commission, and active policies with tooltip pages and drill-through.',
      repoUrl: GITHUB_REPOS,
      directRepo: false,
      images: [],
    },
    {
      id: 'breast-cancer-wdbc',
      title: 'Breast Cancer (WDBC) Diagnostic Dataset Analysis',
      featured: false,
      origin: 'Independent Portfolio',
      originType: 'independent',
      categories: ['healthcare', 'sql', 'bi', 'excel'],
      primaryLabel: 'Healthcare Analytics',
      tools: ['Excel', 'SQL', 'Power BI'],
      summary:
        'Exploratory analysis of the public Wisconsin Diagnostic Breast Cancer dataset cleaned in Excel, queried in SQL, and summarised through KPIs and an interactive Power BI dashboard.',
      repoUrl: GITHUB_REPOS,
      directRepo: false,
      images: [],
    },
    {
      id: 'sp500-market',
      title: 'S&P 500 Stock Market Performance (2014–2017)',
      featured: false,
      origin: 'AnalystLab Africa',
      originType: 'intern',
      categories: ['research', 'bi'],
      primaryLabel: 'Research & Statistical Analysis',
      tools: ['Python', 'Pandas', 'Plotly', 'Jupyter'],
      summary:
        'Statistical exploration and interactive Plotly visualisations tracking S&P 500 equity trends, sector movement, and historical volatility across 2014–2017.',
      repoUrl: GITHUB_REPOS,
      directRepo: false,
      images: [],
    },
    {
      id: 'morocco-electricity',
      title: 'Morocco Electricity Consumption & Environmental Factors',
      featured: false,
      origin: 'AnalystLab Africa',
      originType: 'intern',
      categories: ['research'],
      primaryLabel: 'Research & Statistical Analysis',
      tools: ['Python', 'Pandas', 'Seaborn', 'Plotly'],
      summary:
        'Exploratory notebook examining electricity demand patterns alongside environmental variables in Morocco using Pandas, Seaborn, and Plotly.',
      repoUrl: GITHUB_REPOS,
      directRepo: false,
      images: [],
    },
    {
      id: 'healthcare-excel',
      title: 'Healthcare Data Analysis Dashboard',
      featured: false,
      origin: 'Independent Portfolio',
      originType: 'independent',
      categories: ['healthcare', 'excel'],
      primaryLabel: 'Excel Analytics',
      tools: ['Microsoft Excel', 'PivotTables', 'Pivot Charts'],
      summary:
        'End-to-end Excel cleaning, PivotTable aggregation, and dashboard reporting accompanied by a documented GitHub README outlining problem statements, findings, and recommendations.',
      repoUrl: `${GITHUB_BASE}/Health-care-data-sets`,
      directRepo: true,
      images: [],
    },
    {
      id: 'hospital-queue',
      title: 'Hospital Queue Survey Analysis',
      featured: false,
      origin: 'Independent Portfolio',
      originType: 'independent',
      categories: ['healthcare', 'excel'],
      primaryLabel: 'Excel Analytics',
      tools: ['Microsoft Excel', 'PivotTables', 'Formulas'],
      summary:
        'Structured survey analysis applying Excel formulas, PivotTables, and charts to examine patient waiting-time experience and queue bottlenecks.',
      repoUrl: GITHUB_REPOS,
      directRepo: false,
      images: [],
    },
    {
      id: 'neurocognitive-moca',
      title: 'Neurocognitive Assessment Workbook (MoCA Research)',
      featured: false,
      origin: 'Academic Research',
      originType: 'research',
      categories: ['healthcare', 'excel', 'research'],
      primaryLabel: 'Research & Statistical Analysis',
      tools: ['Microsoft Excel', 'GraphPad Prism', 'Research Data'],
      summary:
        'Structured Excel data workbook designed to record and organise anonymised MoCA neurocognitive scores for Type 2 diabetes and control cohorts in Chemical Pathology research.',
      repoUrl: GITHUB_REPOS,
      directRepo: false,
      images: [],
    },
    {
      id: 'smoking-health-risk',
      title: 'Smoking Health Risk Dashboard',
      featured: false,
      origin: 'Independent Portfolio',
      originType: 'independent',
      categories: ['healthcare', 'bi'],
      primaryLabel: 'Healthcare Analytics',
      tools: ['Interactive Dashboard', 'Health Analytics'],
      summary:
        'Analytical dashboard comparing smoking behaviour, exposure levels, and associated health indicators to surface public-health patterns from secondary data.',
      repoUrl: GITHUB_REPOS,
      directRepo: false,
      images: [],
    },
    {
      id: 'category-revenue',
      title: 'Category Revenue Performance Dashboard',
      featured: false,
      origin: 'Independent Portfolio',
      originType: 'independent',
      categories: ['bi'],
      primaryLabel: 'Business Intelligence',
      tools: ['Power BI'],
      summary:
        'Focused commercial reporting view monitoring revenue contribution and comparative performance across product categories.',
      repoUrl: GITHUB_REPOS,
      directRepo: false,
      images: [],
    },
  ];

  const CATEGORY_LABELS = {
    all: 'All Projects',
    bi: 'Business Intelligence',
    healthcare: 'Healthcare Analytics',
    sql: 'SQL & Database Analysis',
    excel: 'Excel Analytics',
    research: 'Research & Statistical Analysis',
  };

  /* ------------------------------------------------------------------------
     2. Mobile Navigation Drawer & Sticky Active Link Tracking
     ------------------------------------------------------------------------ */
  const navToggle = document.getElementById('nav-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  function setMobileMenu(open) {
    if (!navToggle || !mobileMenu) return;
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    mobileMenu.hidden = !open;
  }

  if (navToggle && mobileMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
      setMobileMenu(!isOpen);
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMobileMenu(false));
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 1080 && !mobileMenu.hidden) {
        setMobileMenu(false);
      }
    });
  }

  // Highlight active nav link based on visible section
  const sections = document.querySelectorAll('main section[id]');
  const allNavLinks = document.querySelectorAll('.nav-links a, .mobile-menu a.mobile-link');

  if ('IntersectionObserver' in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            allNavLinks.forEach((a) => {
              const match = a.getAttribute('href') === id;
              a.classList.toggle('active', match);
              if (match) a.setAttribute('aria-current', 'location');
              else a.removeAttribute('aria-current');
            });
          }
        });
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0.01 }
    );
    sections.forEach((sec) => observer.observe(sec));
  }

  // Back to top button visibility
  const backToTop = document.getElementById('back-to-top');
  if (backToTop) {
    const toggleTopBtn = () => {
      backToTop.classList.toggle('visible', window.scrollY > 480);
    };
    window.addEventListener('scroll', toggleTopBtn, { passive: true });
    toggleTopBtn();
  }

  /* ------------------------------------------------------------------------
     3. Accessible Multi-Slide Lightbox
     ------------------------------------------------------------------------ */
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const lbTitle = document.getElementById('lightbox-title');
  const lbCounter = document.getElementById('lightbox-counter');
  const lbPrev = document.getElementById('lightbox-prev');
  const lbNext = document.getElementById('lightbox-next');
  const lbClose = document.getElementById('lightbox-close');

  let lbSlides = [];
  let lbIndex = 0;
  let lastTrigger = null;

  function renderLightboxSlide() {
    const slide = lbSlides[lbIndex];
    if (!slide) return;
    lbImg.src = slide.src;
    lbImg.alt = slide.alt;
    lbTitle.textContent = slide.caption || slide.alt;
    const multi = lbSlides.length > 1;
    lbPrev.hidden = !multi;
    lbNext.hidden = !multi;
    lbCounter.textContent = multi
      ? `Slide ${lbIndex + 1} of ${lbSlides.length} — Use Left / Right arrow keys or Escape to close`
      : 'Press Escape or click outside to close';
  }

  function openLightbox(slides, startIndex = 0, triggerEl = null) {
    if (!lightbox || !slides || !slides.length) return;
    lbSlides = slides;
    lbIndex = Math.max(0, Math.min(startIndex, slides.length - 1));
    lastTrigger = triggerEl || document.activeElement;
    renderLightboxSlide();
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    lbClose.focus();
  }

  function closeLightbox() {
    if (!lightbox || !lightbox.classList.contains('open')) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  }

  function stepLightbox(delta) {
    if (lbSlides.length < 2) return;
    lbIndex = (lbIndex + delta + lbSlides.length) % lbSlides.length;
    renderLightboxSlide();
  }

  if (lightbox) {
    lbClose.addEventListener('click', closeLightbox);
    lbPrev.addEventListener('click', () => stepLightbox(-1));
    lbNext.addEventListener('click', () => stepLightbox(1));

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
      if (lightbox.classList.contains('open')) {
        if (e.key === 'Escape') closeLightbox();
        else if (e.key === 'ArrowRight') stepLightbox(1);
        else if (e.key === 'ArrowLeft') stepLightbox(-1);
        else if (e.key === 'Tab') {
          const focusables = [lbPrev, lbNext, lbClose].filter((el) => !el.hidden);
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      } else if (e.key === 'Escape' && mobileMenu && !mobileMenu.hidden) {
        setMobileMenu(false);
        navToggle.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. Featured Case Study Multi-Page Galleries
     ------------------------------------------------------------------------ */
  const galleryMap = new Map();

  document.querySelectorAll('[data-gallery-project]').forEach((container) => {
    const projectId = container.dataset.galleryProject;
    const project = PROJECTS.find((p) => p.id === projectId);
    if (!project || !project.images.length) return;

    const stageBtn = container.querySelector('.gallery-stage');
    const stageImg = stageBtn ? stageBtn.querySelector('img') : null;
    const captionEl = container.querySelector('.gallery-caption-text');
    const thumbs = Array.from(container.querySelectorAll('.gallery-thumb'));

    let activeIndex = 0;

    function selectSlide(idx) {
      activeIndex = idx;
      const slide = project.images[idx];
      if (!slide || !stageImg) return;
      stageImg.src = slide.src;
      stageImg.alt = slide.alt;
      if (captionEl) captionEl.textContent = slide.caption;
      thumbs.forEach((btn, i) => {
        btn.setAttribute('aria-current', i === idx ? 'true' : 'false');
      });
    }

    thumbs.forEach((btn, i) => {
      btn.addEventListener('click', () => selectSlide(i));
    });

    if (stageBtn) {
      stageBtn.addEventListener('click', () => openLightbox(project.images, activeIndex, stageBtn));
    }

    galleryMap.set(projectId, (trigger) => openLightbox(project.images, activeIndex, trigger));
  });

  document.querySelectorAll('[data-open-gallery]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.openGallery;
      const opener = galleryMap.get(id);
      if (opener) {
        opener(btn);
        return;
      }
      const project = PROJECTS.find((p) => p.id === id);
      if (project && project.images.length) {
        openLightbox(project.images, 0, btn);
      }
    });
  });

  /* ------------------------------------------------------------------------
     5. All Projects Explorer (Category Filter + Keyword Search)
     ------------------------------------------------------------------------ */
  const filterButtons = Array.from(document.querySelectorAll('.filter-btn[data-filter]'));
  const searchInput = document.getElementById('project-search');
  const projectsGrid = document.getElementById('all-projects-grid');
  const resultsMeta = document.getElementById('projects-results-meta');
  const emptyState = document.getElementById('projects-empty');
  const resetFiltersBtn = document.getElementById('reset-filters');

  let activeCategory = 'all';
  let searchQuery = '';

  function updateCategoryCounts() {
    filterButtons.forEach((btn) => {
      const cat = btn.dataset.filter;
      const count =
        cat === 'all'
          ? PROJECTS.length
          : PROJECTS.filter((p) => p.categories.includes(cat)).length;
      const badge = btn.querySelector('.count');
      if (badge) badge.textContent = `(${count})`;
    });
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderProjectCards() {
    if (!projectsGrid) return;
    const q = searchQuery.trim().toLowerCase();

    const filtered = PROJECTS.filter((p) => {
      const matchesCat = activeCategory === 'all' || p.categories.includes(activeCategory);
      if (!matchesCat) return false;
      if (!q) return true;
      const haystack = `${p.title} ${p.summary} ${p.origin} ${p.primaryLabel} ${p.tools.join(' ')}`.toLowerCase();
      return haystack.includes(q);
    });

    if (resultsMeta) {
      const label = CATEGORY_LABELS[activeCategory] || 'All Projects';
      const queryPart = q ? ` matching "${searchQuery.trim()}"` : '';
      resultsMeta.textContent = `Showing ${filtered.length} of ${PROJECTS.length} documented projects in ${label}${queryPart}.`;
    }

    if (!filtered.length) {
      projectsGrid.innerHTML = '';
      if (emptyState) emptyState.hidden = false;
      return;
    }

    if (emptyState) emptyState.hidden = true;

    projectsGrid.innerHTML = filtered
      .map((p) => {
        const hasImg = p.images && p.images.length > 0;
        const originClass = p.originType === 'intern' ? 'badge-origin origin-intern' : 'badge-origin';
        const thumbHtml = hasImg
          ? `<button type="button" class="project-card-thumb" data-card-lightbox="${p.id}" aria-label="Enlarge ${escapeHtml(p.title)} dashboard screenshot">
               <img src="${p.images[0].src}" alt="${escapeHtml(p.images[0].alt)}" width="800" height="500" loading="lazy" decoding="async">
             </button>`
          : '';

        const secondaryAction = p.featured
          ? `<a class="card-link-secondary" href="${p.featuredAnchor}">Case Study &uarr;</a>`
          : hasImg
          ? `<button type="button" class="card-link-secondary" data-card-lightbox="${p.id}">Preview</button>`
          : '';

        const repoLabel = p.directRepo ? 'GitHub Repo' : 'GitHub Profile';

        return `
          <article class="project-card">
            ${thumbHtml}
            <div class="project-card-body">
              <div class="project-card-top">
                <span class="badge-category">${escapeHtml(p.primaryLabel)}</span>
                <span class="${originClass}">${escapeHtml(p.origin)}</span>
              </div>
              <h3>${escapeHtml(p.title)}</h3>
              <p>${escapeHtml(p.summary)}</p>
              <div class="project-card-stack">
                ${p.tools.map((t) => `<span>${escapeHtml(t)}</span>`).join('')}
              </div>
              <div class="project-card-footer">
                <a class="card-link" href="${p.repoUrl}" target="_blank" rel="noopener noreferrer">
                  ${repoLabel}
                  <span aria-hidden="true">&rarr;</span>
                </a>
                ${secondaryAction}
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    projectsGrid.querySelectorAll('[data-card-lightbox]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const proj = PROJECTS.find((p) => p.id === btn.dataset.cardLightbox);
        if (proj && proj.images.length) {
          openLightbox(proj.images, 0, btn);
        }
      });
    });
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.filter;
      filterButtons.forEach((b) => {
        const isSelected = b === btn;
        b.classList.toggle('active', isSelected);
        b.setAttribute('aria-pressed', String(isSelected));
      });
      renderProjectCards();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderProjectCards();
    });
  }

  if (resetFiltersBtn) {
    resetFiltersBtn.addEventListener('click', () => {
      activeCategory = 'all';
      searchQuery = '';
      if (searchInput) searchInput.value = '';
      filterButtons.forEach((b) => {
        const isAll = b.dataset.filter === 'all';
        b.classList.toggle('active', isAll);
        b.setAttribute('aria-pressed', String(isAll));
      });
      renderProjectCards();
    });
  }

  document.querySelectorAll('[data-preset-search]').forEach((link) => {
    link.addEventListener('click', () => {
      const term = link.dataset.presetSearch || '';
      activeCategory = 'all';
      searchQuery = term;
      if (searchInput) searchInput.value = term;
      filterButtons.forEach((b) => {
        const isAll = b.dataset.filter === 'all';
        b.classList.toggle('active', isAll);
        b.setAttribute('aria-pressed', String(isAll));
      });
      renderProjectCards();
    });
  });

  updateCategoryCounts();
  renderProjectCards();

  /* ------------------------------------------------------------------------
     6. Copy Email Utility & Validated Contact Composer
     ------------------------------------------------------------------------ */
  const copyEmailBtn = document.getElementById('copy-email-btn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = copyEmailBtn.dataset.copy;
      try {
        await navigator.clipboard.writeText(email);
        const orig = copyEmailBtn.textContent;
        copyEmailBtn.textContent = 'Copied!';
        setTimeout(() => {
          copyEmailBtn.textContent = orig;
        }, 2000);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }

  const contactForm = document.getElementById('contact-form');
  const copyDraftBtn = document.getElementById('copy-draft-btn');
  const formStatus = document.getElementById('form-status');

  function validateContactForm() {
    if (!contactForm) return null;
    const nameEl = contactForm.querySelector('#contact-name');
    const emailEl = contactForm.querySelector('#contact-email');
    const topicEl = contactForm.querySelector('#contact-topic');
    const msgEl = contactForm.querySelector('#contact-message');

    const fields = [
      {
        el: nameEl,
        errId: 'err-name',
        check: (v) => (v.trim().length >= 2 ? '' : 'Please enter your name (at least 2 characters).'),
      },
      {
        el: emailEl,
        errId: 'err-email',
        check: (v) =>
          /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())
            ? ''
            : 'Please enter a valid work or personal email address.',
      },
      {
        el: msgEl,
        errId: 'err-message',
        check: (v) =>
          v.trim().length >= 15
            ? ''
            : 'Please add a short note about the role or project (at least 15 characters).',
      },
    ];

    let firstInvalid = null;
    fields.forEach(({ el, errId, check }) => {
      const errEl = document.getElementById(errId);
      const errorMsg = check(el.value);
      el.setAttribute('aria-invalid', errorMsg ? 'true' : 'false');
      if (errEl) errEl.textContent = errorMsg;
      if (errorMsg && !firstInvalid) firstInvalid = el;
    });

    if (firstInvalid) {
      firstInvalid.focus();
      if (formStatus) formStatus.hidden = true;
      return null;
    }

    return {
      name: nameEl.value.trim(),
      email: emailEl.value.trim(),
      topic: topicEl.value,
      message: msgEl.value.trim(),
    };
  }

  function formatInquiryText(data) {
    return [
      `Hello Abdulsalam Khadijat,`,
      ``,
      `Inquiry Type: ${data.topic}`,
      `From: ${data.name} (${data.email})`,
      ``,
      data.message,
    ].join('\n');
  }

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = validateContactForm();
      if (!data) return;

      const subject = `${data.topic} — Inquiry from ${data.name}`;
      const body = formatInquiryText(data);
      const mailtoUrl = `mailto:abdulsalamka2020@gmail.com?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(body)}`;

      window.location.href = mailtoUrl;

      if (formStatus) {
        formStatus.textContent =
          'Your email app has been opened with a pre-filled message to abdulsalamka2020@gmail.com. Using webmail? Click "Copy Message" to paste it directly.';
        formStatus.hidden = false;
      }
    });
  }

  if (copyDraftBtn) {
    copyDraftBtn.addEventListener('click', async () => {
      const data = validateContactForm();
      if (!data) return;
      const draft = `To: abdulsalamka2020@gmail.com\nSubject: ${data.topic} — Inquiry from ${data.name}\n\n${formatInquiryText(
        data
      )}`;
      try {
        await navigator.clipboard.writeText(draft);
        if (formStatus) {
          formStatus.textContent =
            'Formatted message copied to your clipboard. Paste it into Gmail, Outlook, or LinkedIn to send.';
          formStatus.hidden = false;
        }
      } catch {
        if (formStatus) {
          formStatus.textContent =
            'Clipboard permission unavailable — please click "Open in Email App" or email abdulsalamka2020@gmail.com directly.';
          formStatus.hidden = false;
        }
      }
    });
  }
})();
