// Micro-interactions for scrolling
        window.addEventListener('scroll', () => {
            const nav = document.querySelector('nav');
            if (window.scrollY > 20) {
                nav.classList.add('bg-background/95');
                nav.classList.add('shadow-lg');
            } else {
                nav.classList.remove('bg-background/95');
                nav.classList.remove('shadow-lg');
            }
        });

        // Simple observer for reveal animation
        const observerOptions = { threshold: 0.1 };
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('opacity-100');
                    entry.target.classList.add('translate-y-0');
                }
            });
        }, observerOptions);

        document.querySelectorAll('.glass-card').forEach(card => {
            card.classList.add('opacity-0', 'translate-y-4', 'transition-all', 'duration-700');
            observer.observe(card);
        });
