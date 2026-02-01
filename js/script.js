// ===================================
// Smooth Scroll Navigation
// ===================================
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));

    if (target) {
      const navHeight = document.querySelector(".navbar").offsetHeight;
      const targetPosition = target.offsetTop - navHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      });

      // Close mobile menu if open
      if (window.innerWidth <= 768) {
        navMenu.classList.remove("active");
        menuToggle.classList.remove("active");
      }
    }
  });
});

// ===================================
// Mobile Menu Toggle
// ===================================
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
  menuToggle.classList.toggle("active");
  navMenu.classList.toggle("active");
});

// Close menu when clicking outside
document.addEventListener("click", (e) => {
  if (!menuToggle.contains(e.target) && !navMenu.contains(e.target)) {
    navMenu.classList.remove("active");
    menuToggle.classList.remove("active");
  }
});

// ===================================
// Navbar Scroll Effect
// ===================================
const navbar = document.getElementById("navbar");
let lastScroll = 0;

window.addEventListener("scroll", () => {
  const currentScroll = window.pageYOffset;

  if (currentScroll > 100) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }

  lastScroll = currentScroll;
});

// ===================================
// Active Navigation Link
// ===================================
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");

function updateActiveLink() {
  const scrollPosition = window.pageYOffset + 200;

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute("id");

    if (
      scrollPosition >= sectionTop &&
      scrollPosition < sectionTop + sectionHeight
    ) {
      navLinks.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${sectionId}`) {
          link.classList.add("active");
        }
      });
    }
  });
}

window.addEventListener("scroll", updateActiveLink);

// ===================================
// Interactive Menu Filtering
// ===================================
const tabButtons = document.querySelectorAll(".tab-button");
const menuCards = document.querySelectorAll(".menu-card");

tabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const category = button.getAttribute("data-category");

    // Update active tab
    tabButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    // Filter menu items with animation
    menuCards.forEach((card, index) => {
      const cardCategory = card.getAttribute("data-category");

      if (category === "all" || cardCategory === category) {
        setTimeout(() => {
          card.classList.remove("hidden");
          card.style.animation = "fadeIn 0.5s ease forwards";
        }, index * 50);
      } else {
        card.classList.add("hidden");
      }
    });
  });
});

// ===================================
// Scroll Reveal Animation
// ===================================
const revealElements = document.querySelectorAll(
  ".menu-card, .feature-card, .info-card",
);

const revealOnScroll = () => {
  const windowHeight = window.innerHeight;

  revealElements.forEach((element) => {
    const elementTop = element.getBoundingClientRect().top;
    const revealPoint = 100;

    if (elementTop < windowHeight - revealPoint) {
      element.classList.add("reveal", "active");
    }
  });
};

window.addEventListener("scroll", revealOnScroll);
revealOnScroll(); // Initial check

// ===================================
// Contact Form Handling
// ===================================
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  // Get form data
  const formData = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    subject: document.getElementById("subject").value,
    message: document.getElementById("message").value,
  };

  // Simulate form submission
  console.log("Form submitted:", formData);

  // Show success message
  alert(
    "Terima kasih! Pesan Anda telah terkirim. Kami akan segera menghubungi Anda.",
  );

  // Reset form
  contactForm.reset();

  // In a real application, you would send this data to a server
  // Example:
  // fetch('/api/contact', {
  //     method: 'POST',
  //     headers: {
  //         'Content-Type': 'application/json',
  //     },
  //     body: JSON.stringify(formData)
  // })
  // .then(response => response.json())
  // .then(data => {
  //     alert('Pesan berhasil dikirim!');
  //     contactForm.reset();
  // })
  // .catch(error => {
  //     alert('Terjadi kesalahan. Silakan coba lagi.');
  // });
});

// ===================================
// Order Button Interaction
// ===================================
const orderButtons = document.querySelectorAll(".btn-order");

orderButtons.forEach((button) => {
  button.addEventListener("click", function () {
    const menuCard = this.closest(".menu-card");
    const menuName = menuCard.querySelector(".menu-name").textContent;
    const menuPrice = menuCard.querySelector(".menu-price").textContent;

    // Show order confirmation
    const message = `Anda ingin memesan ${menuName} seharga ${menuPrice}?\n\nFitur pemesanan akan segera tersedia!`;
    alert(message);

    // In a real application, this would open a cart or order modal
    console.log("Order:", { name: menuName, price: menuPrice });
  });
});

// ===================================
// Lazy Loading Images
// ===================================
const images = document.querySelectorAll('img[loading="lazy"]');

if ("IntersectionObserver" in window) {
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.src; // Trigger loading
        img.classList.add("fade-in");
        observer.unobserve(img);
      }
    });
  });

  images.forEach((img) => imageObserver.observe(img));
} else {
  // Fallback for browsers that don't support IntersectionObserver
  images.forEach((img) => {
    img.src = img.src;
  });
}

// ===================================
// Page Load Animation
// ===================================
window.addEventListener("load", () => {
  document.body.classList.add("loaded");

  // Animate hero content
  const heroContent = document.querySelector(".hero-content");
  if (heroContent) {
    heroContent.style.animation = "fadeInUp 1s ease forwards";
  }
});

// ===================================
// Utility Functions
// ===================================

// Debounce function for performance optimization
function debounce(func, wait = 10, immediate = true) {
  let timeout;
  return function () {
    const context = this;
    const args = arguments;
    const later = function () {
      timeout = null;
      if (!immediate) func.apply(context, args);
    };
    const callNow = immediate && !timeout;
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
    if (callNow) func.apply(context, args);
  };
}

// Apply debounce to scroll events
const debouncedScroll = debounce(() => {
  updateActiveLink();
  revealOnScroll();
});

window.addEventListener("scroll", debouncedScroll);

// ===================================
// Console Message
// ===================================
console.log(
  "%c🎨 Website Created by AG Web",
  "color: #6B4423; font-size: 16px; font-weight: bold;",
);
console.log(
  "%cThank you for visiting Kopi Estetik!",
  "color: #C17A3B; font-size: 14px;",
);
