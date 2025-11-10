// Enhanced animations: Fade-in on scroll, staggered for features, and parallax effect
document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('.features, .tip, .footer');
    const featureItems = document.querySelectorAll('.feature-item');

    // Observer for section fade-ins
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in', 'visible');
            }
        });
    }, { threshold: 0.1 });

    sections.forEach(section => observer.observe(section));

    // Staggered fade-in for feature items
    const featureObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '0';
                    entry.target.style.transform = 'translateY(30px)';
                    entry.target.classList.add('stagger');
                }, index * 200); // Stagger delay
            }
        });
    }, { threshold: 0.1 });

    featureItems.forEach(item => featureObserver.observe(item));

    // Simple parallax effect on scroll for background images
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5; // Adjust for subtle effect
        document.querySelectorAll('.hero, .features, .tip').forEach(section => {
            section.style.backgroundPositionY = `${rate}px`;
        });
    });
});