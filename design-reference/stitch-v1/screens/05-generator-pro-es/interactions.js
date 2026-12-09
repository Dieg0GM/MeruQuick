// Simple interactivity for the copy button
        document.querySelectorAll('button').forEach(btn => {
            btn.addEventListener('click', function(e) {
                if (this.innerText.includes('コピー')) {
                    const originalText = this.innerHTML;
                    this.innerHTML = '<span class="material-symbols-outlined text-sm">check</span><span class="font-label-md">Copiado!</span>';
                    this.classList.add('bg-green-500/20', 'text-green-400');
                    setTimeout(() => {
                        this.innerHTML = originalText;
                        this.classList.remove('bg-green-500/20', 'text-green-400');
                    }, 2000);
                }
            });
        });

        // Drop zone highlight
        const dropzone = document.querySelector('.group.cursor-pointer');
        ['dragenter', 'dragover'].forEach(eventName => {
            dropzone.addEventListener(eventName, () => dropzone.classList.add('border-primary', 'bg-primary/5'), false);
        });
        ['dragleave', 'drop'].forEach(eventName => {
            dropzone.addEventListener(eventName, () => dropzone.classList.remove('border-primary', 'bg-primary/5'), false);
        });
