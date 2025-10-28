// Переключение гамбургер-меню
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Закрытие меню при клике на ссылку (для мобильных устройств)

const navLinks = document.querySelectorAll('.nav-menu a');

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Переключение темного/светлого режима

const themeToggle = document.querySelector('.theme-toggle');
let isDarkMode = false;

themeToggle.addEventListener('click', () => {
    isDarkMode = !isDarkMode;
    document.body.classList.toggle('dark-mode', isDarkMode);
    themeToggle.textContent = isDarkMode ? '☀️' : '🌙'; // Меняем иконку
});

// Проверка системной темы при загрузке

if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
    isDarkMode = true;
    document.body.classList.add('dark-mode');
    themeToggle.textContent = '☀️';
}

// Плавное появление секций при прокрутке

const sections = document.querySelectorAll('section');

const observerOptions = {
    root: null,
    threshold: 0.1,

};

const sectionObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

sections.forEach(section => {
    section.classList.add('hidden');
    sectionObserver.observe(section);
});