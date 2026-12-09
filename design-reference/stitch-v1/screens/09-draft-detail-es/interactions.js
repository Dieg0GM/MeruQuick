function changeImage(index) {
            const mainImg = document.getElementById('main-image');
            const thumbnails = document.querySelectorAll('.grid.grid-cols-4 button');
            
            // This is a simulation since src is placeholder
            thumbnails.forEach(thumb => {
                thumb.classList.remove('border-primary');
                thumb.classList.add('border-surface-variant/20');
            });
            thumbnails[index].classList.remove('border-surface-variant/20');
            thumbnails[index].classList.add('border-primary');
            
            // Visual feedback for switch
            mainImg.style.opacity = '0.5';
            setTimeout(() => {
                mainImg.style.opacity = '1';
            }, 150);
        }

        // Simple animation logic for the save/list buttons
        document.querySelectorAll('button').forEach(btn => {
            btn.addEventListener('mousedown', () => {
                btn.style.transform = 'scale(0.96)';
            });
            btn.addEventListener('mouseup', () => {
                btn.style.transform = 'scale(1)';
            });
            btn.addEventListener('mouseleave', () => {
                btn.style.transform = 'scale(1)';
            });
        });
