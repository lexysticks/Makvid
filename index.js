// =============================
// MAIN APP WRAPPER
// =============================
document.addEventListener("DOMContentLoaded", () => {

  // =============================
  // MOBILE HAMBURGER MENU
  // =============================
  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.querySelector(".nav-links");

  if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
      navLinks.classList.toggle("active");
    });

    document.querySelectorAll(".nav-links a").forEach(link => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("active");
      });
    });
  }


  // =============================
  // STICKY NAVBAR
  // =============================
  const header = document.querySelector("header");

  if (header) {
    window.addEventListener("scroll", () => {
      header.classList.toggle("sticky", window.scrollY > 50);
    });
  }


  // =============================
  // ANIMATED COUNTERS
  // =============================
  const counters = document.querySelectorAll(".stat h3");
  const statsSection = document.querySelector(".stats");
  let counterStarted = false;

  const animateCounters = () => {
    counters.forEach(counter => {
      const target = +counter.dataset.count;
      let count = 0;
      const speed = 50;

      const updateCount = () => {
        const increment = target / speed;

        if (count < target) {
          count += increment;
          counter.innerText = Math.ceil(count) + "+";
          setTimeout(updateCount, 30);
        } else {
          counter.innerText = target + "+";
        }
      };

      updateCount();
    });
  };

  if (statsSection) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !counterStarted) {
          counterStarted = true;
          animateCounters();
          obs.unobserve(statsSection);
        }
      });
    }, { threshold: 0.5 });

    observer.observe(statsSection);
  }


  // =============================
  // TESTIMONIAL SLIDER (MOBILE ONLY)
  // =============================
  const testimonials = document.querySelectorAll(".testimonial");
  let currentTestimonial = 0;
  let testimonialInterval;

  const showTestimonial = (index) => {
    testimonials.forEach((t, i) => {
      t.style.display = i === index ? "block" : "none";
      t.style.opacity = "1";
      t.style.transition = "all 0.5s ease";
    });
  };

  const startTestimonialSlider = () => {
    clearInterval(testimonialInterval);

    testimonialInterval = setInterval(() => {
      currentTestimonial = (currentTestimonial + 1) % testimonials.length;
      showTestimonial(currentTestimonial);
    }, 4000);
  };

  const testimonialMedia = window.matchMedia("(max-width: 768px)");

  const handleTestimonials = (e) => {
    if (e.matches) {
      currentTestimonial = 0;
      showTestimonial(currentTestimonial);
      startTestimonialSlider();
    } else {
      clearInterval(testimonialInterval);
      testimonials.forEach(t => {
        t.style.display = "block";
      });
    }
  };

  if (testimonials.length > 0) {
    handleTestimonials(testimonialMedia);
    testimonialMedia.addEventListener("change", handleTestimonials);
  }


  // =============================
  // TEAM SLIDER
  // =============================
  const slides = document.querySelectorAll(".team-slide");
  const dots = document.querySelectorAll(".dot");
  const next = document.querySelector(".next");
  const prev = document.querySelector(".prev");

  let currentSlide = 0;

  const showSlide = (index) => {
    slides.forEach(slide => slide.classList.remove("active"));
    dots.forEach(dot => dot.classList.remove("active"));

    if (slides[index]) slides[index].classList.add("active");
    if (dots[index]) dots[index].classList.add("active");
  };

  const nextSlide = () => {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
  };

  const prevSlide = () => {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(currentSlide);
  };

  if (next) next.addEventListener("click", nextSlide);
  if (prev) prev.addEventListener("click", prevSlide);

  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      currentSlide = index;
      showSlide(currentSlide);
    });
  });

  if (slides.length > 0) {
    setInterval(nextSlide, 5000);
    showSlide(currentSlide);
  }


  // =============================
  // NAVBAR SCROLL EFFECT (optional extra class system)
  // =============================
  const nav = document.getElementById("navbar");

  if (nav) {
    window.addEventListener("scroll", () => {
      nav.classList.toggle("scrolled", window.scrollY > 20);
      nav.classList.toggle("top", window.scrollY <= 20);
    });
  }

});
document.addEventListener("DOMContentLoaded", function () {

    const menuToggle = document.querySelector(".menu-toggle");
    const menuLinks = document.querySelector(".menu-links");

    menuToggle.addEventListener("click", function () {
        menuToggle.classList.toggle("active");
        menuLinks.classList.toggle("active");
    });

    // Close menu after clicking a link
    document.querySelectorAll(".menu-links a").forEach(link => {
        link.addEventListener("click", () => {
            menuToggle.classList.remove("active");
            menuLinks.classList.remove("active");
        });
    });

});