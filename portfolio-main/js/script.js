document.addEventListener("DOMContentLoaded", () => {
  
  /* =================================================================
     1. FLUID SPRING-PHYSICS CUSTOM CURSOR (UPGRADED)
     ================================================================= */
  const cursorDot = document.getElementById("cursor-dot");
  const cursorOutline = document.getElementById("cursor-outline");
  const interactiveElements = document.querySelectorAll("a, button, input, textarea, .card");

  if (window.matchMedia("(pointer: fine)").matches && cursorDot && cursorOutline) {
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let outlineX = mouseX;
    let outlineY = mouseY;

    // Track real mouse position and instantly move the dot
    window.addEventListener("mousemove", (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      
      cursorDot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      cursorDot.style.opacity = "1";
      cursorOutline.style.opacity = "1";
    });

    // Hide cursor when leaving the browser window
    document.addEventListener("mouseleave", () => {
      cursorDot.style.opacity = "0";
      cursorOutline.style.opacity = "0";
    });

    // Smooth physics loop for the trailing outline ring
    const animateCursor = () => {
      outlineX += (mouseX - outlineX) * 0.18;
      outlineY += (mouseY - outlineY) * 0.18;

      cursorOutline.style.transform = `translate3d(${outlineX}px, ${outlineY}px, 0) translate(-50%, -50%)`;
      requestAnimationFrame(animateCursor);
    };
    animateCursor();

    // Hover effect: Expand ring into a glowing lens and hide center dot
    interactiveElements.forEach((el) => {
      el.addEventListener("mouseenter", () => {
        cursorOutline.classList.add("cursor-hover");
        cursorDot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%) scale(0)`;
      });
      el.addEventListener("mouseleave", () => {
        cursorOutline.classList.remove("cursor-hover");
        cursorDot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%) scale(1)`;
      });
    });
  } else if (cursorDot && cursorOutline) {
    cursorDot.style.display = "none";
    cursorOutline.style.display = "none";
  }

  /* =================================================================
     2. INTERACTIVE GEOMETRIC CANVAS BACKGROUND
     ================================================================= */
  const canvas = document.getElementById("bg-canvas");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    let width, height;
    let particles = [];

    function resizeCanvas() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }
    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.6;
        this.vy = (Math.random() - 0.5) * 0.6;
        this.radius = Math.random() * 1.5 + 1;
      }
      update() {
        this.x += this.vx;
        this.y += this.vy;
        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(99, 102, 241, 0.4)";
        ctx.fill();
      }
    }

    for (let i = 0; i < 45; i++) particles.push(new Particle());

    function animateCanvas() {
      ctx.clearRect(0, 0, width, height);
      particles.forEach((p, index) => {
        p.update();
        p.draw();
        for (let j = index + 1; j < particles.length; j++) {
          const dx = p.x - particles[j].x;
          const dy = p.y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 140) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(6, 182, 212, ${0.15 - dist / 1000})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      });
      requestAnimationFrame(animateCanvas);
    }
    animateCanvas();
  }


  const menuToggle = document.getElementById("menu-toggle");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      navMenu.classList.toggle("active");
      const icon = menuToggle.querySelector("i");
      if (icon) {
        icon.classList.toggle("fa-bars");
        icon.classList.toggle("fa-times");
      }
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("active");
        const icon = menuToggle.querySelector("i");
        if (icon) {
          icon.classList.add("fa-bars");
          icon.classList.remove("fa-times");
        }
      });
    });
  }

  /* =================================================================
     4. STICKY NAVBAR & ACTIVE SECTION HIGHLIGHTING
     ================================================================= */
  const navbar = document.getElementById("navbar");
  const sections = document.querySelectorAll("section");

  window.addEventListener("scroll", () => {
    if (navbar) {
      if (window.scrollY > 40) navbar.classList.add("scrolled");
      else navbar.classList.remove("scrolled");
    }

    let current = "";
    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      if (pageYOffset >= sectionTop - 200) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href").includes(current)) {
        link.classList.add("active");
      }
    });
  });

    //   TYPEWRITER ANIMATION
  const words = ["Web Applications.", "Interactive UIs.", "Clean Code."];
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const typewriter = document.getElementById("typewriter");

  if (typewriter) {
    function typeEffect() {
      const currentWord = words[wordIndex];
      if (isDeleting) {
        typewriter.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
      } else {
        typewriter.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
      }

      let speed = isDeleting ? 40 : 90;

      if (!isDeleting && charIndex === currentWord.length) {
        speed = 2000;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        speed = 400;
      }
      setTimeout(typeEffect, speed);
    }
    typeEffect();
  }

    //   ANIMATED NUMBER COUNTERS (TRIGGERS ON SCROLL)
  const counters = document.querySelectorAll(".counter");
  let hasCounted = false;

  const countObserver = new IntersectionObserver((entries) => {
    const [entry] = entries;
    if (entry.isIntersecting && !hasCounted) {
      hasCounted = true;
      counters.forEach((counter) => {
        const target = +counter.getAttribute("data-target");
        const duration = 1500;
        const step = Math.ceil(target / (duration / 16));
        let current = 0;

        const updateCount = () => {
          current += step;
          if (current < target) {
            counter.innerText = current;
            requestAnimationFrame(updateCount);
          } else {
            counter.innerText = target;
          }
        };
        updateCount();
      });
    }
  }, { threshold: 0.5 });

  const statsSection = document.getElementById("stats");
  if (statsSection) countObserver.observe(statsSection);

  /* =================================================================
     7. FILTERABLE PROJECT GALLERY
     ================================================================= */
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filterValue = btn.getAttribute("data-filter");

      projectCards.forEach((card) => {
        card.style.opacity = "0";
        card.style.transform = "scale(0.95)";
        
        setTimeout(() => {
          if (filterValue === "all" || card.getAttribute("data-category") === filterValue) {
            card.style.display = "flex";
            setTimeout(() => {
              card.style.opacity = "1";
              card.style.transform = "scale(1)";
            }, 50);
          } else {
            card.style.display = "none";
          }
        }, 200);
      });
    });
  });

  /* =================================================================
     8. COPY EMAIL TOAST NOTIFICATION
     ================================================================= */
  const copyBtn = document.getElementById("copyEmailBtn");
  const toast = document.getElementById("toast");

  if (copyBtn && toast) {
    copyBtn.addEventListener("click", () => {
      navigator.clipboard.writeText("lokeshcherukula@gmail.com");
      toast.classList.add("show");
      setTimeout(() => toast.classList.remove("show"), 3000);
    });
  }

  /* =================================================================
     9. SCROLL REVEAL ANIMATIONS
     ================================================================= */
  const hiddenElements = document.querySelectorAll(".hidden");
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });

  hiddenElements.forEach((el) => revealObserver.observe(el));

  /* =================================================================
     10. CONTACT FORM SIMULATION
     ================================================================= */
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const btn = contactForm.querySelector("button");
      const originalText = btn.innerHTML;
      
      btn.innerHTML = '<span>Sending...</span> <i class="fas fa-spinner fa-spin"></i>';
      btn.disabled = true;

      setTimeout(() => {
        if (toast) {
          toast.querySelector("span").innerText = "Message sent successfully!";
          toast.classList.add("show");
        } else {
          alert("Message sent successfully!");
        }
        contactForm.reset();
        btn.innerHTML = originalText;
        btn.disabled = false;
        setTimeout(() => {
          if (toast) {
            toast.classList.remove("show");
            toast.querySelector("span").innerText = "Email copied to clipboard!";
          }
        }, 4000);
      }, 1500);
    });
  }

});