// Toggle mobile menu
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});





// -----------------Hero Background Slideshow with fade effect------------------------//
const slides = document.querySelectorAll('.hero-slide');
let slideIndex = 0;

function showNextSlide() {
  slides.forEach((slide, index) => {
    slide.classList.remove('active');
  });

  slideIndex = (slideIndex + 1) % slides.length;
  slides[slideIndex].classList.add('active');
}

// Initially show first slide
slides[0].classList.add('active');

// Change slide every 2 seconds
setInterval(showNextSlide, 3000);






//---------------------------Impact Stats-------------------------------//
// Counter animation
const counters = document.querySelectorAll('.counter');
let counterStarted = false;

function runCounters() {
  if (counterStarted) return; // prevent running multiple times

  const triggerBottom = window.innerHeight * 0.8;
  const section = document.querySelector('.impact-stats');
  const sectionTop = section.getBoundingClientRect().top;

  if (sectionTop < triggerBottom) {
    counters.forEach(counter => {
      counter.innerText = "0";
      const updateCounter = () => {
        const target = +counter.getAttribute('data-target');
        const current = +counter.innerText;
        const increment = target / 200; // speed of animation

        if (current < target) {
          counter.innerText = `${Math.ceil(current + increment)}`;
          setTimeout(updateCounter, 15);
        } else {
          counter.innerText = target;
        }
      };
      updateCounter();
    });
    counterStarted = true;
  }
}

window.addEventListener('scroll', runCounters);







// ------------------------------Gallery with Filter and Lightbox---------------------------//
// Filter functionality
const filterBtns = document.querySelectorAll(".filter-btn");
const galleryItems = document.querySelectorAll(".gallery-item");

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    // Active button
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.dataset.filter;

    galleryItems.forEach(item => {
      if (filter === "all" || item.classList.contains(filter)) {
        item.style.display = "block";
      } else {
        item.style.display = "none";
      }
    });
  });
});

// Lightbox functionality
const lightboxModal = document.getElementById("lightbox-modal");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");

document.querySelectorAll(".lightbox-img").forEach(img => {
  img.addEventListener("click", () => {
    lightboxModal.style.display = "block";
    lightboxImg.src = img.src;
    lightboxCaption.innerText = img.alt;
  });
});

// Close lightbox
document.querySelector(".lightbox-modal .close").addEventListener("click", () => {
  lightboxModal.style.display = "none";
});

// Click outside image to close
lightboxModal.addEventListener("click", e => {
  if (e.target === lightboxModal) lightboxModal.style.display = "none";
});







// ------------------------------FAQ Accordion---------------------------//
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {
  const question = item.querySelector(".faq-question");
  question.addEventListener("click", () => {
    item.classList.toggle("active");

    // Close others when one is open
    faqItems.forEach(other => {
      if (other !== item) {
        other.classList.remove("active");
      }
    });
  });
});




// ------------------------------Testimonials Slider------------------------//
const testimonials = document.querySelectorAll(".testimonial-card");
const dots = document.querySelectorAll(".dot");

let currentIndex = 0;

function showTestimonial(index) {
  testimonials.forEach((card, i) => {
    card.classList.remove("active");
    dots[i].classList.remove("active");
  });
  testimonials[index].classList.add("active");
  dots[index].classList.add("active");
}

dots.forEach((dot, i) => {
  dot.addEventListener("click", () => {
    currentIndex = i;
    showTestimonial(currentIndex);
  });
});

// Auto-slide every 5 seconds
setInterval(() => {
  currentIndex = (currentIndex + 1) % testimonials.length;
  showTestimonial(currentIndex);
}, 5000);






// -----------------------------Contact Form Success Simulation-------------------//
const form = document.getElementById("contactForm");
const successMessage = document.getElementById("successMessage");

form.addEventListener("submit", function(e) {
  e.preventDefault(); // prevent actual form submission

  // Show success message
  successMessage.style.display = "block";

  // Reset form
  form.reset();

  // Hide message after 4 seconds
  setTimeout(() => {
    successMessage.style.display = "none";
  }, 4000);
});
