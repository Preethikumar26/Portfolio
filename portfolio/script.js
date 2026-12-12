// ================= SPLASH SCREEN =================
window.addEventListener("load", () => {
  const splash = document.getElementById("splashScreen");
  if (!splash) return;
  setTimeout(() => {
    splash.classList.add("hidden");
  }, 2500);
});

// ================= QUOTE CAROUSEL =================
(function () {
  const carousel = document.querySelector(".quote-carousel");
  if (!carousel) return;

  const slides = carousel.querySelectorAll(".quote-slide");
  const dots = carousel.querySelectorAll(".quote-dot");
  if (slides.length < 2) return;

  let current = 0;
  const intervalMs = 3500;

  slides.forEach((slide, index) => {
    slide.classList.toggle("active", index === 0);
    slide.classList.remove("fade-out");
  });

  dots.forEach((dot, index) => {
    dot.classList.toggle("active", index === 0);
  });

  function showSlide(index) {
    slides[current].classList.add("fade-out");
    if (dots[current]) {
      dots[current].classList.remove("active");
    }

    setTimeout(() => {
      slides[current].classList.remove("active", "fade-out");
      current = index;
      slides[current].classList.add("active");
      if (dots[current]) {
        dots[current].classList.add("active");
      }
    }, 500);
  }

  setInterval(() => {
    showSlide((current + 1) % slides.length);
  }, intervalMs);
})();

// ================= DARK MODE TOGGLE =================
const themeToggle = document.getElementById("themeToggle");

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  themeToggle.checked = true;
}

themeToggle.addEventListener("change", () => {
  if (themeToggle.checked) {
    document.body.classList.add("dark");
    localStorage.setItem("theme", "dark");
  } else {
    document.body.classList.remove("dark");
    localStorage.setItem("theme", "light");
  }
});

// ================= ACTIVE NAV LINK =================
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav a");
const navContainer = document.querySelector(".nav");
const navToggle = document.getElementById("navToggle");

if (navContainer && navToggle) {
  navToggle.addEventListener("click", () => {
    const isOpen = navContainer.classList.toggle("menu-open");
    navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navContainer.classList.remove("menu-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 768) {
      navContainer.classList.remove("menu-open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });

  // Close menu when clicking or touching outside the nav area
  document.addEventListener("click", (e) => {
    if (!navContainer.classList.contains("menu-open")) return;
    const target = e.target;
    if (!navContainer.contains(target) && target !== navToggle) {
      navContainer.classList.remove("menu-open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });

  document.addEventListener("touchstart", (e) => {
    if (!navContainer.classList.contains("menu-open")) return;
    const target = e.target;
    if (!navContainer.contains(target) && target !== navToggle) {
      navContainer.classList.remove("menu-open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });
}

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (window.scrollY >= sectionTop - 200) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});

// ================= SMOOTH SCROLL =================
navLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const targetId = link.getAttribute("href");
    const targetSection = document.querySelector(targetId);

    if (targetSection) {
      targetSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// ================= PROJECT SECTION SLIDER =================
const projectsTrack = document.querySelector(".projects-track");
const projectsPrev = document.querySelector(".projects-prev");
const projectsNext = document.querySelector(".projects-next");
const projectsSlider = document.querySelector(".projects-slider");
const toggleProjectsView = document.getElementById("toggleProjectsView");

if (projectsTrack && projectsPrev && projectsNext && projectsSlider) {
  const projectCards = Array.from(
    projectsTrack.querySelectorAll(".project-card"),
  );
  let currentProjectIndex = 0;
  let isAllView = false;

  function visibleCards() {
    return window.innerWidth <= 768 ? 1 : 2;
  }

  function projectCount() {
    return projectCards.length;
  }

  function canSlide() {
    return projectCount() > visibleCards();
  }

  function getStepWidth() {
    const firstCard = projectCards[0];
    if (!firstCard) return 0;
    const gap = parseFloat(getComputedStyle(projectsTrack).gap || "0");
    return firstCard.getBoundingClientRect().width + gap;
  }

  function setArrowState() {
    const disableArrows = !canSlide() || isAllView;
    projectsPrev.disabled = disableArrows;
    projectsNext.disabled = disableArrows;
  }

  function maxProjectIndex() {
    return Math.max(0, projectCount() - visibleCards());
  }

  function updateSlider() {
    if (isAllView) {
      projectsTrack.style.transform = "none";
      setArrowState();
      return;
    }

    const safeIndex = Math.min(currentProjectIndex, maxProjectIndex());
    currentProjectIndex = Math.max(0, safeIndex);
    const stepWidth = getStepWidth();

    if (!stepWidth || !canSlide()) {
      projectsTrack.style.transform = "translateX(0)";
      setArrowState();
      return;
    }

    projectsTrack.style.transform = `translateX(-${currentProjectIndex * stepWidth}px)`;
    setArrowState();
  }

  projectsPrev.addEventListener("click", () => {
    if (isAllView || !canSlide()) return;

    currentProjectIndex =
      currentProjectIndex <= 0 ? maxProjectIndex() : currentProjectIndex - 1;
    updateSlider();
  });

  projectsNext.addEventListener("click", () => {
    if (isAllView || !canSlide()) return;

    currentProjectIndex =
      currentProjectIndex >= maxProjectIndex() ? 0 : currentProjectIndex + 1;
    updateSlider();
  });

  if (toggleProjectsView) {
    toggleProjectsView.addEventListener("click", () => {
      isAllView = !isAllView;
      projectsSlider.classList.toggle("show-all", isAllView);
      toggleProjectsView.textContent = isAllView ? "Back" : "View All Projects";
      updateSlider();
    });
  }

  window.addEventListener("resize", () => {
    updateSlider();
  });

  updateSlider();
}

// ================= KEY HIGHLIGHTS SLIDER =================
const highlightsTrack = document.querySelector(".highlights-track");
const highlightsPrev = document.querySelector(".highlights-prev");
const highlightsNext = document.querySelector(".highlights-next");
const highlightsSlider = document.querySelector(".highlights-slider");
const toggleHighlightsView = document.getElementById("toggleHighlightsView");

if (highlightsTrack && highlightsPrev && highlightsNext && highlightsSlider) {
  const highlightCards = Array.from(
    highlightsTrack.querySelectorAll(".highlight-card"),
  );
  let highlightOffsetPx = 0;
  let isHighlightsAllView = false;
  let highlightsRafId = null;
  let highlightsLastFrameTime = 0;
  const highlightsAutoSlideSpeedPxPerSec = 36;

  function visibleHighlights() {
    return window.innerWidth <= 768 ? 1 : 2;
  }

  function maxHighlightIndex() {
    return Math.max(0, highlightCards.length - visibleHighlights());
  }

  function hasHighlightSlidingRange() {
    return maxHighlightIndex() > 0;
  }

  function goNextHighlight() {
    if (isHighlightsAllView || !hasHighlightSlidingRange()) return;
    highlightOffsetPx += getStepWidth();
    updateHighlightsSlider();
  }

  function goPrevHighlight() {
    if (isHighlightsAllView || !hasHighlightSlidingRange()) return;
    highlightOffsetPx = Math.max(0, highlightOffsetPx - getStepWidth());
    updateHighlightsSlider();
  }

  function getStepWidth() {
    const firstCard = highlightCards[0];
    if (!firstCard) return 0;
    const gap = parseFloat(getComputedStyle(highlightsTrack).gap || "0");
    return firstCard.getBoundingClientRect().width + gap;
  }

  function advanceHighlightByOne() {
    const first = highlightsTrack.firstElementChild;
    if (!first) return;
    highlightsTrack.appendChild(first);
  }

  function rewindHighlightByOne() {
    const last = highlightsTrack.lastElementChild;
    if (!last) return;
    highlightsTrack.insertBefore(last, highlightsTrack.firstElementChild);
  }

  function applyHighlightsOffset() {
    highlightsTrack.style.transform = `translateX(-${highlightOffsetPx}px)`;
  }

  function normalizeHighlightsOffset() {
    const stepWidth = getStepWidth();
    if (!stepWidth) return;

    while (highlightOffsetPx >= stepWidth) {
      highlightOffsetPx -= stepWidth;
      advanceHighlightByOne();
    }

    while (highlightOffsetPx < 0) {
      rewindHighlightByOne();
      highlightOffsetPx += stepWidth;
    }
  }

  function animationTick(timestamp) {
    if (!highlightsLastFrameTime) {
      highlightsLastFrameTime = timestamp;
    }

    const deltaSec = (timestamp - highlightsLastFrameTime) / 1000;
    highlightsLastFrameTime = timestamp;

    if (
      !isHighlightsAllView &&
      hasHighlightSlidingRange() &&
      !document.hidden
    ) {
      highlightOffsetPx += highlightsAutoSlideSpeedPxPerSec * deltaSec;
      normalizeHighlightsOffset();
      applyHighlightsOffset();
    }

    highlightsRafId = requestAnimationFrame(animationTick);
  }

  function stopHighlightsAutoplay() {
    if (highlightsRafId) {
      cancelAnimationFrame(highlightsRafId);
      highlightsRafId = null;
    }
    highlightsLastFrameTime = 0;
  }

  function startHighlightsAutoplay() {
    stopHighlightsAutoplay();
    if (isHighlightsAllView || !hasHighlightSlidingRange()) return;
    highlightsRafId = requestAnimationFrame(animationTick);
  }

  function updateHighlightsSlider() {
    if (isHighlightsAllView) {
      highlightOffsetPx = 0;
      highlightsTrack.style.transform = "none";
      highlightsPrev.disabled = true;
      highlightsNext.disabled = true;
      return;
    }

    normalizeHighlightsOffset();
    applyHighlightsOffset();

    const disableArrows = !hasHighlightSlidingRange();
    highlightsPrev.disabled = disableArrows;
    highlightsNext.disabled = disableArrows;
  }

  highlightsPrev.addEventListener("click", () => {
    goPrevHighlight();
  });

  highlightsNext.addEventListener("click", () => {
    goNextHighlight();
  });

  if (toggleHighlightsView) {
    toggleHighlightsView.addEventListener("click", () => {
      isHighlightsAllView = !isHighlightsAllView;
      highlightsSlider.classList.toggle("show-all", isHighlightsAllView);
      toggleHighlightsView.textContent = isHighlightsAllView
        ? "Back"
        : "View All Highlights";
      updateHighlightsSlider();
      startHighlightsAutoplay();
    });
  }

  window.addEventListener("resize", () => {
    highlightOffsetPx = 0;
    updateHighlightsSlider();
    startHighlightsAutoplay();
  });

  updateHighlightsSlider();
  startHighlightsAutoplay();
}

// ================= PROJECT DETAILS MODAL =================
const projectModal = document.getElementById("projectModal");
const projectClose = document.querySelector(".project-close");
const projectTitle = document.getElementById("projectTitle");
const projectTitleTag = document.getElementById("projectTitleTag");
const projectSubtitle = document.getElementById("projectSubtitle");
const projectDescription = document.getElementById("projectDescription");
const projectOutcomeSection = document.getElementById("projectOutcomeSection");
const projectTools = document.getElementById("projectTools");
const projectSoftware = document.getElementById("projectSoftware");
const projectScreenshots = document.getElementById("projectScreenshots");
const projectModalRight = document.querySelector(".project-modal-right");
const modalRightHeading = document.getElementById("modalRightHeading");
const projectMetaRight = document.querySelector(".project-modal-meta-right");
const projectScreenshotLabel = document.getElementById(
  "projectScreenshotLabel",
);
const projectShotPrev = document.getElementById("projectShotPrev");
const projectShotNext = document.getElementById("projectShotNext");
const projectShotControls = document.querySelector(".project-shot-controls");
const detailButtons = document.querySelectorAll(".details-btn");
const projectConceptsCard = document.getElementById("projectConceptsCard");
const projectConceptsList = document.getElementById("projectConceptsList");
const projectActions = document.getElementById("projectActions");
const projectPaperLink = document.getElementById("projectPaperLink");
const projectGithubLink = document.getElementById("projectGithubLink");
let projectShotIndex = 0;
let projectShotTimer;
let currentProjectKey = "";

function renderList(container, items) {
  if (!container) return;
  container.innerHTML = "";
  items
    .map((item) => item.trim())
    .filter(Boolean)
    .forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      container.appendChild(li);
    });
}

function renderScreenshots(files) {
  if (!projectScreenshots) return;
  projectScreenshots.innerHTML = "";
  const validFiles = files.map((file) => file.trim()).filter(Boolean);

  if (projectModalRight) {
    projectModalRight.style.display = validFiles.length ? "block" : "none";
  }

  validFiles.forEach((file) => {
    const img = document.createElement("img");
    img.src = file;
    img.alt = "Project Screenshot";
    img.classList.add("project-shot");
    projectScreenshots.appendChild(img);
  });

  projectShotIndex = 0;
  if (validFiles.length) {
    updateProjectShot();
  }
}

function updateProjectShot() {
  if (!projectScreenshots) return;
  const shots = projectScreenshots.querySelectorAll(".project-shot");
  shots.forEach((shot, index) => {
    shot.classList.toggle("active", index === projectShotIndex);
  });
  if (currentProjectKey === "nimirndhu" && projectScreenshotLabel) {
    const labels = [
      "Regional Level Bootcamp Certificate (Student Innovator | 2025–2026)",
      "Bootcamp Learning Certificate (Day 2)",
      "Bootcamp Participation Certificate (Day 1)",
    ];
    projectScreenshotLabel.textContent = labels[projectShotIndex] || "";
  }
}

function moveProjectShot(step) {
  if (!projectScreenshots) return;
  const shots = projectScreenshots.querySelectorAll(".project-shot");
  if (!shots.length) return;
  projectShotIndex = (projectShotIndex + step + shots.length) % shots.length;
  updateProjectShot();
}

function startProjectShotAuto() {
  stopProjectShotAuto();
  projectShotTimer = setInterval(() => {
    moveProjectShot(1);
  }, 3000);
}

function stopProjectShotAuto() {
  if (projectShotTimer) {
    clearInterval(projectShotTimer);
  }
}

detailButtons.forEach((button) => {
  button.addEventListener("click", () => {
    // If this button is wired to a standalone page, navigate there instead
    if (button.dataset.page) {
      window.location.href = button.dataset.page;
      return;
    }

    if (!projectModal) return;

    const projectKey = button.dataset.project || "";
    currentProjectKey = projectKey;
    // Detect if this details button came from the Key Highlights slider
    const openedFromHighlights = !!button.closest(".highlight-card");

    if (projectTitle) {
      projectTitle.textContent = button.dataset.title || "Project Details";
    }

    if (projectTitleTag) {
      projectTitleTag.textContent = "";
      projectTitleTag.style.display = "none";
    }

    if (projectSubtitle) {
      let subtitle = button.dataset.subtitle || "";
      if (!subtitle && projectKey === "payroll") {
        subtitle = "Web-Based Application | Full Stack Project";
      } else if (!subtitle && projectKey === "flight") {
        subtitle = "Data-Driven Application | Analytics Project";
      } else if (!subtitle && projectKey === "trend") {
        subtitle = "Food Retail Analytics | Business Intelligence Project";
      } else if (!subtitle && projectKey === "ieee") {
        subtitle = "Research Publication | IEEE Conference";
      } else if (!subtitle && projectKey === "ideacamp") {
        subtitle = "Innovation Challenge | Idea Presentation";
      } else if (!subtitle && projectKey === "tictac") {
        subtitle = "Logic-Based Game | Java GUI Project";
      } else if (!subtitle && projectKey === "palmera") {
        subtitle = "Farmer-Friendly Assistance App | Android Project";
      } else if (!subtitle && projectKey === "nimirndhu") {
        subtitle = "Innovation & Entrepreneurship | Regional Level Qualifier";
      }
      projectSubtitle.textContent = subtitle;
      projectSubtitle.style.display = subtitle ? "block" : "none";
    }

    if (projectDescription) {
      if (projectKey === "payroll") {
        projectDescription.innerHTML = `
          <p class="project-quote">“Every payslip carries a story of effort.”</p>
          <p><span class="project-section-heading">Overview</span><br>
          A web-based Payroll Management System that automates employee salary processing using attendance, leave, and payroll rules. It is designed to cut down manual work and improve accuracy.</p>
          <p><span class="project-section-heading">Key Highlights</span><br>
          <strong>Admin:</strong> manage employees, attendance, leaves, and generate payslips.<br>
          <strong>Employee:</strong> view attendance, salary details, and download payslips.<br>
          <strong>System:</strong> automatically calculates gross pay, deductions, tax, and net salary.</p>
          <p><span class="project-section-heading">Outcome</span><br>
          • Less manual effort and fewer payroll errors.<br>
          • Clear and transparent salary process for both admin and employees.</p>
        `;
      } else if (projectKey === "flight") {
        projectDescription.innerHTML = `
          <p class="project-quote">“Every minute saved makes a journey smoother.”</p>
          <p><span class="project-section-heading">Overview</span><br>
          A data-driven system that uses past flight records to predict delays and show when and why they are likely to happen.<br>
          The system provides insights that help improve planning and reduce unexpected disruptions.</p>
          <p><span class="project-section-heading">Key Highlights</span><br>
          • Uses historical flight data with key features like route and carrier<br>
          • Considers weather, time of day, and airport traffic<br>
          • Visualizes delay trends using charts and graphs<br>
          • Supports better scheduling and operational efficiency</p>
          <p><span class="project-section-heading">Outcome</span><br>
          • Less uncertainty in travel planning<br>
          • Better, data-backed decisions for airlines and passengers<br>
          • Enhanced efficiency in managing flight schedules</p>
        `;
      } else if (projectKey === "trend") {
        projectDescription.innerHTML = `
          <p class="project-quote">“Better insights lead to better choices.”</p>
          <p><span class="project-section-heading">Overview</span><br>
          A Food Retail Analytics Dashboard that studies sales data to understand customer preferences, seasonal demand, and product performance.<br>
          The system helps retailers make smarter decisions to improve sales and customer satisfaction.</p>
          <p><span class="project-section-heading">Key Highlights</span><br>
          • Tracks seasonal demand and customer buying patterns<br>
          • Supports better shelf space and inventory planning<br>
          • Identifies high-demand and low-performing products<br></p>
          <p><span class="project-section-heading">Outcome</span><br>
          • Clear view of customer preferences<br>
          • Stronger, analytics-driven business decisions<br>
          • Better planning for seasonal demand and stock</p>
        `;
      } else if (projectKey === "sih") {
        projectDescription.innerHTML = `
          <p class="project-quote">“When citizens act, systems respond — and real change begins.”</p>
          <p><span class="project-section-heading">Overview</span><br>
          Participated in <strong>Smart India Hackathon (SIH) 2025</strong> by developing <strong>Drop2Life</strong>, a civic-tech prototype for rural water management.</p>
          <p><span class="project-section-heading">Problem Statement</span><br>
          Designed a digital solution to improve rural water issue reporting and complaint management.</p>
        `;
      } else if (projectKey === "ieee") {
        projectDescription.innerHTML = `

          <p class="project-quote">“From a real-world solution to a recognized research contribution.”</p>
          <p><span class="project-section-heading">Overview</span><br>
          LocalHive is a location-based platform that simplifies finding and booking trusted local service providers. The project was later extended into an IEEE Conference Publication.</p>
          <p><span class="project-section-heading">Outcome</span><br>
          • Published at IEEE AICARE 2025<br>
          • Strengthened research and technical documentation<br>
          • Bridged project development with academic research</p>
        `;
      } else if (projectKey === "ideacamp") {
        projectDescription.innerHTML = `
<p class="project-quote">
  “When an idea is clear, even a single pitch can create impact.”
</p>

<p>
  <span class="project-section-heading">Overview</span><br>
  Presented a practical, solution-driven idea at <strong>Ideacamp</strong>, conducted by the <strong>ECE Department</strong>.
</p>

<p>
  <span class="project-section-heading">Outcome</span><br>
  • <strong>1st Prize (₹1500)</strong> – M.Kumarasamy College of Engineering, Karur<br>
  • Recognized for innovation and effective idea presentation
</p>
        `;
      } else if (projectKey === "tictac") {
        projectDescription.innerHTML = `
          <p class="project-quote">“Every move carries a choice, every choice shapes the result.”</p>
          <p><span class="project-section-heading">Overview</span><br>
          A Tic Tac Toe Game built using Java and Swing that offers an interactive, user-friendly interface with both two-player mode and AI opponent. </p>
          <p><span class="project-section-heading">Key Highlights</span><br>
          • Two-player and AI gameplay options.<br>
          • Interactive Java Swing graphical interface.<br>
          • Score tracking, multiple rounds, and winning-line detection.<br>
          • Clear status messages and prompts to guide each move.<br>
          • Simple, logic-based gameplay that encourages strategic thinking.</p>
          <p><span class="project-section-heading">Outcome</span><br>
          • Improved skills in Java GUI and event-driven programming.<br>
          • Better problem-solving and logical thinking.<br>
          • Hands-on experience building a complete mini-project from UI to logic.</p>
        `;
      } else if (projectKey === "palmera") {
        projectDescription.innerHTML = `
          <p class="project-quote">“Empowering farmers through technology for smarter and sustainable agriculture.”</p>
          <p><span class="project-section-heading">Overview</span><br>
          PalmEra is a smart agriculture mobile application developed to support oil palm farmers. It focuses on improving farmer awareness and decision-making through a simple and user-friendly digital platform.<br>
          <p><span class="project-section-heading">Key Features</span><br>
          • Oil palm cultivation guidance<br>
          • Land suitability analysis<br>
          • Government scheme information<br>
          • Voice assistance support<br>
          • Firebase integration<br>
          • User-friendly Android application</p>
          <p><span class="project-section-heading">Outcome</span><br>
          • Supports better agricultural decision-making<br>
          • Makes useful farming information easier to understand and use</p>
        `;
      } else if (projectKey === "nimirndhu") {
        // Header overrides
        if (projectTitle) {
          projectTitle.textContent = "Nimirndhu Nil Hackathon 2025–2026";
        }
        if (projectSubtitle) {
          projectSubtitle.textContent =
            "Innovation & Entrepreneurship | Regional Level Qualifier";
          projectSubtitle.style.display = "block";
        }

        // Left side: Quote + Overview + Key Highlights (matching Overview font type & size)
        projectDescription.innerHTML = `
          <p class="project-quote">“An idea grows stronger when it is challenged, refined, and brought to life.”</p>

          <p><span class="project-section-heading">Overview</span><br>
          Qualified for the Regional Level of Nimirndhu Nil Hackathon 2025–2026 with <strong style="color: var(--primary);">PalmEra</strong>, a digital decision-support solution for sustainable oil palm farming.</p>

          <p><span class="project-section-heading">Key Highlights</span><br>
          • <strong style="color: var(--primary);">Regional Level Qualifier</strong><br>
          • Developed and presented <strong style="color: var(--primary);">PalmEra</strong><br>
          • Participated in the 3-Day Regional Level Bootcamp at Dindigul<br>
          • Received Master Trainer &amp; Expert Mentoring<br>
          • Refined the solution, business model &amp; impact<br>
          • Presented the working prototype before the jury</p>
        `;
      } else {
        projectDescription.textContent = button.dataset.description || "";
      }
    }

    if (projectScreenshotLabel) {
      let label = "";

      if (projectKey === "ieee") {
        label = "IEEE Conference Certificate (AICARE 2025)";
      }

      projectScreenshotLabel.textContent = label;
      projectScreenshotLabel.style.display = label ? "block" : "none";
    }

    if (projectConceptsList && projectConceptsCard) {
      projectConceptsList.innerHTML = "";
      projectConceptsCard.style.display = "none";

      if (projectKey === "payroll") {
        ["Authentication", "Form Handling", "CRUD Operations"].forEach(
          (concept) => {
            const li = document.createElement("li");
            li.textContent = concept;
            projectConceptsList.appendChild(li);
          },
        );
        projectConceptsCard.style.display = "block";
      } else if (projectKey === "flight") {
        [
          "Data Analysis & Preprocessing",
          "Data Visualization",
          "Predictive Analytics",
        ].forEach((concept) => {
          const li = document.createElement("li");
          li.textContent = concept;
          projectConceptsList.appendChild(li);
        });
        projectConceptsCard.style.display = "block";
      } else if (projectKey === "trend") {
        [
          "Business Intelligence",
          "Data Analysis",
          "Data Visualization",
          "Retail Analytics",
        ].forEach((concept) => {
          const li = document.createElement("li");
          li.textContent = concept;
          projectConceptsList.appendChild(li);
        });
        projectConceptsCard.style.display = "block";
      } else if (projectKey === "ieee") {
        // No concepts section for IEEE (keep layout compact for publication details)
        projectConceptsCard.style.display = "none";
      } else if (projectKey === "ideacamp") {
        // No concepts section for Ideacamp (keep layout compact)
        projectConceptsCard.style.display = "none";
      } else if (projectKey === "tictac") {
        [
          "Object-Oriented Programming",
          "Event Handling",
          "Game Logic Design",
          "GUI Development",
        ].forEach((concept) => {
          const li = document.createElement("li");
          li.textContent = concept;
          projectConceptsList.appendChild(li);
        });
        projectConceptsCard.style.display = "block";
      } else if (projectKey === "palmera") {
        [
          "Android App Development",
          "Firebase Integration",
          "Voice Assistance",
          "Farmer Support Tools",
        ].forEach((concept) => {
          const li = document.createElement("li");
          li.textContent = concept;
          projectConceptsList.appendChild(li);
        });
        projectConceptsCard.style.display = "block";
      } else if (projectKey === "nimirndhu") {
        // No concepts section for Nimirndhu Nil (keep layout compact)
        projectConceptsCard.style.display = "none";
      }
    }

    if (projectActions) {
      if (projectKey === "ieee") {
        projectActions.style.display = "flex";
        if (projectPaperLink) {
          projectPaperLink.href =
            "https://ieeexplore.ieee.org/document/11402744";
        }
        if (projectGithubLink) {
          projectGithubLink.href =
            "https://github.com/Preethikumar26/Local-Hive";
        }
      } else {
        projectActions.style.display = "none";
      }
    }

    // Technologies & Software
    renderList(projectTools, (button.dataset.tools || "").split(","));
    renderList(projectSoftware, (button.dataset.software || "").split(","));

    const journeySection = document.getElementById("projectJourneySection");
    if (journeySection) {
      journeySection.innerHTML = "";
      journeySection.style.display = "none";
    }

    if (projectKey === "ideacamp") {
      if (projectModal) {
        projectModal.classList.remove("sih-compact");
      }

      // Title tag pill for Ideacamp
      if (projectTitleTag) {
        projectTitleTag.textContent = "🏆 Winner | ₹1500 Prize | Ideacamp";
        projectTitleTag.style.display = "inline-flex";
      }

      // Make modal single-column and narrower for Ideacamp
      if (projectModal) {
        projectModal.classList.add("single-column");
      }

      // Hide the entire right panel for Ideacamp (left side only)
      if (projectModalRight) {
        projectModalRight.style.display = "none";
      }

      // Hide Technologies / Software / Concepts for Ideacamp
      if (projectMetaRight) {
        projectMetaRight.style.display = "none";
      }
      if (projectConceptsCard) {
        projectConceptsCard.style.display = "none";
      }

      // Hide default screenshot label and controls for Ideacamp
      if (projectScreenshotLabel) {
        projectScreenshotLabel.style.display = "none";
      }
      if (projectShotPrev) {
        projectShotPrev.style.display = "none";
      }
      if (projectShotNext) {
        projectShotNext.style.display = "none";
      }
    } else if (projectKey === "sih") {
      // Two-column layout for SIH with a right-side summary card
      if (projectModal) {
        projectModal.classList.remove("single-column");
        projectModal.classList.add("sih-compact");
      }

      if (projectModalRight) {
        projectModalRight.style.display = "block";
      }

      // Right column: show Solution (top) and Outcome (below). Remove screenshots card.
      if (modalRightHeading) {
        modalRightHeading.style.display = "none";
      }

      if (projectOutcomeSection) {
        projectOutcomeSection.innerHTML = `
          <div style="margin-bottom: 10px;">
            <p style="margin: 0 0 6px 0;"><span class="project-section-heading">Solution</span></p>
            <ul style="margin: 0 0 10px 20px; padding: 0; color: var(--text-light); line-height: 1.6;">
              <li>GPS-based issue reporting</li>
              <li>Citizen complaint tracking</li>
              <li>Faster issue resolution</li>
            </ul>
          </div>
          <div>
            <p style="margin: 0 0 6px 0;"><span class="project-section-heading">Outcome</span></p>
            <ul style="margin: 0 0 0 20px; padding: 0; color: var(--text-light); line-height: 1.6;">
              <li>Built a working prototype</li>
              <li>Presented at <strong>SIH 2025</strong></li>
              <li>Strengthened teamwork &amp; problem-solving</li>
            </ul>
          </div>
          <div style="margin-top: 14px;">
            <a href="https://github.com/PraveenaaKannan/Drop2Life" class="project-action-btn project-action-primary" id="sihProjectLink" target="_blank" rel="noopener noreferrer">
              <i class="fa-brands fa-github"></i> View Project
            </a>
          </div>
        `;
      }

      // Keep Technologies/Software visible, hide Concepts for SIH
      if (projectMetaRight) {
        projectMetaRight.style.display = "flex";
      }
      if (projectConceptsCard) {
        projectConceptsCard.style.display = "none";
      }

      // Remove / hide screenshot card and related controls for SIH
      if (projectScreenshots) {
        projectScreenshots.innerHTML = "";
        projectScreenshots.style.display = "none";
      }
      if (projectShotControls) {
        projectShotControls.style.display = "none";
      }
      if (projectScreenshotLabel) {
        projectScreenshotLabel.style.display = "none";
      }
      if (projectShotPrev) {
        projectShotPrev.style.display = "none";
      }
      if (projectShotNext) {
        projectShotNext.style.display = "none";
      }
      if (projectActions) {
        projectActions.style.display = "none";
      }
    } else if (projectKey === "ieee") {
      // Two-column layout for IEEE with a right-side Publication Details card
      if (projectModal) {
        projectModal.classList.remove("sih-compact");
        projectModal.classList.remove("single-column");
      }

      if (projectModalRight) {
        projectModalRight.style.display = "block";
      }

      if (modalRightHeading) {
        modalRightHeading.textContent = "Certificate";
        modalRightHeading.style.display = "block";
      }

      // Empty right-side outcome section since outcome is now on the left side
      if (projectOutcomeSection) {
        projectOutcomeSection.innerHTML = "";
      }

      // Right top: Certification card matching the reference image (.project-shot-carousel)
      if (projectScreenshots) {
        projectScreenshots.style.display = "block";
        projectScreenshots.style.height = "";
        projectScreenshots.style.minHeight = "";
        projectScreenshots.style.background = "";
        projectScreenshots.style.border = "";
        projectScreenshots.style.borderRadius = "";
        projectScreenshots.style.padding = "";
        projectScreenshots.style.cursor = "pointer";
        projectScreenshots.innerHTML = `
          <img src="Conference.png" alt="IEEE AICARE 2025 Certificate" style="width: 100%; height: 100%; object-fit: contain; display: block; border-radius: 10px;" />
        `;

        // Click to view certificate in full lightbox
        projectScreenshots.onclick = () => {
          const lightbox = document.createElement("div");
          lightbox.style.cssText =
            "position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0, 0, 0, 0.85); display: flex; align-items: center; justify-content: center; z-index: 2000; cursor: pointer;";
          const img = document.createElement("img");
          img.src = "Conference.png";
          img.alt = "IEEE AICARE 2025 Certificate";
          img.style.cssText =
            "max-width: 90%; max-height: 90%; border-radius: 12px; box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);";
          lightbox.appendChild(img);
          lightbox.addEventListener("click", () => lightbox.remove());
          document.body.appendChild(lightbox);
        };
      }

      // Hide Technologies / Software and Concepts for IEEE
      if (projectMetaRight) {
        projectMetaRight.style.display = "none";
      }
      if (projectConceptsCard) {
        projectConceptsCard.style.display = "none";
      }

      // No screenshot label or arrows for IEEE
      if (projectScreenshotLabel) {
        projectScreenshotLabel.style.display = "none";
      }
      if (projectShotPrev) {
        projectShotPrev.style.display = "none";
      }
      if (projectShotNext) {
        projectShotNext.style.display = "none";
      }
      if (projectShotControls) {
        projectShotControls.style.display = "none";
      }

      // Show ONLY View IEEE Paper button directly below the certificate card
      if (projectActions) {
        projectActions.style.display = "flex";
        projectActions.style.justifyContent = "flex-start";
        projectActions.style.marginTop = "14px";
        if (projectPaperLink) {
          projectPaperLink.style.display = "inline-flex";
          projectPaperLink.href =
            "https://ieeexplore.ieee.org/document/11402744";
        }
        if (projectGithubLink) {
          projectGithubLink.style.display = "none";
        }
      }
    } else if (projectKey === "nimirndhu") {
      // Two-column layout for Nimirndhu Nil
      if (projectModal) {
        projectModal.classList.remove("sih-compact");
        projectModal.classList.remove("single-column");
      }

      if (projectModalRight) {
        projectModalRight.style.display = "block";
      }

      if (modalRightHeading) {
        modalRightHeading.textContent = "Certificate";
        modalRightHeading.style.display = "block";
      }

      if (projectOutcomeSection) {
        projectOutcomeSection.innerHTML = "";
        projectOutcomeSection.style.display = "none";
      }

      // 1. Certificate card carousel matching project section card (.project-shot-carousel)
      if (projectScreenshots) {
        projectScreenshots.style.display = "block";
        projectScreenshots.style.height = "";
        projectScreenshots.style.minHeight = "";
        projectScreenshots.style.background = "";
        projectScreenshots.style.border = "";
        projectScreenshots.style.borderRadius = "";
        projectScreenshots.style.padding = "";
        projectScreenshots.style.cursor = "pointer";

        renderScreenshots(["day3.jpeg", "day2.jpeg", "day1.jpeg"]);
        startProjectShotAuto();

        projectScreenshots.onclick = () => {
          const activeImg =
            projectScreenshots.querySelector(".project-shot.active") ||
            projectScreenshots.querySelector("img");
          if (!activeImg) return;
          const lightbox = document.createElement("div");
          lightbox.style.cssText =
            "position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0, 0, 0, 0.85); display: flex; align-items: center; justify-content: center; z-index: 2000; cursor: pointer;";
          const img = document.createElement("img");
          img.src = activeImg.src;
          img.alt = "Nimirndhu Nil Certificate";
          img.style.cssText =
            "max-width: 90%; max-height: 90%; border-radius: 12px; box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);";
          lightbox.appendChild(img);
          lightbox.addEventListener("click", () => lightbox.remove());
          document.body.appendChild(lightbox);
        };
      }

      if (projectScreenshotLabel) {
        projectScreenshotLabel.style.display = "none";
      }

      if (projectShotControls) {
        projectShotControls.style.display = "flex";
      }
      if (projectShotPrev) {
        projectShotPrev.style.display = "inline-flex";
      }
      if (projectShotNext) {
        projectShotNext.style.display = "inline-flex";
      }

      // 2. Hackathon Journey matching Technologies & Software format from project section
      const journeySection = document.getElementById("projectJourneySection");
      if (journeySection) {
        journeySection.style.display = "block";
        journeySection.innerHTML = `
          <div class="project-modal-meta project-modal-meta-right" style="margin-top: 18px; margin-bottom: 0;">
            <div class="project-tech-block">
              <h4>Hackathon Journey</h4>
              <ul>
                <li>Idea Submission</li>
                <li>Shortlisting</li>
                <li>Ideation Camp</li>
                <li>Regional Bootcamp</li>
                <li>Mentoring</li>
                <li>Prototype &amp; Pitch</li>
              </ul>
            </div>
          </div>
        `;
      }

      // Hide unused sections for Nimirndhu Nil
      if (projectMetaRight) {
        projectMetaRight.style.display = "none";
      }
      if (projectConceptsCard) {
        projectConceptsCard.style.display = "none";
      }
      if (projectActions) {
        projectActions.style.display = "none";
      }
    } else {
      // Ensure normal width/layout for non-Ideacamp projects
      if (projectModal) {
        projectModal.classList.remove("sih-compact");
        projectModal.classList.remove("single-column");
      }

      // Reset any project-specific tweaks for other projects
      if (modalRightHeading) {
        modalRightHeading.style.display = "block";
        modalRightHeading.textContent = "Screenshots";
      }
      if (projectScreenshotLabel) {
        projectScreenshotLabel.style.display =
          projectScreenshotLabel.textContent ? "block" : "none";
        projectScreenshotLabel.style.textAlign = "";
        projectScreenshotLabel.style.fontWeight = "";
        projectScreenshotLabel.style.color = "";
        projectScreenshotLabel.style.marginTop = "";
      }
      if (projectShotPrev) {
        projectShotPrev.style.display = "inline-flex";
      }
      if (projectShotNext) {
        projectShotNext.style.display = "inline-flex";
      }
      if (projectShotControls) {
        projectShotControls.style.display = "flex";
      }

      if (projectMetaRight) {
        projectMetaRight.style.display = "flex";
      }

      if (projectOutcomeSection) {
        projectOutcomeSection.innerHTML = "";
        projectOutcomeSection.style.display = "block";
      }
      if (projectPaperLink) {
        projectPaperLink.style.display = "inline-flex";
      }
      if (projectGithubLink) {
        projectGithubLink.style.display = "inline-flex";
      }
      if (projectActions) {
        projectActions.style.justifyContent = "flex-start";
        projectActions.style.marginTop = "16px";
      }

      if (projectScreenshots) {
        projectScreenshots.style.display = "block";
        projectScreenshots.style.height = "";
        projectScreenshots.style.minHeight = "";
        projectScreenshots.style.background = "";
        projectScreenshots.style.border = "";
        projectScreenshots.style.borderRadius = "";
        projectScreenshots.style.padding = "";
        projectScreenshots.style.cursor = "";
        projectScreenshots.onclick = null;
      }

      renderScreenshots((button.dataset.screenshots || "").split(","));
      startProjectShotAuto();
    }

    // If opened from Key Highlights, hide the Technologies/Software block
    if (openedFromHighlights && projectMetaRight) {
      projectMetaRight.style.display = "none";
    }

    projectModal.style.display = "flex";
  });
});

if (projectShotPrev) {
  projectShotPrev.addEventListener("click", () => {
    moveProjectShot(-1);
  });
}

if (projectShotNext) {
  projectShotNext.addEventListener("click", () => {
    moveProjectShot(1);
  });
}

if (projectClose) {
  projectClose.addEventListener("click", () => {
    if (projectModal) {
      projectModal.style.display = "none";
      stopProjectShotAuto();
    }
  });
}

if (projectModal) {
  projectModal.addEventListener("click", (e) => {
    if (e.target === projectModal) {
      projectModal.style.display = "none";
      stopProjectShotAuto();
    }
  });
}

// ================= CERTIFICATE MODAL =================
const certCards = document.querySelectorAll(".cert-card, .cert-trigger");
const certModal = document.getElementById("certModal");
const certPreview = document.getElementById("certPreview");
const certClose = document.querySelector(".cert-close");
const certPrev = document.querySelector(".cert-prev");
const certNext = document.querySelector(".cert-next");

let certImages = [];
let certIndex = 0;

function updateCertPreview() {
  if (!certPreview || !certImages.length) return;
  certPreview.src = certImages[certIndex];
}

function updateCertNav() {
  const hasMultiple = certImages.length > 1;
  if (certPrev) {
    certPrev.style.display = hasMultiple ? "flex" : "none";
  }
  if (certNext) {
    certNext.style.display = hasMultiple ? "flex" : "none";
  }
}

function openCertModal(images) {
  certImages = images;
  certIndex = 0;
  updateCertPreview();
  updateCertNav();
  if (certModal) {
    certModal.style.display = "flex";
  }
}

certCards.forEach((card) => {
  card.addEventListener("click", () => {
    const raw = card.getAttribute("data-img") || "";
    const images = raw
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    if (!images.length) return;
    openCertModal(images);
  });
});

if (certPrev) {
  certPrev.addEventListener("click", (e) => {
    e.stopPropagation();
    if (!certImages.length) return;
    certIndex = (certIndex - 1 + certImages.length) % certImages.length;
    updateCertPreview();
  });
}

if (certNext) {
  certNext.addEventListener("click", (e) => {
    e.stopPropagation();
    if (!certImages.length) return;
    certIndex = (certIndex + 1) % certImages.length;
    updateCertPreview();
  });
}

if (certClose && certModal) {
  certClose.addEventListener("click", () => {
    certModal.style.display = "none";
  });

  certModal.addEventListener("click", (e) => {
    if (e.target === certModal) {
      certModal.style.display = "none";
    }
  });
}

// ================= SCROLL REVEAL =================
const revealElements = document.querySelectorAll(
  ".card, .skill-card, .project-card, .exp-card, .cert-card",
);

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  },
  { threshold: 0.1 },
);

revealElements.forEach((el) => {
  el.style.opacity = "0";
  el.style.transform = "translateY(30px)";
  el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
  revealObserver.observe(el);
});
