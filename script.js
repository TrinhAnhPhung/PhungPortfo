// Navigation Active Link
document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    function setActiveLink() {
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;

            if (window.pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', setActiveLink);
    setActiveLink();
});

// Portfolio Filter
document.addEventListener('DOMContentLoaded', () => {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            portfolioItems.forEach(item => {
                if (filter === 'all') {
                    item.style.display = 'block';
                    setTimeout(() => item.style.opacity = '1', 0);
                } else {
                    if (item.getAttribute('data-category') === filter) {
                        item.style.display = 'block';
                        setTimeout(() => item.style.opacity = '1', 0);
                    } else {
                        item.style.opacity = '0';
                        setTimeout(() => item.style.display = 'none', 300);
                    }
                }
            });
        });
    });
});

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Counter Animation for Statistics
function animateCounters() {
    const statItems = document.querySelectorAll('.stat-item h3');

    statItems.forEach(item => {
        const text = item.textContent;
        const num = parseInt(text);

        if (num > 0) {
            let current = 0;
            const increment = num / 30;

            const counter = setInterval(() => {
                current += increment;
                if (current >= num) {
                    item.textContent = num + '+';
                    clearInterval(counter);
                } else {
                    item.textContent = Math.ceil(current) + '+';
                }
            }, 30);
        }
    });
}

// Check if element is in viewport
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.bottom >= 0
    );
}

// Trigger counter animation when section is visible
let counterAnimated = false;
window.addEventListener('scroll', () => {
    const statsSection = document.querySelector('.statistics');

    if (statsSection && isInViewport(statsSection) && !counterAnimated) {
        counterAnimated = true;
        animateCounters();
    }
});

// Animate skill progress bars on scroll
function animateSkills() {
    const skillBars = document.querySelectorAll('.skill-progress');

    skillBars.forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0';

        setTimeout(() => {
            bar.style.width = width;
        }, 100);
    });
}

let skillsAnimated = false;
window.addEventListener('scroll', () => {
    const skillsSection = document.querySelector('.skills');

    if (skillsSection && isInViewport(skillsSection) && !skillsAnimated) {
        skillsAnimated = true;
        animateSkills();
    }
});

// Smooth opacity transition for portfolio items
const styleSheet = document.createElement('style');
styleSheet.textContent = `
    .portfolio-item {
        transition: opacity 0.3s ease;
        opacity: 1;
    }
`;
document.head.appendChild(styleSheet);
