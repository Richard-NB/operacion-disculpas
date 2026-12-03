        /**
         * 1. GENERADOR DE CORAZONES / PÉTALOS FLOTANTES EN EL FONDO
         * Crea elementos sutiles que flotan hacia arriba sin distraer la lectura.
         */
        function createFloatingHearts() {
            const container = document.getElementById('floating-bg');
            const symbols = ['♥', '♡', '🌸', '✨'];
            const colors = ['text-rose-200', 'text-pink-200', 'text-rose-300'];
            const count = 16; // Cantidad moderada para mantener elegancia y fluidez

            for (let i = 0; i < count; i++) {
                const el = document.createElement('span');
                const symbol = symbols[Math.floor(Math.random() * symbols.length)];
                const colorClass = colors[Math.floor(Math.random() * colors.length)];
                
                el.textContent = symbol;
                el.className = `floating-heart ${colorClass}`;
                
                // Posición, tamaño y tiempos aleatorios
                const left = Math.random() * 100;
                const size = Math.random() * 14 + 12; 
                const duration = Math.random() * 10 + 12;
                const delay = Math.random() * 12;

                el.style.left = `${left}vw`;
                el.style.fontSize = `${size}px`;
                el.style.animationDuration = `${duration}s`;
                el.style.animationDelay = `-${delay}s`;

                container.appendChild(el);
            }
        }

        /**
         * 2. LÓGICA DEL BOTÓN "NO" ESCAPISTA
         * Se mueve a una coordenada segura dentro de la ventana visible (viewport)
         * tanto en escritorio (mouseenter) como en dispositivos táctiles (touchstart).
         */
        const btnNo = document.getElementById('btn-no');
        const btnYes = document.getElementById('btn-yes');
        
        // Frases tiernas y divertidas que aparecen cuando intenta tocar el "No"
        const funnyMessages = [
            "¿Segura? 🥺",
            "Piénsalo bien 💕",
            "Ese botón no sirve 🙈",
            "Intenta con el otro ❤️",
            "¡Ups, se movió! ✨",
            "No seas malita 🥺",
            "¡Casi me atrapas! 😜",
            "Dale al rosado 💖",
            "¿De verdad? 😢"
        ];

        let escapeCount = 0;
        let yesScale = 1;

        function moveNoButton(e) {
            // Evitar que el evento táctil dispare un clic accidental
            if (e && e.type === 'touchstart') {
                e.preventDefault();
            }

            // Cambiar el botón a posición fija en toda la pantalla para que tenga libertad de movimiento
            if (btnNo.style.position !== 'fixed') {
                // Guardar su posición inicial antes de pasarlo a fixed para evitar saltos bruscos
                const rect = btnNo.getBoundingClientRect();
                btnNo.style.position = 'fixed';
                btnNo.style.left = `${rect.left}px`;
                btnNo.style.top = `${rect.top}px`;
            }

            // Actualizar texto con un mensaje tierno aleatorio
            const randomMsg = funnyMessages[escapeCount % funnyMessages.length];
            btnNo.textContent = randomMsg;
            escapeCount++;

            // Hacer crecer ligeramente el botón "Sí" para hacerlo aún más tentador (tope de 1.35x)
            if (yesScale < 1.35) {
                yesScale += 0.04;
                btnYes.style.transform = `scale(${yesScale})`;
            }

            // Calcular dimensiones reales del botón "No" con su nuevo texto
            const btnWidth = btnNo.offsetWidth;
            const btnHeight = btnNo.offsetHeight;

            // Margen de seguridad respecto a los bordes de la pantalla (24px)
            const margin = 24;
            const maxX = window.innerWidth - btnWidth - margin;
            const maxY = window.innerHeight - btnHeight - margin;

            // Obtener rectángulo del botón "Sí" para evitar que el "No" caiga justo encima tapándolo
            const yesRect = btnYes.getBoundingClientRect();

            let newX, newY;
            let attempts = 0;
            let overlapsYes = false;

            do {
                newX = Math.max(margin, Math.floor(Math.random() * maxX));
                newY = Math.max(margin, Math.floor(Math.random() * maxY));

                // Verificar si se superpone con el botón "Sí"
                overlapsYes = !(
                    newX + btnWidth < yesRect.left - 15 ||
                    newX > yesRect.right + 15 ||
                    newY + btnHeight < yesRect.top - 15 ||
                    newY > yesRect.bottom + 15
                );
                attempts++;
            } while (overlapsYes && attempts < 15);

            // Aplicar nuevas coordenadas
            btnNo.style.left = `${newX}px`;
            btnNo.style.top = `${newY}px`;
        }

        // Eventos para computadora y celular
        btnNo.addEventListener('mouseenter', moveNoButton);
        btnNo.addEventListener('touchstart', moveNoButton, { passive: false });
        btnNo.addEventListener('click', moveNoButton);

        // Asegurar que si la ventana cambia de tamaño o rota el celular, el botón no quede fuera
        window.addEventListener('resize', () => {
            if (btnNo.style.position === 'fixed') {
                const margin = 20;
                const currentLeft = parseFloat(btnNo.style.left) || 0;
                const currentTop = parseFloat(btnNo.style.top) || 0;
                const maxX = window.innerWidth - btnNo.offsetWidth - margin;
                const maxY = window.innerHeight - btnNo.offsetHeight - margin;

                btnNo.style.left = `${Math.min(Math.max(margin, currentLeft), Math.max(margin, maxX))}px`;
                btnNo.style.top = `${Math.min(Math.max(margin, currentTop), Math.max(margin, maxY))}px`;
            }
        });

        /**
         * 3. LÓGICA DEL BOTÓN "SÍ" Y CELEBRACIÓN
         */
        const apologyView = document.getElementById('apology-view');
        const celebrationView = document.getElementById('celebration-view');

        function launchHeartConfetti() {
            // Confeti en tonos románticos (rosados, rojos y dorados)
            const colors = ['#f43f5e', '#ec4899', '#fb7185', '#fda4af', '#fbbf24'];

            // Explosión inicial desde el centro
            confetti({
                particleCount: 90,
                spread: 75,
                origin: { y: 0.6 },
                colors: colors
            });

            // Dos ráfagas laterales después de 250ms
            setTimeout(() => {
                confetti({
                    particleCount: 50,
                    angle: 60,
                    spread: 55,
                    origin: { x: 0 },
                    colors: colors
                });
                confetti({
                    particleCount: 50,
                    angle: 120,
                    spread: 55,
                    origin: { x: 1 },
                    colors: colors
                });
            }, 250);
        }

        btnYes.addEventListener('click', () => {
            // Ocultar definitivamente el botón "No" (incluso si estaba en fixed fuera de la tarjeta)
            btnNo.style.display = 'none';

            // Cambiar de la vista de disculpa a la vista de celebración
            apologyView.classList.add('hidden');
            celebrationView.classList.remove('hidden');

            // Lanzar confeti de celebración
            launchHeartConfetti();
        });

        // Iniciar corazones flotantes al cargar la página
        window.addEventListener('DOMContentLoaded', createFloatingHearts);