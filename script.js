// script.js

// Alert for contact button
function showMessage() {
  alert("Thank you for visiting my professional portfolio! 👋");
}

// Scroll-triggered fade-in animation
const faders = document.querySelectorAll('.fade-in');

const appearOptions = {
  threshold: 0,
  rootMargin: "0px 0px -50px 0px"
};

const appearOnScroll = new IntersectionObserver(function(entries, observer) {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      observer.unobserve(entry.target);
    }
  });
}, appearOptions);

faders.forEach(fader => {
  appearOnScroll.observe(fader);

  // Ensure elements in view on page load are shown immediately
  const rect = fader.getBoundingClientRect();
  if (rect.top < window.innerHeight) {
    fader.classList.add('show');
    appearOnScroll.unobserve(fader);
  }
});

    // Animate skill bars on scroll
    const bars = document.querySelectorAll('.skill-bar');
    window.addEventListener('scroll', () => {
      bars.forEach(bar => {
        const rect = bar.getBoundingClientRect();
        if(rect.top < window.innerHeight - 50){
          bar.style.width = bar.getAttribute('data-level');
        }
      });
    });