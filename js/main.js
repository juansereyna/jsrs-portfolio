// ===============================
// JSRS Portfolio Main Script
// ===============================

document.addEventListener("DOMContentLoaded", () => {
  // correct malformed URL added by some dev servers (e.g. Live Server) like
  // ".../index.html/" which causes a filesystem lookup error.  If we detect
  // the trailing slash after index.html we redirect back without it so links
  // stay functional.
  const p = window.location.pathname;
  // strip any trailing slash after an .html filename (index.html/ etc.)
  if (p.match(/\.html\/$/)) {
    const clean = p.replace(/\.html\/$/, ".html");
    window.location.replace(clean + window.location.search + window.location.hash);
    return; // abort init, new load will run again
  }


  // ---------------------------
  // 1. NAVBAR ACTIVE STATE
  // ---------------------------
  const currentPage = window.location.pathname.split("/").pop();
  const navLinks = document.querySelectorAll("nav a");
  let matched = false;

  navLinks.forEach(link => {
    const hrefPage = link.getAttribute("href").split("/").pop();
    if (hrefPage === currentPage) {
      link.classList.add("active");
      matched = true;
    }
  });

  // on project detail pages none of the links match, default to first (Trabajo)
  if (!matched && navLinks[0]) {
    navLinks[0].classList.add("active");
  }


  // ---------------------------
  // 2. FADE-IN ON SCROLL
  // ---------------------------
  const fadeElements = document.querySelectorAll(
    ".project-content > *, .decision-card, .result-card, .project-card"
  );

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("fade-in-visible");
      }
    });
  }, {
    threshold: 0.1
  });

  fadeElements.forEach(el => {
    el.classList.add("fade-in");
    observer.observe(el);
  });


  // ---------------------------
  // 3. CONTACT FORM (MAILTO)
  // ---------------------------
  const form = document.querySelector("form");

  if (form) {
    form.addEventListener("submit", function(e) {
      e.preventDefault();

      const name = document.getElementById("name")?.value || "";
      const email = document.getElementById("email")?.value || "";
      const message = document.getElementById("message")?.value || "";

      const subject = encodeURIComponent("Nuevo mensaje desde portfolio");
      const body = encodeURIComponent(
        `Nombre: ${name}\nEmail: ${email}\n\nMensaje:\n${message}`
      );

      window.location.href = `mailto:hello@productdesigner.com?subject=${subject}&body=${body}`;
    });
  }


  // ---------------------------
  // 4. DARK MODE TOGGLE
  // ---------------------------
  const toggle = document.querySelector(".dark-toggle");

  function updateToggleIcon() {
    if (!toggle) return;
    const icon = toggle.querySelector(".material-icons");
    if (!icon) return;
    const isDarkMode = document.documentElement.classList.contains("dark-mode") || 
                       document.body.classList.contains("dark-mode");
    if (isDarkMode) {
      icon.textContent = "light_mode";
    } else {
      icon.textContent = "dark_mode";
    }
  }

  if (toggle) {
    toggle.addEventListener("click", () => {
      const isDarkMode = document.body.classList.toggle("dark-mode");
      document.documentElement.classList.toggle("dark-mode");
      updateToggleIcon();
      localStorage.setItem("darkMode", isDarkMode);
    });

    if (localStorage.getItem("darkMode") === "true") {
      document.body.classList.add("dark-mode");
      document.documentElement.classList.add("dark-mode");
    }
    updateToggleIcon();
  }


  // ---------------------------
  // 5. MOBILE MENU TOGGLE
  // ---------------------------
  const menuToggle = document.querySelector(".menu-toggle");
  const mobileMenu = document.querySelector(".mobile-menu");

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      mobileMenu.classList.toggle("active");
    });

    // Close menu when clicking a link
    const mobileMenuLinks = mobileMenu.querySelectorAll("a");
    mobileMenuLinks.forEach(link => {
      link.addEventListener("click", () => {
        mobileMenu.classList.remove("active");
      });
    });

    // Close menu when clicking outside
    document.addEventListener("click", (e) => {
      if (!e.target.closest("header")) {
        mobileMenu.classList.remove("active");
      }
    });
  }


  // ---------------------------
  // 6. LANGUAGE SWITCH (BASIC)
  // ---------------------------
  const langSwitch = document.querySelector(".lang-switch");

  if (langSwitch) {
    langSwitch.addEventListener("click", () => {
      alert("Versión en inglés próximamente 🚀");
    });
  }

});