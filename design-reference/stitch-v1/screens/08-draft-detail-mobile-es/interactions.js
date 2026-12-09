document.querySelectorAll('input, textarea').forEach(el => {
            el.addEventListener('focus', () => {
                el.parentElement.classList.add('shadow-[0_0_15px_rgba(208,188,255,0.2)]');
            });
            el.addEventListener('blur', () => {
                el.parentElement.classList.remove('shadow-[0_0_15px_rgba(208,188,255,0.2)]');
            });
        });

        // Simple gallery dot scroll sync
        const gallery = document.querySelector('.overflow-x-auto');
        const dots = document.querySelectorAll('.flex.gap-1.5 div');
        
        gallery.addEventListener('scroll', () => {
            const index = Math.round(gallery.scrollLeft / gallery.clientWidth);
            dots.forEach((dot, i) => {
                dot.classList.toggle('bg-primary', i === index);
                dot.classList.toggle('bg-white/40', i !== index);
            });
        });
