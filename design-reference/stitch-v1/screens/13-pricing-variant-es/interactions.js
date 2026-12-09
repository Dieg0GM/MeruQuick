const toggleBtn = document.getElementById('billing-toggle');
        const toggleCircle = document.getElementById('toggle-circle');
        const proPrice = document.getElementById('pro-price');
        const proPeriod = document.getElementById('pro-period');

        let isYearly = false;

        toggleBtn.addEventListener('click', () => {
            isYearly = !isYearly;
            
            if (isYearly) {
                toggleCircle.style.transform = 'translateX(1.5rem)';
                toggleBtn.classList.replace('bg-surface-container-high', 'bg-primary-container');
                proPrice.innerText = '$232'; // 29 * 12 * 0.8
                proPeriod.innerText = '/año';
            } else {
                toggleCircle.style.transform = 'translateX(0)';
                toggleBtn.classList.replace('bg-primary-container', 'bg-surface-container-high');
                proPrice.innerText = '$29';
                proPeriod.innerText = '/mes';
            }

            // Simple scale animation
            proPrice.style.transition = 'transform 0.2s';
            proPrice.style.transform = 'scale(1.1)';
            setTimeout(() => {
                proPrice.style.transform = 'scale(1)';
            }, 200);
        });
