let currentStep = 1;
        const totalSteps = 3;
        
        const nextBtn = document.getElementById('next-btn');
        const prevBtn = document.getElementById('prev-btn');
        const stepNumDisplay = document.getElementById('current-step-num');

        function updateSteps() {
            // Hide all steps
            for(let i=1; i<=totalSteps; i++) {
                const step = document.getElementById(`step-${i}`);
                step.classList.add('hidden-step');
                step.classList.remove('active-step');
            }

            // Show current step
            const activeStep = document.getElementById(`step-${currentStep}`);
            activeStep.classList.remove('hidden-step');
            activeStep.classList.add('active-step');

            // Update UI
            stepNumDisplay.textContent = currentStep;
            
            // Buttons logic
            if(currentStep === 1) {
                prevBtn.classList.add('opacity-0', 'pointer-events-none');
            } else {
                prevBtn.classList.remove('opacity-0', 'pointer-events-none');
            }

            if(currentStep === totalSteps) {
                nextBtn.classList.add('hidden');
            } else {
                nextBtn.classList.remove('hidden');
            }

            // Scroll to top
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        nextBtn.addEventListener('click', () => {
            if(currentStep < totalSteps) {
                currentStep++;
                updateSteps();
            }
        });

        prevBtn.addEventListener('click', () => {
            if(currentStep > 1) {
                currentStep--;
                updateSteps();
            }
        });

        // Mock upload interaction
        document.getElementById('upload-zone').addEventListener('click', () => {
            document.getElementById('file-input').click();
        });

        document.getElementById('file-input').addEventListener('change', () => {
            // Simulate processing then move to step 2
            nextBtn.innerHTML = '<span class="material-symbols-outlined animate-spin">sync</span> Procesando...';
            setTimeout(() => {
                nextBtn.innerHTML = 'Continuar <span class="material-symbols-outlined text-sm">arrow_forward</span>';
                currentStep = 2;
                updateSteps();
            }, 1200);
        });
