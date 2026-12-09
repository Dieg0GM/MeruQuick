// Micro-interaction for input fields
        document.querySelectorAll('input').forEach(input => {
            input.addEventListener('focus', () => {
                input.parentElement.classList.add('ai-glow');
            });
            input.addEventListener('blur', () => {
                input.parentElement.classList.remove('ai-glow');
            });
        });

        // Simple form validation visual cue
        const loginBtn = document.querySelector('button[type="submit"]');
        loginBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const originalText = loginBtn.innerText;
            loginBtn.innerHTML = '<span class="material-symbols-outlined animate-spin text-lg">sync</span>';
            loginBtn.classList.add('opacity-80');
            
            setTimeout(() => {
                loginBtn.innerHTML = originalText;
                loginBtn.classList.remove('opacity-80');
            }, 1500);
        });
