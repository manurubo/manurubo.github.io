/* ==========================================================================
   Manuel Ruiz Botella — Interactive Modules
   1. Theme Toggle (Editorial Light / Neutral Carbon Dark)
   2. Reading Progress Hairline & Scrollspy
   3. Proportional Dual-Track Timeline Inspector
   4. Figure Plate Switcher & Keyboard-Navigable Lightbox
   5. Publication Filters & Clipboard Copy
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Theme Toggle
     ------------------------------------------------------------------------ */
  const root = document.documentElement;
  const themeBtn = document.getElementById('theme-toggle');

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    try { localStorage.setItem('mrb-theme-v2', theme); } catch (_) {}
    if (themeBtn) {
      themeBtn.textContent = theme === 'dark' ? 'Light' : 'Dark';
    }
  }

  const savedTheme = (() => {
    try { return localStorage.getItem('mrb-theme-v2'); } catch (_) { return null; }
  })();
  applyTheme(savedTheme || 'light');

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
    });
  }

  /* ------------------------------------------------------------------------
     2. Reading Progress Bar & Scrollspy
     ------------------------------------------------------------------------ */
  const progressBar = document.getElementById('progress-bar');
  const navLinks = document.querySelectorAll('.nav-links a');
  const sections = Array.from(navLinks)
    .map((a) => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  function updateScrollUI() {
    if (progressBar) {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const pct = maxScroll > 0 ? Math.min(100, (window.scrollY / maxScroll) * 100) : 0;
      progressBar.style.width = `${pct}%`;
    }
    if (window.scrollY < 220) {
      navLinks.forEach((a) => a.classList.remove('active'));
    }
  }

  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();

  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            navLinks.forEach((a) => {
              a.classList.toggle('active', a.getAttribute('href') === `#${entry.target.id}`);
            });
          }
        });
      },
      { rootMargin: '-28% 0px -60% 0px' }
    );
    sections.forEach((s) => obs.observe(s));
  }

  /* ------------------------------------------------------------------------
     3. Proportional Dual-Track Timeline
     ------------------------------------------------------------------------ */
  const MILESTONES = {
    bsc: {
      kicker: 'Degrees · 08/2014 – 07/2019',
      title: 'Dual BSc in Computer Engineering & Biotechnology',
      org: 'Universitat Rovira i Virgili (URV), Tarragona',
      bullets: [
        'Completed both degrees in parallel: Computer Engineering (8.16/10, 240 ECTS) and Biotechnology (7.87/10, 240 ECTS).',
        'Computer Engineering thesis (RetiRisk Calc — fuzzy-logic Random Forest + web risk calculator for diabetic retinopathy): 10/10 with Honors.',
        'Biotechnology thesis (VAE + CNN reconstructing metabolites from mass spectra via a 32-D latent space): Runner-up at the Spanish Ministry of Science Archimedes Awards 2019.'
      ],
      facts: [
        { val: '8.16 & 7.87', lbl: 'Dual BSc averages' },
        { val: '10/10 Honors', lbl: 'Computer Eng. thesis' },
        { val: 'Archimedes 2019', lbl: 'Ministry of Science runner-up' }
      ]
    },
    bioinf: {
      kicker: 'Early Research · 06/2017 – 06/2019',
      title: 'Bioinformatician — SEES:lab & ITAKA Research Groups',
      org: 'Universitat Rovira i Virgili (URV), Tarragona',
      bullets: [
        'SEES:lab (2018–2019): built a Variational Autoencoder + CNN model to identify metabolites from tandem mass spectra.',
        'ITAKA (2019): developed a fuzzy-logic Random Forest diagnostic tool for diabetic retinopathy with its own database and web service.',
        'SEES:lab (2017): built a Python/Selenium pipeline and Random Forest classifier for CASMI 2017, placing 6th worldwide (33/45 metabolites identified).'
      ],
      facts: [
        { val: '6th Worldwide', lbl: 'CASMI 2017 (33/45)' },
        { val: 'VAE + CNN', lbl: 'Early MS/MS deep learning' },
        { val: 'Full Stack', lbl: 'First clinical web risk tool' }
      ]
    },
    icu: {
      kicker: 'Clinical Production · 09/2019 – 02/2023',
      title: 'Research Data Scientist — Real-Time Clinical AI in ICU',
      org: 'IISPV / Institut Català de la Salut · Hospital Universitari Joan XXIII, Tarragona',
      bullets: [
        'Designed, containerized (Docker + Django), deployed, and operated real-time clinical decision support tools on private hospital servers used daily by 20 to 30 ICU physicians.',
        'Owned full data and MLOps pipelines: star-schema EHR Data Warehouse, SNOMED/ICD coding, Neo4j knowledge graphs, monthly retraining, pre-production clinical validation gates, and failure monitoring.',
        'Led the mechanical-ventilation AI line autonomously for 18 months (modified-state LSTM predicting mechanical power; IJMI 2024, co-first author).',
        'Co-authored 9 peer-reviewed clinical papers, including Best ICU Paper in Spain (Critical Care, 2021) and an international sepsis study with MIT (Scientific Reports, 2021, second author).'
      ],
      facts: [
        { val: '3.5 Years', lbl: 'Hospital ML in production' },
        { val: '20–30 / day', lbl: 'ICU clinicians using platform' },
        { val: '9 Articles', lbl: 'Incl. MIT collab & SEMICYUC prize' }
      ]
    },
    msc: {
      kicker: 'Graduate Degree · 02/2020 – 01/2022',
      title: 'MSc in Data Science (9.5/10)',
      org: 'Universitat Oberta de Catalunya (UOC) · Completed alongside full-time ICU role',
      bullets: [
        'Graduated with a 9.5/10 overall average across 60 ECTS while operating production ML systems at Hospital Universitari Joan XXIII.',
        'Earned Honors in Deep Learning (9.8/10) and Natural Language Processing (9.0/10), plus 9.8/10 in Advanced Data Mining Models.',
        'MSc thesis focused on real-time clinical decision support for mechanically ventilated ICU patients.'
      ],
      facts: [
        { val: '9.5 / 10', lbl: 'Final MSc grade' },
        { val: '9.8 Honors', lbl: 'Deep Learning' },
        { val: '9.0 Honors', lbl: 'Natural Language Processing' }
      ]
    },
    teach: {
      kicker: 'Teaching & Authorship · 02/2022 – Present',
      title: 'University Lecturer, Thesis Mentor & Textbook Author',
      org: 'Universitat Rovira i Virgili (URV) · UNIR',
      bullets: [
        'Currently teaching Python programming in the BSc in Biomedical Engineering at URV.',
        'Associate Lecturer in Operating Systems Fundamentals at URV (02/2022–02/2023), running practical engineering labs for 50 students.',
        'Supervised internships and BSc theses for 3 undergraduate students.',
        'Authored a graduate course textbook for UNIR covering relational SQL databases and bioinformatics ontologies (SNOMED, Gene Ontology).'
      ],
      facts: [
        { val: 'URV Lecturer', lbl: 'Python & Operating Systems' },
        { val: '3 Theses', lbl: 'Undergraduate mentoring' },
        { val: 'UNIR Book', lbl: 'SQL & bioinformatics ontologies' }
      ]
    },
    phd: {
      kicker: 'Doctoral Research · 03/2023 – Dec 2026 (Thesis Submitted)',
      title: 'PhD Researcher in Molecular Generative & Contrastive AI',
      org: 'SEES:lab, Universitat Rovira i Virgili (URV) · MareNostrum 5 HPC (BSC)',
      bullets: [
        'Thesis submitted Dec 2026 ("Generative and contrastive models for the exploration of chemical space in small-molecule discovery"; defense 8 March 2027), funded by Martí Franquès / INVESTIGO (NextGenerationEU).',
        'CoCoGraph (Nature Machine Intelligence, 2026, first author): constrained graph diffusion with 100% validity, ~10× fewer parameters, web app (cocograph.seeslab.net), and 8.2M open molecules on Zenodo.',
        'CoCoGraph-RL (Ch. 4): 4,538 blinded chemist judgements, dual-head reward model, and GRPO raising GuacaMol KL to 97.3% while cutting expert detectability from 62% to 57%.',
        'Working Fluids (Chemical Engineering Journal, 2026, first author), QuadCoMS (MassSpecGym contrastive SOTA + Procrustes modality-gap alignment + de novo beam search), and a decoupled LangGraph + Qwen3.5-4B multi-agent platform with tool-calling SFT.'
      ],
      facts: [
        { val: 'Nature MI + CEJ', lbl: 'First-author 2026 papers' },
        { val: 'MareNostrum 5', lbl: 'Large-scale HPC training' },
        { val: '8.2M + 4,538', lbl: 'Molecules & blind judgements' }
      ]
    },
    next: {
      kicker: 'Availability · Starting January 2027',
      title: 'Open for AI Scientist & ML Research Engineer Roles',
      org: 'Barcelona, Spain · On-site, Hybrid & Remote',
      bullets: [
        'PhD thesis is already submitted and ready for full-time industry work from January 2027 (formal defense on 8 March 2027).',
        'Core focus: Biotech, Pharma, Computational Chemistry, Materials, Healthtech, and frontier AI teams working on generative/multimodal modeling, evaluation, post-training (RLHF/GRPO/SFT), and production ML.'
      ],
      facts: [
        { val: 'Jan 2027', lbl: 'Available start date' },
        { val: '8 Mar 2027', lbl: 'PhD defense' },
        { val: 'Flexible', lbl: 'On-site · hybrid · remote' }
      ]
    }
  };

  const ganttButtons = document.querySelectorAll('.gantt-bar, .mobile-tl-btn');
  const panel = document.getElementById('milestone-panel');

  function selectMilestone(key) {
    const m = MILESTONES[key];
    if (!m || !panel) return;

    ganttButtons.forEach((btn) => {
      const active = btn.dataset.phase === key;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    panel.innerHTML = `
      <div>
        <div class="ms-kicker">${m.kicker}</div>
        <h3 class="ms-title">${m.title}</h3>
        <div class="ms-org">${m.org}</div>
        <ul class="ms-list">
          ${m.bullets.map((b) => `<li>${b}</li>`).join('')}
        </ul>
      </div>
      <div class="ms-facts">
        ${m.facts.map((f) => `
          <div>
            <div class="ms-fact-val">${f.val}</div>
            <div class="ms-fact-lbl">${f.lbl}</div>
          </div>
        `).join('')}
      </div>
    `;
  }

  ganttButtons.forEach((btn) => {
    btn.addEventListener('click', () => selectMilestone(btn.dataset.phase));
  });
  selectMilestone('phd');

  /* ------------------------------------------------------------------------
     4. Figure Plate Switcher & Keyboard-Navigable Lightbox
     ------------------------------------------------------------------------ */
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const lbTitle = document.getElementById('lightbox-title');
  const lbCaption = document.getElementById('lightbox-caption');
  const lbClose = document.getElementById('lb-close');
  const lbPrev = document.getElementById('lb-prev');
  const lbNext = document.getElementById('lb-next');

  // Collect all 8 thesis figures into an ordered gallery for Prev/Next stepping
  const gallery = [];
  document.querySelectorAll('[data-plate]').forEach((plate) => {
    const tabs = plate.querySelectorAll('.fig-tab');
    if (tabs.length) {
      tabs.forEach((t) => {
        gallery.push({
          src: t.dataset.src,
          title: t.dataset.title,
          caption: t.dataset.caption
        });
      });
    } else {
      const img = plate.querySelector('.figure-canvas img');
      if (img) {
        gallery.push({
          src: img.getAttribute('src'),
          title: img.dataset.title || 'Figure',
          caption: img.dataset.caption || ''
        });
      }
    }
  });

  let currentIdx = 0;

  function renderLightbox(idx) {
    if (!gallery.length) return;
    currentIdx = (idx + gallery.length) % gallery.length;
    const item = gallery[currentIdx];
    lbImg.src = item.src;
    lbImg.alt = item.title;
    lbTitle.textContent = `${item.title} (${currentIdx + 1}/${gallery.length})`;
    lbCaption.textContent = item.caption;
  }

  function openLightboxBySrc(src) {
    const idx = gallery.findIndex((g) => g.src === src);
    renderLightbox(idx >= 0 ? idx : 0);
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lbPrev) lbPrev.addEventListener('click', () => renderLightbox(currentIdx - 1));
  if (lbNext) lbNext.addEventListener('click', () => renderLightbox(currentIdx + 1));
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    else if (e.key === 'ArrowLeft') renderLightbox(currentIdx - 1);
    else if (e.key === 'ArrowRight') renderLightbox(currentIdx + 1);
  });

  document.querySelectorAll('[data-plate]').forEach((plate) => {
    const img = plate.querySelector('.figure-canvas img');
    const captionEl = plate.querySelector('.figure-caption');
    const tabs = plate.querySelectorAll('.fig-tab');
    const zoomBtn = plate.querySelector('.zoom-trigger');
    const canvas = plate.querySelector('.figure-canvas');

    function activeSrc() {
      const activeTab = plate.querySelector('.fig-tab.active');
      return activeTab ? activeTab.dataset.src : img.getAttribute('src');
    }

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        tabs.forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
        img.src = tab.dataset.src;
        if (captionEl && tab.dataset.caption) {
          captionEl.textContent = tab.dataset.caption;
        }
      });
    });

    if (zoomBtn) zoomBtn.addEventListener('click', () => openLightboxBySrc(activeSrc()));
    if (canvas) canvas.addEventListener('click', () => openLightboxBySrc(activeSrc()));
  });

  /* ------------------------------------------------------------------------
     5. Publication Filters
     ------------------------------------------------------------------------ */
  const filters = document.querySelectorAll('.pub-filter');
  const pubRows = document.querySelectorAll('.pub-row');
  const subPublished = document.getElementById('pub-sub-published');
  const subPrep = document.getElementById('pub-sub-prep');
  const publishedList = document.getElementById('published-list');
  const prepList = document.getElementById('prep-list');

  filters.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.filter;
      filters.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      pubRows.forEach((row) => {
        let visible = true;
        if (mode === 'chem') visible = row.dataset.domain === 'chem';
        else if (mode === 'clinical') visible = row.dataset.domain === 'clinical';
        else if (mode === 'lead') visible = row.dataset.lead === 'true';
        row.classList.toggle('hidden', !visible);
      });

      const nPub = publishedList.querySelectorAll('.pub-row:not(.hidden)').length;
      const nPrep = prepList.querySelectorAll('.pub-row:not(.hidden)').length;
      subPublished.style.display = nPub ? '' : 'none';
      subPrep.style.display = nPrep ? '' : 'none';
    });
  });

  /* ------------------------------------------------------------------------
     6. Copy Email with Quiet Toast
     ------------------------------------------------------------------------ */
  const toast = document.getElementById('toast');
  let toastTimer = null;

  function showToast(text) {
    if (!toast) return;
    toast.textContent = text;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
  }

  document.querySelectorAll('.copy-email-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const email = btn.dataset.email || 'manuel.ruiz.botella@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
        showToast(`Copied ${email}`);
      } catch (_) {
        showToast(email);
      }
    });
  });
})();
