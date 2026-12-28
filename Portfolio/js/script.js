function toggleMenu() {
    document.getElementById('navLinks').classList.toggle('open');
}

window.addEventListener('scroll', () => {
    const h = document.getElementById('header');
    if (h) h.classList.toggle('scrolled', window.scrollY > 10);
});

function toggleFaq(btn) {
    const item = btn.parentElement;
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
}

const form = document.getElementById('contactForm');
if (form) {
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        let valid = true;
        const name = document.getElementById('name');
        const email = document.getElementById('email');
        const phone = document.getElementById('phone');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        [name, email, phone].forEach(f => f.parentElement.classList.remove('error'));

        if (!name.value.trim()) { name.parentElement.classList.add('error'); valid = false; }
        if (!emailRegex.test(email.value.trim())) { email.parentElement.classList.add('error'); valid = false; }
        if (!phone.value.trim()) { phone.parentElement.classList.add('error'); valid = false; }

        if (valid) {
            document.getElementById('formSuccess').style.display = 'block';
            form.reset();
            setTimeout(() => {
                document.getElementById('formSuccess').style.display = 'none';
            }, 5000);
        }
    });
}

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        document.getElementById('navLinks').classList.remove('open');
    });
});

// Hero Image Auto Slider
let slideIndex = 0;
function showSlides() {
    const slides = document.querySelectorAll('.slider .slide');
    if (slides.length === 0) return;
    slides.forEach(s => s.classList.remove('active'));
    slideIndex++;
    if (slideIndex >= slides.length) { slideIndex = 0; }
    slides[slideIndex].classList.add('active');
}
setInterval(showSlides, 3000); // Har 3 second mein badlega