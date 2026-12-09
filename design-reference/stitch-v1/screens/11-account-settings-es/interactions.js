// Micro-interactions and interactive logic
        document.querySelectorAll('button').forEach(btn => {
            btn.addEventListener('click', function() {
                // Flash effect for buttons
                const originalBg = this.style.backgroundColor;
                this.style.opacity = '0.7';
                setTimeout(() => {
                    this.style.opacity = '1';
                }, 100);
            });
        });

        // Simple mock logic for language selection
        const langButtons = document.querySelectorAll('section:nth-of-type(1) button');
        langButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                langButtons.forEach(b => {
                    b.classList.remove('border-2', 'border-primary', 'bg-primary/5', 'shadow-[0_0_12px_rgba(208,188,255,0.2)]');
                    b.classList.add('border', 'border-surface-variant/20', 'bg-surface-container-low');
                    const textSpan = b.querySelector('span:first-child');
                    const labelSpan = b.querySelector('span:last-child');
                    textSpan.classList.add('opacity-50');
                    textSpan.classList.remove('text-primary');
                    labelSpan.classList.remove('text-primary', 'font-bold');
                    labelSpan.classList.add('text-on-surface-variant');
                });
                
                btn.classList.remove('border', 'border-surface-variant/20', 'bg-surface-container-low');
                btn.classList.add('border-2', 'border-primary', 'bg-primary/5', 'shadow-[0_0_12px_rgba(208,188,255,0.2)]');
                const textSpan = btn.querySelector('span:first-child');
                const labelSpan = btn.querySelector('span:last-child');
                textSpan.classList.remove('opacity-50');
                textSpan.classList.add('text-primary');
                labelSpan.classList.add('text-primary', 'font-bold');
                labelSpan.classList.remove('text-on-surface-variant');
            });
        });
