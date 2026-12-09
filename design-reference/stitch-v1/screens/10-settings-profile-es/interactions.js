// Micro-interaction for ripples or feedback
        document.querySelectorAll('.setting-row').forEach(row => {
            row.addEventListener('click', (e) => {
                const ripple = document.createElement('div');
                ripple.classList.add('absolute', 'bg-primary/20', 'rounded-full', 'pointer-events-none');
                const rect = row.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                ripple.style.width = ripple.style.height = `${size}px`;
                ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
                ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
                ripple.style.transform = 'scale(0)';
                ripple.style.transition = 'transform 0.4s ease-out, opacity 0.4s';
                
                row.style.position = 'relative';
                row.style.overflow = 'hidden';
                row.appendChild(ripple);
                
                requestAnimationFrame(() => {
                    ripple.style.transform = 'scale(2)';
                    ripple.style.opacity = '0';
                });
                
                setTimeout(() => ripple.remove(), 400);
            });
        });

        // Toggle handling
        document.querySelectorAll('input[type="checkbox"]').forEach(toggle => {
            toggle.addEventListener('change', function() {
                const haptic = window.navigator.vibrate;
                if (haptic) haptic(10);
            });
        });
