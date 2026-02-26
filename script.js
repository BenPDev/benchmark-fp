document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('.slide');
    const slider = document.getElementById('slider');
    const indicatorContainer = document.getElementById('slide-indicators');

    // Generate indicators
    slides.forEach((slide, index) => {
        const dot = document.createElement('div');
        dot.classList.add('nav-dot');
        dot.dataset.index = index;

        // Click to navigate
        dot.addEventListener('click', () => {
            slide.scrollIntoView({ behavior: 'smooth' });
        });

        indicatorContainer.appendChild(dot);
    });

    const dots = document.querySelectorAll('.nav-dot');

    // Intersection Observer for Animations and Navigation Dots
    const observerOptions = {
        root: slider,
        threshold: 0.5 // Trigger when 50% of the slide is visible
    };

    const elementsToReveal = document.querySelectorAll('.slide-up, .slide-up-1, .slide-up-2, .slide-up-3');
    const counters = document.querySelectorAll('.counter');
    let animationsTriggered = new Set();

    const slideObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Update dots
                const index = Array.from(slides).indexOf(entry.target);
                dots.forEach(d => d.classList.remove('active'));
                if (dots[index]) dots[index].classList.add('active');

                // Trigger reveals in this slide
                const reveals = entry.target.querySelectorAll('.slide-up, .slide-up-1, .slide-up-2, .slide-up-3');
                reveals.forEach(el => el.classList.add('is-visible'));

                // Trigger counters if slide 13
                if (entry.target.id === 'slide-13' && !animationsTriggered.has('slide-13')) {
                    animationsTriggered.add('slide-13');
                    runCounters(entry.target);
                }
            } else {
                // Optional: remove is-visible class to reset animation when scrolling away
                // const reveals = entry.target.querySelectorAll('.slide-up, .slide-up-1, .slide-up-2, .slide-up-3');
                // reveals.forEach(el => el.classList.remove('is-visible'));
            }
        });
    }, observerOptions);

    slides.forEach(slide => slideObserver.observe(slide));

    // Counter Animation Logic
    function runCounters(slide) {
        const slideCounters = slide.querySelectorAll('.counter');
        const duration = 2000; // 2 seconds

        slideCounters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'), 10);
            const startStr = counter.innerText;
            const start = isNaN(parseInt(startStr, 10)) ? 0 : parseInt(startStr, 10);
            const frames = 60;
            const step = (target - start) / (duration / (1000 / frames));

            let current = start;

            const timer = setInterval(() => {
                current += step;
                if (current >= target) {
                    counter.innerText = target;
                    clearInterval(timer);
                } else {
                    counter.innerText = Math.floor(current);
                }
            }, 1000 / frames);
        });
    }

    // Keyboard Navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === 'Spacebar' || e.key === ' ') {
            e.preventDefault();
            const currentHeight = slider.clientHeight;
            slider.scrollBy({ top: currentHeight, behavior: 'smooth' });
        } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
            e.preventDefault();
            const currentHeight = slider.clientHeight;
            slider.scrollBy({ top: -currentHeight, behavior: 'smooth' });
        }
    });

    // Initial Trigger for slide 1 (in case intersection observer is delayed)
    setTimeout(() => {
        const slide1Reveals = document.getElementById('slide-1').querySelectorAll('.slide-up, .slide-up-1, .slide-up-2, .slide-up-3');
        slide1Reveals.forEach(el => el.classList.add('is-visible'));
    }, 100);
});
