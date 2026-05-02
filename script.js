const revealItems = document.querySelectorAll(".reveal");
const counters = document.querySelectorAll(".counter");
const heroCar = document.getElementById("main-car");
const contactForm = document.querySelector(".contact-form");
const formMessage = document.getElementById("form-message");

const revealOnScroll = () => {
    const trigger = window.innerHeight * 0.88;
    revealItems.forEach((item) => {
        const top = item.getBoundingClientRect().top;
        if (top < trigger) item.classList.add("active");
    });
};

const animateCounter = (counter) => {
    const target = Number(counter.dataset.target || 0);
    const duration = 1400;
    const steps = 45;
    const increment = target / steps;
    const stepTime = Math.max(16, Math.floor(duration / steps));
    let current = 0;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            counter.textContent = String(target);
            clearInterval(timer);
            return;
        }
        counter.textContent = String(Math.floor(current));
    }, stepTime);
};

const runCountersWhenVisible = () => {
    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.55 });

    counters.forEach((counter) => observer.observe(counter));
};

const attachHeroTilt = () => {
    if (!heroCar) return;

    document.addEventListener("mousemove", (event) => {
        const x = (window.innerWidth / 2 - event.clientX) / 32;
        const y = (window.innerHeight / 2 - event.clientY) / 36;
        heroCar.style.transform = `perspective(900px) rotateY(${x}deg) rotateX(${-y}deg)`;
    });

    document.addEventListener("mouseleave", () => {
        heroCar.style.transform = "perspective(900px) rotateY(0deg) rotateX(0deg)";
    });
};

const updateCountdown = () => {
    const now = new Date();
    const target = new Date();
    target.setDate(now.getDate() + 18);
    target.setHours(10, 0, 0, 0);

    const tick = () => {
        const diff = target - new Date();
        if (diff <= 0) return;

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((diff / (1000 * 60)) % 60);
        const seconds = Math.floor((diff / 1000) % 60);

        document.getElementById("days").textContent = String(days).padStart(2, "0");
        document.getElementById("hours").textContent = String(hours).padStart(2, "0");
        document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
        document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
    };

    tick();
    setInterval(tick, 1000);
};

const attachFormMessage = () => {
    if (!contactForm || !formMessage) return;
    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();
        formMessage.textContent = "Submission simulated: your Hot Wheels showcase is ready to impress.";
        contactForm.reset();
    });
};

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

runCountersWhenVisible();
attachHeroTilt();
updateCountdown();
attachFormMessage();