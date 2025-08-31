
document.addEventListener('DOMContentLoaded', () => {

  const slides = Array.from(document.querySelectorAll('.slide'));
  const leftImage = document.getElementById('leftImage');
  const CHANGE_EVERY = 3000;
  let slideIndex = 0;
  let timer;

  
  if (leftImage) {
    leftImage.style.transition = 'opacity 0.35s ease';
  }

  function setActive(i) {
    if (!slides.length) return;

    slides.forEach(s => s.classList.remove('active'));
    const current = slides[i];
    current.classList.add('active');

    
    if (leftImage) {
      const img = current.querySelector('img');
      if (img) {
        
        leftImage.style.opacity = 0;
        setTimeout(() => {
          leftImage.src = img.src;
          leftImage.style.opacity = 1;
        }, 150);
      }
    }
  }

  function tick() {
    slideIndex = (slideIndex + 1) % slides.length;
    setActive(slideIndex);
    timer = setTimeout(tick, CHANGE_EVERY);
  }

  
  if (slides.length) {
    const startAt = slides.findIndex(s => s.classList.contains('active'));
    slideIndex = startAt >= 0 ? startAt : 0;
    setActive(slideIndex);
    timer = setTimeout(tick, CHANGE_EVERY);
  } else {
    console.warn('No .slide elements found for the custom slideshow.');
  }

  
  const hasSwiperContainer = document.querySelector('.mySwiper');
  if (typeof Swiper !== 'undefined' && hasSwiperContainer) {
    new Swiper('.mySwiper', {
      slidesPerView: 3,
      spaceBetween: 20,
      loop: true,
      autoplay: { delay: 2500, disableOnInteraction: false },
      pagination: { el: '.swiper-pagination', clickable: true },
      breakpoints: {
    320: {   // when screen width >= 320px
      slidesPerView: 1
    },
    640: {   // when screen width >= 640px
      slidesPerView: 2
    },
    1024: {  // when screen width >= 1024px
      slidesPerView: 3
    },
    1440: {  // when screen width >= 1440px
      slidesPerView: 4
    }
  }
    });
  } else {
    console.warn('Swiper not initialized (missing library or .mySwiper container).');
  }

  const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");

menuToggle.addEventListener("click", () => {
  mobileMenu.classList.toggle("active");
});
 $(document).ready(function() {
      $("#contactForm").validate({
        rules: {
          first_name: { 
            required: true,minlength:3 
        },
          last_name: { required: true },
          email: { required: true, email: true },
          phone: { required: true, digits: true, minlength: 10, maxlength: 15 }
        },
        messages: {
          first_name:{required: "Please enter your first name",
          minlength: "Your first name must be at least 3 characters long."},
          last_name: "Please enter your last name",
          email: "Please enter a valid email address",
          phone: "Please enter a valid phone number"
        },
        submitHandler: function(form) {
          alert("Form is valid ✅ Submitting...");
          form.submit();
        }
      });
    });
});
