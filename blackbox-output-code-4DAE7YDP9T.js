// تأثير Fade عند التمرير
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
        }
    });
});

document.querySelectorAll('.fade-on-scroll').forEach(el => observer.observe(el));

// عدادات متحركة
function animateCounter(id, target) {
    let count = 0;
    const element = document.getElementById(id);
    const increment = target / 100;
    const timer = setInterval(() => {
        count += increment;
        element.innerText = Math.floor(count);
        if (count >= target) clearInterval(timer);
    }, 20);
}

// تشغيل العدادات في الصفحة الرئيسية
if (document.getElementById('beneficiaries')) {
    animateCounter('beneficiaries', 5000); // مثال: 5000 مستفيد
    animateCounter('projects', 20); // 20 مشروع
    animateCounter('volunteers', 200); // 200 متطوع
}

// Parallax بسيط
window.addEventListener('scroll', () => {
    const parallax = document.querySelector('.parallax');
    if (parallax) {
        parallax.style.backgroundPositionY = `${window.scrollY * 0.5}px`;
    }
});