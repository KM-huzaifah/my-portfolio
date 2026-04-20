document.addEventListener('DOMContentLoaded', () => {
    // Smooth scroll for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Active navbar highlight on scroll
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    const setActiveLink = () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - sectionHeight / 3) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.href.includes(current)) {
                link.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', setActiveLink);
    setActiveLink(); // Initial call to set active link on page load

    // Typing animation for the hero section
    const typingTextElement = document.querySelector('.typing-text');
    const textToType = "Hello there! My name is Mohammed Huzaifah.";
    let charIndex = 0;

    const type = () => {
        if (charIndex < textToType.length) {
            typingTextElement.textContent += textToType.charAt(charIndex);
            charIndex++;
            setTimeout(type, 100);
        }
    };

    type();

    // Dark/Light mode toggle
    const modeToggle = document.querySelector('.mode-toggle i');
    const body = document.body;

    modeToggle.addEventListener('click', () => {
        body.classList.toggle('light-mode');
        if (body.classList.contains('light-mode')) {
            modeToggle.classList.remove('fa-sun');
            modeToggle.classList.add('fa-moon');
        } else {
            modeToggle.classList.remove('fa-moon');
            modeToggle.classList.add('fa-sun');
        }
    });

    // Animated skill progress bars on scroll
    const skillsSection = document.getElementById('skills');
    const skillProgressBars = document.querySelectorAll('.skill-progress');

    const animateSkillBars = () => {
        const sectionTop = skillsSection.getBoundingClientRect().top;
        const screenHeight = window.innerHeight;

        if (sectionTop < screenHeight / 1.5) {
            skillProgressBars.forEach(bar => {
                const progress = bar.getAttribute('data-progress');
                bar.style.width = `${progress}%`;
            });
            window.removeEventListener('scroll', animateSkillBars);
        }
    };

    window.addEventListener('scroll', animateSkillBars);

    // Number counters for achievements
    const counters = document.querySelectorAll('.counter');
    const achievementsSection = document.getElementById('achievements');
    let countersAnimated = false;

    const animateCounters = () => {
        if (countersAnimated) return;
        const sectionTop = achievementsSection.getBoundingClientRect().top;
        const screenHeight = window.innerHeight;

        if (sectionTop < screenHeight / 1.5) {
            counters.forEach(counter => {
                const target = +counter.getAttribute('data-target');
                let count = 0;
                const increment = target / 200;

                const updateCounter = () => {
                    if (count < target) {
                        count += increment;
                        counter.innerText = Math.ceil(count);
                        setTimeout(updateCounter, 1);
                    } else {
                        counter.innerText = target;
                    }
                };
                updateCounter();
            });
            countersAnimated = true;
        }
    };

    window.addEventListener('scroll', animateCounters);

    // Project gallery with modal preview
    const projectCards = document.querySelectorAll('.project-card');
    const modals = document.querySelectorAll('.modal');
    const closeButtons = document.querySelectorAll('.close-btn');

    projectCards.forEach(card => {
        card.addEventListener('click', () => {
            const modalId = card.getAttribute('data-modal-target');
            document.getElementById(modalId).style.display = 'block';
        });
    });

    closeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            btn.closest('.modal').style.display = 'none';
        });
    });

    window.addEventListener('click', (event) => {
        modals.forEach(modal => {
            if (event.target === modal) {
                modal.style.display = 'none';
            }
        });
    });

    // Contact form validation and success message
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;

        // Simple validation
        if (name === "" || email === "" || message === "") {
            formStatus.textContent = "Please fill in all fields.";
            formStatus.style.color = "red";
            return;
        }

        if (!/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(email)) {
            formStatus.textContent = "Please enter a valid email address.";
            formStatus.style.color = "red";
            return;
        }

        // Simulate form submission
        setTimeout(() => {
            formStatus.textContent = "Thank you for your message! I'll get back to you shortly.";
            formStatus.style.color = "green";
            contactForm.reset();
        }, 1000);
    });
});