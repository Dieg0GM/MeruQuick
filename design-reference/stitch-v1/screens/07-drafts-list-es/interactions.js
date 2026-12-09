document.querySelectorAll('article').forEach(card => {
            card.addEventListener('touchstart', () => {
                card.style.transform = 'scale(0.98)';
                card.style.transition = 'transform 0.1s ease';
            });
            card.addEventListener('touchend', () => {
                card.style.transform = 'scale(1)';
            });
        });

        // Filter selection logic
        const filterBtns = document.querySelectorAll('button.rounded-full');
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => {
                    b.classList.remove('bg-primary', 'text-on-primary');
                    b.classList.add('bg-surface-container-high', 'text-on-surface-variant');
                });
                btn.classList.remove('bg-surface-container-high', 'text-on-surface-variant');
                btn.classList.add('bg-primary', 'text-on-primary');
            });
        });
