// Micro-interaction: Password toggle visibility
        const toggleBtn = document.querySelector('button span:contains("visibility")')?.parentElement;
        const passwordInput = document.getElementById('password');

        if (toggleBtn && passwordInput) {
            toggleBtn.addEventListener('click', () => {
                const isPassword = passwordInput.type === 'password';
                passwordInput.type = isPassword ? 'text' : 'password';
                toggleBtn.querySelector('span').textContent = isPassword ? 'visibility_off' : 'visibility';
            });
        }

        // Custom selector helper since :contains is not standard JS
        document.querySelectorAll('button span').forEach(span => {
            if (span.textContent === 'visibility') {
                span.parentElement.addEventListener('click', () => {
                    const input = span.parentElement.parentElement.querySelector('input');
                    const isPassword = input.type === 'password';
                    input.type = isPassword ? 'text' : 'password';
                    span.textContent = isPassword ? 'visibility_off' : 'visibility';
                });
            }
        });
