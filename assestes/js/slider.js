// ===== Testimonial Slider/Carousel =====
class TestimonialSlider {
  constructor() {
    this.slides = document.querySelectorAll(".slide");
    this.dots = document.querySelectorAll(".dot");
    this.currentIndex = 0;
    this.autoSlideInterval = null;
    this.autoSlideDelay = 5000; // 5 seconds

    this.init();
  }

  init() {
    // Set up dot click handlers
    this.dots.forEach((dot, index) => {
      dot.addEventListener("click", () => {
        this.goToSlide(index);
        this.resetAutoSlide(); // Reset timer when user interacts
      });
    });

    // Start auto-slide
    this.startAutoSlide();

    // Pause auto-slide on hover (optional UX improvement)
    const slider = document.querySelector(".slider");
    const testimonialSection = document.querySelector(".testimonial");

    testimonialSection.addEventListener("mouseenter", () => {
      this.stopAutoSlide();
    });

    testimonialSection.addEventListener("mouseleave", () => {
      this.startAutoSlide();
    });

    // Handle visibility change (pause when tab is not visible)
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        this.stopAutoSlide();
      } else {
        this.startAutoSlide();
      }
    });
  }

  goToSlide(index) {
    // Remove active class from current slide and dot
    this.slides[this.currentIndex].classList.remove("active");
    this.dots[this.currentIndex].classList.remove("active");

    // Update current index
    this.currentIndex = index;

    // Add active class to new slide and dot
    this.slides[this.currentIndex].classList.add("active");
    this.dots[this.currentIndex].classList.add("active");
  }

  nextSlide() {
    const nextIndex = (this.currentIndex + 1) % this.slides.length;
    this.goToSlide(nextIndex);
  }

  prevSlide() {
    const prevIndex = (this.currentIndex - 1 + this.slides.length) % this.slides.length;
    this.goToSlide(prevIndex);
  }

  startAutoSlide() {
    if (this.autoSlideInterval) return; // Already running
    
    this.autoSlideInterval = setInterval(() => {
      this.nextSlide();
    }, this.autoSlideDelay);
  }

  stopAutoSlide() {
    if (this.autoSlideInterval) {
      clearInterval(this.autoSlideInterval);
      this.autoSlideInterval = null;
    }
  }

  resetAutoSlide() {
    this.stopAutoSlide();
    this.startAutoSlide();
  }
}

// Initialize slider when DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  new TestimonialSlider();
});

// Also initialize immediately if DOM is already loaded
if (document.readyState === "complete" || document.readyState === "interactive") {
  new TestimonialSlider();
}
