const demoFlow = async () => {
            const upload = document.getElementById('demo-upload');
            const imgContainer = document.getElementById('demo-image-container');
            const scanner = document.getElementById('demo-scanner');
            const analysisBadge = document.getElementById('demo-analysis-badge');
            const results = document.getElementById('demo-results');
            const titleField = document.getElementById('type-title');
            const priceField = document.getElementById('type-price');
            const categoryField = document.getElementById('type-category');
            const statusField = document.getElementById('type-status');
            const cta = document.getElementById('demo-cta');

            const typeText = (el, text, speed = 50) => {
                return new Promise(resolve => {
                    let i = 0;
                    el.innerHTML = '';
                    el.classList.add('cursor-blink');
                    const timer = setInterval(() => {
                        el.innerHTML += text[i];
                        i++;
                        if (i >= text.length) {
                            clearInterval(timer);
                            el.classList.remove('cursor-blink');
                            resolve();
                        }
                    }, speed);
                });
            };

            while(true) {
                // Initial State
                upload.classList.remove('opacity-0');
                imgContainer.classList.add('demo-inactive');
                results.classList.add('demo-inactive');
                analysisBadge.classList.add('hidden');
                scanner.classList.add('hidden');
                cta.classList.add('opacity-0');
                titleField.innerHTML = '';
                priceField.innerHTML = '';
                categoryField.innerHTML = '';
                statusField.innerHTML = '';
                
                await new Promise(r => setTimeout(r, 2000));

                // Step 1: Uploading
                upload.classList.add('opacity-0');
                await new Promise(r => setTimeout(r, 600));
                imgContainer.classList.remove('demo-inactive');
                imgContainer.classList.add('demo-active');
                
                // Step 2: AI Analyzing
                await new Promise(r => setTimeout(r, 800));
                scanner.classList.remove('hidden');
                analysisBadge.classList.remove('hidden');
                
                await new Promise(r => setTimeout(r, 2000));
                scanner.classList.add('hidden');
                analysisBadge.classList.add('hidden');

                // Step 3: Typing
                results.classList.remove('demo-inactive');
                results.classList.add('demo-active');
                
                await typeText(titleField, 'ワイヤレスイヤホン 高音質 Bluetooth対応', 40);
                await new Promise(r => setTimeout(r, 300));
                await typeText(priceField, '¥3,980', 60);
                await new Promise(r => setTimeout(r, 300));
                await typeText(categoryField, '家電・スマホ・カメラ', 30);
                await new Promise(r => setTimeout(r, 300));
                await typeText(statusField, '目立った伤や汚れなし', 30);
                
                // Final State
                cta.classList.remove('opacity-0');
                
                await new Promise(r => setTimeout(r, 5000));
            }
        };

        window.onload = demoFlow;
