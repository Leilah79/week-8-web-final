// Smooth scrolling for internal navigation
const navLinks = document.querySelectorAll('nav a');

navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        // Only handle links that start with #
        if (this.getAttribute('href').startsWith('#')) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            targetSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Optional: Highlight current section (only works if scrolling within a single page)
window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY + 100;
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (!href.startsWith('#')) return;
        const targetSection = document.getElementById(href.substring(1));
        if (!targetSection) return;
        if (targetSection.offsetTop <= scrollPos && targetSection.offsetTop + targetSection.offsetHeight > scrollPos) {
            link.style.color = '#ffe7e1';
        } else {
            link.style.color = 'white';
        }
    });
});
