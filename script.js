// JUEGO INTERACTIVO - INVITACIÓN ESPECIAL
// Código completo con todas las funcionalidades

// ================= CONFIGURACIÓN INICIAL =================
const gameData = {
    currentStep: 0,
    musicEnabled: true,
    dialogs: [
        {
            text: "¡Hola! Soy el novio de su hija 😊",
            options: ["¡Hola! ¿Qué tal estás?", "¿En qué puedo ayudarte?"]
        },
        {
            text: "Quiero hablarle con mucho respeto sobre algo importante...",
            options: ["Claro, te escucho con atención", "Adelante, estoy aquí para escucharte"]
        },
        {
            text: "Me gustaría pedirle permiso para una aventura muy especial 🏞️",
            options: ["¿Qué tipo de aventura?", "Cuéntame más sobre este plan"]
        },
        {
            text: "Quisiera invitar a su hija a un viaje familiar a un pueblo tranquilo y seguro 👨‍👩‍👧‍👦",
            options: ["¿Es un lugar seguro?", "¿Quiénes más irían en el viaje?"]
        },
        {
            text: "Será un viaje supervisado por mi familia completa. ¡Prometo cuidarla como un tesoro! 💎",
            options: ["Ver la invitación completa ✨"]
        }
    ]
};

// ================= ELEMENTOS DEL DOM =================
const screens = {
    start: document.getElementById('start-screen'),
    game: document.getElementById('game-screen'),
    invitation: document.getElementById('invitation-screen'),
    celebration: document.getElementById('celebration-screen')
};

const buttons = {
    start: document.getElementById('start-btn'),
    back: document.getElementById('back-btn'),
    accept: document.getElementById('accept-btn'),
    restart: document.getElementById('restart-btn'),
    return: document.getElementById('return-btn'),
    share: document.getElementById('share-btn')
};

const musicButtons = document.querySelectorAll('.music-btn');
const backgroundMusic = document.getElementById('background-music');
const dialogText = document.getElementById('dialog-text');
const optionsContainer = document.getElementById('options-container');
const progressFill = document.getElementById('progress-fill');
const progressText = document.getElementById('progress-text');

// ================= INICIALIZACIÓN DEL JUEGO =================
function initGame() {
    // Mostrar pantalla inicial
    showScreen('start');
    
    // Configurar eventos de los botones principales
    buttons.start.addEventListener('click', () => showScreen('game'));
    buttons.back.addEventListener('click', previousDialog);
    buttons.accept.addEventListener('click', () => showScreen('celebration'));
    buttons.restart.addEventListener('click', restartGame);
    buttons.return.addEventListener('click', () => {
        gameData.currentStep = 0;
        showScreen('start');
    });
    
    if (buttons.share) {
        buttons.share.addEventListener('click', shareJoy);
    }
    
    // Configurar botones de música
    musicButtons.forEach(btn => {
        btn.addEventListener('click', toggleMusic);
    });
    
    // Iniciar música de fondo
    if (gameData.musicEnabled) {
        setTimeout(() => {
            backgroundMusic.play().catch(e => {
                console.log("Autoplay bloqueado, necesitará interacción del usuario");
            });
        }, 1000);
    }
    
    // Cargar primer diálogo
    loadDialog(gameData.currentStep);
    
    // Efectos especiales iniciales
    initSpecialEffects();
    
    // Para móviles: permitir música después del primer toque
    document.addEventListener('touchstart', function enableAudio() {
        if (gameData.musicEnabled && backgroundMusic.paused) {
            backgroundMusic.play().catch(e => console.log("Error audio:", e));
        }
    }, { once: true });
}

// ================= FUNCIONES PRINCIPALES =================

// Mostrar una pantalla específica
function showScreen(screenName) {
    // Ocultar todas las pantallas
    Object.values(screens).forEach(screen => {
        if (screen) screen.classList.remove('active');
    });
    
    // Mostrar la pantalla solicitada
    if (screens[screenName]) {
        screens[screenName].classList.add('active');
    }
    
    // Si es la pantalla de juego, cargar diálogo actual
    if (screenName === 'game') {
        loadDialog(gameData.currentStep);
    }
    
    // Efectos visuales al cambiar de pantalla
    addScreenTransitionEffect();
}

// Cargar diálogo según el paso actual
function loadDialog(step) {
    if (step >= gameData.dialogs.length) {
        showScreen('invitation');
        return;
    }
    
    const dialog = gameData.dialogs[step];
    
    // Actualizar texto del diálogo con efecto de escritura
    typeWriterEffect(dialogText, dialog.text);
    
    // Limpiar opciones anteriores
    if (optionsContainer) {
        optionsContainer.innerHTML = '';
        
        // Crear nuevas opciones
        dialog.options.forEach((optionText, index) => {
            const optionButton = document.createElement('button');
            optionButton.className = 'option';
            optionButton.textContent = optionText;
            optionButton.addEventListener('click', () => nextDialog());
            
            // Efecto visual al crear opción
            setTimeout(() => {
                optionButton.style.opacity = '1';
                optionButton.style.transform = 'translateX(0)';
            }, index * 200);
            
            optionButton.style.opacity = '0';
            optionButton.style.transform = 'translateX(-20px)';
            optionButton.style.transition = 'all 0.5s ease';
            
            optionsContainer.appendChild(optionButton);
        });
    }
    
    // Actualizar barra de progreso
    updateProgress(step);
    
    // Efecto en el avatar
    animateAvatar();
}

// Efecto de máquina de escribir para el texto
function typeWriterEffect(element, text) {
    if (!element) return;
    
    element.textContent = '';
    let i = 0;
    
    function typeChar() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(typeChar, 50);
        }
    }
    
    typeChar();
}

// Avanzar al siguiente diálogo
function nextDialog() {
    gameData.currentStep++;
    
    // Efecto visual de transición
    const dialogBox = document.querySelector('.dialog-box');
    if (dialogBox) {
        dialogBox.style.transform = 'scale(0.95)';
        dialogBox.style.opacity = '0.8';
        
        setTimeout(() => {
            dialogBox.style.transform = 'scale(1)';
            dialogBox.style.opacity = '1';
            loadDialog(gameData.currentStep);
        }, 300);
    } else {
        loadDialog(gameData.currentStep);
    }
    
    // Sonido de avance
    playSoundEffect('advance');
}

// Retroceder al diálogo anterior
function previousDialog() {
    if (gameData.currentStep > 0) {
        gameData.currentStep--;
        loadDialog(gameData.currentStep);
        
        // Efecto visual de retroceso
        const dialogBox = document.querySelector('.dialog-box');
        if (dialogBox) {
            dialogBox.style.transform = 'translateX(-20px)';
            setTimeout(() => {
                dialogBox.style.transform = 'translateX(0)';
            }, 300);
        }
    }
}

// Actualizar barra de progreso
function updateProgress(step) {
    if (!progressFill || !progressText) return;
    
    const progress = ((step + 1) / gameData.dialogs.length) * 100;
    progressFill.style.width = `${progress}%`;
    progressText.textContent = `${step + 1}/${gameData.dialogs.length}`;
    
    // Efecto de brillo en la barra
    progressFill.style.boxShadow = '0 0 15px #FF9E6D';
    setTimeout(() => {
        progressFill.style.boxShadow = 'none';
    }, 500);
}

// Reiniciar el juego
function restartGame() {
    gameData.currentStep = 0;
    showScreen('game');
    
    // Efecto de reinicio
    const container = document.querySelector('.game-container');
    if (container) {
        container.style.animation = 'none';
        setTimeout(() => {
            container.style.animation = 'fadeIn 0.5s ease';
        }, 10);
    }
}

// ================= CONTROL DE MÚSICA =================
function toggleMusic() {
    gameData.musicEnabled = !gameData.musicEnabled;
    
    if (gameData.musicEnabled) {
        backgroundMusic.play().catch(e => console.log("Error play:", e));
        musicButtons.forEach(btn => {
            if (btn) btn.innerHTML = '<i class="fas fa-volume-up"></i> MÚSICA: ON';
        });
    } else {
        backgroundMusic.pause();
        musicButtons.forEach(btn => {
            if (btn) btn.innerHTML = '<i class="fas fa-volume-mute"></i> MÚSICA: OFF';
        });
    }
    
    // Efecto visual al cambiar música
    const icon = document.querySelector('.music-btn i');
    if (icon) {
        icon.style.transform = 'scale(1.5)';
        setTimeout(() => {
            icon.style.transform = 'scale(1)';
        }, 300);
    }
}

// ================= EFECTOS ESPECIALES =================
function initSpecialEffects() {
    // Animación de personajes en pantalla inicial
    const characters = document.querySelectorAll('.character');
    if (characters.length > 0) {
        characters.forEach((char, index) => {
            setInterval(() => {
                char.style.transform = `translateY(${Math.sin(Date.now() / 1000 + index) * 20}px)`;
            }, 50);
        });
    }
    
    // Parpadeo de estrellas
    const sparkles = document.querySelectorAll('.sparkle');
    sparkles.forEach((sparkle, index) => {
        setInterval(() => {
            sparkle.style.opacity = Math.random() > 0.5 ? '1' : '0.3';
        }, 500 + index * 200);
    });
    
    // Animación de nubes
    const clouds = document.querySelectorAll('.cloud');
    clouds.forEach((cloud, index) => {
        let position = parseInt(cloud.style.left) || (index * 100);
        setInterval(() => {
            position -= 0.5;
            if (position < -100) position = 800;
            cloud.style.left = `${position}px`;
        }, 50);
    });
}

function animateAvatar() {
    const avatar = document.querySelector('.dialog-avatar');
    if (avatar) {
        avatar.style.transform = 'scale(1.2) rotate(10deg)';
        setTimeout(() => {
            avatar.style.transform = 'scale(1) rotate(0deg)';
        }, 300);
    }
}

function addScreenTransitionEffect() {
    const container = document.querySelector('.game-container');
    if (container) {
        container.style.animation = 'none';
        setTimeout(() => {
            container.style.animation = 'fadeIn 0.5s ease';
        }, 10);
    }
}

function playSoundEffect(type) {
    if (!gameData.musicEnabled) return;
    
    try {
        // Crear un sonido simple
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.value = type === 'advance' ? 800 : 600;
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.2);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.2);
    } catch (e) {
        // Si no funciona AudioContext, usar beep simple
        console.log("Sonido simple");
    }
}

// ================= FUNCIÓN DE COMPARTIR =================
function shareJoy() {
    const shareText = "¡He concedido mi permiso para una aventura especial en el pueblo! 🎉 #InvitaciónEspecial";
    
    if (navigator.share) {
        navigator.share({
            title: 'Invitación Especial',
            text: shareText,
            url: window.location.href
        }).then(() => {
            showShareConfirmation();
        }).catch(console.error);
    } else if (navigator.clipboard) {
        // Copiar al portapapeles como alternativa
        navigator.clipboard.writeText(shareText).then(() => {
            showShareConfirmation();
        }).catch(() => {
            // Fallback si clipboard no funciona
            alert("¡Invitación especial compartida! 🎉");
        });
    } else {
        alert("¡Invitación especial compartida! 🎉");
    }
}

function showShareConfirmation() {
    if (!buttons.share) return;
    
    const originalText = buttons.share.innerHTML;
    const originalBg = buttons.share.style.background;
    
    buttons.share.innerHTML = '<i class="fas fa-check"></i> ¡COMPARTIDO!';
    buttons.share.style.background = 'linear-gradient(45deg, #06D6A0, #0CB48A)';
    
    setTimeout(() => {
        buttons.share.innerHTML = originalText;
        buttons.share.style.background = originalBg;
    }, 2000);
}

// ================= EFECTOS ADICIONALES =================
function addButtonEffects() {
    document.querySelectorAll('.btn, .option').forEach(button => {
        if (!button) return;
        
        button.addEventListener('mousedown', function() {
            this.style.transform = 'scale(0.95)';
        });
        
        button.addEventListener('mouseup', function() {
            this.style.transform = '';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
        
        button.addEventListener('touchstart', function() {
            this.style.transform = 'scale(0.95)';
        });
        
        button.addEventListener('touchend', function() {
            this.style.transform = '';
        });
    });
}

// Efecto de brillo aleatorio en elementos
function addRandomSparkleEffect() {
    setInterval(() => {
        const elements = document.querySelectorAll('.btn, .character, .sparkle, .invitation-icon i');
        if (elements.length > 0) {
            const randomIndex = Math.floor(Math.random() * elements.length);
            const randomElement = elements[randomIndex];
            
            if (randomElement) {
                randomElement.style.filter = 'brightness(1.3) drop-shadow(0 0 8px rgba(255, 215, 102, 0.7))';
                setTimeout(() => {
                    randomElement.style.filter = '';
                }, 500);
            }
        }
    }, 2000);
}

// ================= INICIALIZAR CUANDO EL DOM ESTÉ LISTO =================
document.addEventListener('DOMContentLoaded', function() {
    // Esperar un momento para que todos los elementos carguen
    setTimeout(() => {
        initGame();
        addButtonEffects();
        addRandomSparkleEffect();
        
        // Iniciar animación de confeti si estamos en pantalla de celebración
        if (document.getElementById('celebration-screen')?.classList.contains('active')) {
            startConfetti();
        }
    }, 100);
});

// Función para animación de confeti adicional
function startConfetti() {
    const confettiContainer = document.querySelector('.confetti-container');
    if (!confettiContainer) return;
    
    // Crear más confeti
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = `${Math.random() * 100}%`;
            confetti.style.background = `hsl(${Math.random() * 360}, 100%, 60%)`;
            confetti.style.width = `${Math.random() * 15 + 5}px`;
            confetti.style.height = confetti.style.width;
            confetti.style.animationDelay = `${Math.random() * 5}s`;
            confetti.style.animationDuration = `${Math.random() * 3 + 2}s`;
            
            confettiContainer.appendChild(confetti);
            
            // Remover después de animación
            setTimeout(() => {
                if (confetti.parentNode) {
                    confetti.parentNode.removeChild(confetti);
                }
            }, 7000);
        }, i * 200);
    }
}

// Para mejor experiencia en móviles
window.addEventListener('load', function() {
    // Ajustar altura para móviles
    if (window.innerWidth <= 768) {
        document.body.style.minHeight = window.innerHeight + 'px';
    }
    
    // Prevenir zoom en inputs en iOS
    document.addEventListener('touchstart', function(event) {
        if (event.target.tagName === 'INPUT' || event.target.tagName === 'TEXTAREA' || event.target.tagName === 'SELECT') {
            event.preventDefault();
        }
    }, { passive: false });
});

// Detectar si es dispositivo táctil
const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

if (isTouchDevice) {
    document.body.classList.add('touch-device');
    
    // Mejorar feedback táctil
    document.addEventListener('touchstart', function() {}, { passive: true });
}