document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const targetId = this.getAttribute("href");
    if (targetId === "#") return;

    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });

      const navMenu = document.querySelector(".nav-menu");
      const menuToggle = document.querySelector(".menu-toggle");
      if (navMenu.classList.contains("active")) {
        navMenu.classList.remove("active");
        menuToggle.classList.remove("active");
      }
    }
  });
});

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.querySelector(".nav-menu");

if (menuToggle) {
  menuToggle.addEventListener("click", () => {
    menuToggle.classList.toggle("active");
    navMenu.classList.toggle("active");
  });
}

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");

function updateActiveNavLink() {
  const scrollY = window.pageYOffset;

  sections.forEach((section) => {
    const sectionHeight = section.offsetHeight;
    const sectionTop = section.offsetTop - 100;
    const sectionId = section.getAttribute("id");

    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      navLinks.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${sectionId}`) {
          link.classList.add("active");
        }
      });
    }
  });
}

window.addEventListener("scroll", updateActiveNavLink);

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    header.style.background = "rgba(10, 10, 10, 0.95)";
    header.style.boxShadow = "0 4px 20px rgba(255, 0, 68, 0.1)";
  } else {
    header.style.background = "rgba(10, 10, 10, 0.8)";
    header.style.boxShadow = "none";
  }
});

const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    let isValid = true;
    let errorMessage = "";

    if (name === "") {
      isValid = false;
      errorMessage += "• Iltimos, ismingizni kiriting.\n";
      highlightError("name");
    } else if (name.length < 2) {
      isValid = false;
      errorMessage += "• Ism kamida 2 ta belgidan iborat bo'lishi kerak.\n";
      highlightError("name");
    } else {
      removeError("name");
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === "") {
      isValid = false;
      errorMessage += "• Iltimos, email manzilingizni kiriting.\n";
      highlightError("email");
    } else if (!emailRegex.test(email)) {
      isValid = false;
      errorMessage += "• Iltimos, to'g'ri email manzilini kiriting.\n";
      highlightError("email");
    } else {
      removeError("email");
    }

    if (message === "") {
      isValid = false;
      errorMessage += "• Iltimos, xabaringizni yozing.\n";
      highlightError("message");
    } else if (message.length < 10) {
      isValid = false;
      errorMessage += "• Xabar kamida 10 ta belgidan iborat bo'lishi kerak.\n";
      highlightError("message");
    } else {
      removeError("message");
    }

    if (!isValid) {
      showNotification("error", "Xatolik!", errorMessage);
    } else {
      const submitButton = contactForm.querySelector(".btn-submit");
      const originalText = submitButton.querySelector("span").textContent;

      submitButton.disabled = true;
      submitButton.querySelector("span").textContent = "Yuborilmoqda...";
      submitButton.style.opacity = "0.7";

      setTimeout(() => {
        showNotification(
          "success",
          "Muvaffaqiyatli!",
          `Hurmatli ${name}, xabaringiz muvaffaqiyatli yuborildi! Tez orada siz bilan bog'lanamiz.`
        );

        contactForm.reset();
        submitButton.disabled = false;
        submitButton.querySelector("span").textContent = originalText;
        submitButton.style.opacity = "1";
      }, 2000);
    }
  });
}

function highlightError(fieldId) {
  const field = document.getElementById(fieldId);
  if (field) {
    field.style.borderColor = "#ff0044";
    field.style.boxShadow = "0 0 0 3px rgba(255, 0, 68, 0.2)";
  }
}

function removeError(fieldId) {
  const field = document.getElementById(fieldId);
  if (field) {
    field.style.borderColor = "";
    field.style.boxShadow = "";
  }
}

function showNotification(type, title, message) {
  const notification = document.createElement("div");
  notification.className = `notification notification-${type}`;
  notification.innerHTML = `
        <div class="notification-content">
            <div class="notification-icon">
                ${
                  type === "success"
                    ? '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg>'
                    : '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>'
                }
            </div>
            <div class="notification-text">
                <strong>${title}</strong>
                <p>${message}</p>
            </div>
            <button class="notification-close">&times;</button>
        </div>
    `;

  const style = document.createElement("style");
  style.textContent = `
        .notification {
            position: fixed;
            top: 100px;
            right: 20px;
            max-width: 400px;
            background: rgba(20, 20, 20, 0.95);
            border: 1px solid rgba(255, 0, 68, 0.3);
            border-radius: 12px;
            padding: 1.2rem;
            backdrop-filter: blur(20px);
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(255, 0, 68, 0.1);
            z-index: 10000;
            animation: slideInRight 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        @keyframes slideInRight {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOutRight {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }
        
        .notification-success {
            border-color: rgba(34, 197, 94, 0.5);
        }
        
        .notification-error {
            border-color: rgba(255, 0, 68, 0.5);
        }
        
        .notification-content {
            display: flex;
            gap: 1rem;
            align-items: start;
        }
        
        .notification-icon {
            width: 40px;
            height: 40px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 8px;
            flex-shrink: 0;
        }
        
        .notification-success .notification-icon {
            background: rgba(34, 197, 94, 0.2);
            color: #22c55e;
        }
        
        .notification-error .notification-icon {
            background: rgba(255, 0, 68, 0.2);
            color: #ff0044;
        }
        
        .notification-text {
            flex: 1;
        }
        
        .notification-text strong {
            display: block;
            color: #ffffff;
            font-size: 1rem;
            margin-bottom: 0.3rem;
        }
        
        .notification-text p {
            color: #b4b4b4;
            font-size: 0.9rem;
            line-height: 1.5;
            margin: 0;
            white-space: pre-line;
        }
        
        .notification-close {
            background: none;
            border: none;
            color: #b4b4b4;
            font-size: 1.5rem;
            cursor: pointer;
            padding: 0;
            width: 24px;
            height: 24px;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: color 0.2s;
        }
        
        .notification-close:hover {
            color: #ffffff;
        }
        
        @media (max-width: 480px) {
            .notification {
                left: 20px;
                right: 20px;
                max-width: none;
            }
        }
    `;

  document.head.appendChild(style);
  document.body.appendChild(notification);

  const closeBtn = notification.querySelector(".notification-close");
  closeBtn.addEventListener("click", () => {
    notification.style.animation =
      "slideOutRight 0.3s cubic-bezier(0.4, 0, 0.2, 1)";
    setTimeout(() => notification.remove(), 300);
  });

  setTimeout(() => {
    if (notification.parentElement) {
      notification.style.animation =
        "slideOutRight 0.3s cubic-bezier(0.4, 0, 0.2, 1)";
      setTimeout(() => notification.remove(), 300);
    }
  }, 5000);
}

const projectCards = document.querySelectorAll(".project-card");

projectCards.forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    card.style.setProperty("--mouse-x", `${x}%`);
    card.style.setProperty("--mouse-y", `${y}%`);
  });
});

const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -100px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

document
  .querySelectorAll(".project-card, .skill-category, .contact-method")
  .forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    observer.observe(el);
  });

const formInputs = document.querySelectorAll(
  ".form-group input, .form-group textarea"
);

formInputs.forEach((input) => {
  input.addEventListener("focus", function () {
    this.parentElement.style.transform = "scale(1.02)";
    this.parentElement.style.transition = "transform 0.3s ease";
  });

  input.addEventListener("blur", function () {
    this.parentElement.style.transform = "scale(1)";
  });
});

window.addEventListener("scroll", () => {
  const scrolled = window.pageYOffset;
  const heroContent = document.querySelector(".hero-content");
  const heroVisual = document.querySelector(".hero-visual");

  if (heroContent && scrolled < 800) {
    heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
    heroContent.style.opacity = `${1 - scrolled / 800}`;
  }

  if (heroVisual && scrolled < 800) {
    heroVisual.style.transform = `translateY(${scrolled * 0.5}px)`;
    heroVisual.style.opacity = `${1 - scrolled / 800}`;
  }
});

if (window.innerWidth > 768) {
  const cursor = document.createElement("div");
  cursor.className = "custom-cursor";
  cursor.style.cssText = `
        position: fixed;
        width: 20px;
        height: 20px;
        border-radius: 50%;
        background: radial-gradient(circle, rgba(255, 0, 68, 0.4), transparent);
        pointer-events: none;
        z-index: 9999;
        transition: transform 0.2s ease, opacity 0.2s ease;
        opacity: 0;
        filter: blur(10px);
    `;
  document.body.appendChild(cursor);

  let cursorX = 0,
    cursorY = 0;
  let mouseX = 0,
    mouseY = 0;

  document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.opacity = "1";
  });

  document.addEventListener("mouseleave", () => {
    cursor.style.opacity = "0";
  });

  function animateCursor() {
    cursorX += (mouseX - cursorX) * 0.1;
    cursorY += (mouseY - cursorY) * 0.1;
    cursor.style.left = cursorX + "px";
    cursor.style.top = cursorY + "px";
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  document.querySelectorAll("a, button, .project-card").forEach((el) => {
    el.addEventListener("mouseenter", () => {
      cursor.style.transform = "scale(3)";
    });
    el.addEventListener("mouseleave", () => {
      cursor.style.transform = "scale(1)";
    });
  });
}

console.log(
  "%c🚀 Ravshanbek Portfolio",
  "font-size: 24px; font-weight: bold; color: #ff0044;"
);
console.log(
  "%c💻 Built with HTML, CSS & JavaScript",
  "font-size: 14px; color: #b4b4b4;"
);
console.log(
  "%c🎨 Cyber-Futuristic Design with Neon Red Accents",
  "font-size: 14px; color: #ff3366;"
);
console.log(
  "%c⚡ Interested in collaboration? Let's connect!",
  "font-size: 14px; color: #ffffff;"
);

window.addEventListener("load", () => {
  document.body.style.opacity = "0";
  setTimeout(() => {
    document.body.style.transition = "opacity 0.5s ease";
    document.body.style.opacity = "1";
  }, 100);
});

console.log("✅ Portfolio script loaded successfully!");
