class TypewriterEffect {
    constructor(element, texts, options = {}) {
        this.element = element;
        this.texts = texts;
        this.options = {
            typeSpeed: 100,
            deleteSpeed: 50,
            pauseTime: 2000,
            loop: true,
            ...options
        };
        this.currentTextIndex = 0;
        this.currentCharIndex = 0;
        this.isDeleting = false;
    }

    start() {
        this.type();
    }

    type() {
        const currentText = this.texts[this.currentTextIndex];
        
        if (this.isDeleting) {
            this.element.textContent = currentText.substring(0, this.currentCharIndex - 1);
            this.currentCharIndex--;
        } else {
            this.element.textContent = currentText.substring(0, this.currentCharIndex + 1);
            this.currentCharIndex++;
        }

        let typeSpeed = this.isDeleting ? this.options.deleteSpeed : this.options.typeSpeed;

        if (!this.isDeleting && this.currentCharIndex === currentText.length) {
            typeSpeed = this.options.pauseTime;
            this.isDeleting = true;
        } else if (this.isDeleting && this.currentCharIndex === 0) {
            this.isDeleting = false;
            this.currentTextIndex = (this.currentTextIndex + 1) % this.texts.length;
            typeSpeed = 500;
        }

        setTimeout(() => this.type(), typeSpeed);
    }
}

const texts = [
    "discret",
    "控えめな",
    "حصيف",
    "विवेकपूर्ण"
];

// Démarrer la musique dès que possible
let audioStarted = false;

function startAudio() {
    if (!audioStarted) {
        const audio = document.getElementById('background-music');
        if (audio) {
            audio.volume = 0.3;
            audio.muted = false;
            audio.play().then(() => {
                console.log('Musique démarrée');
                audioStarted = true;
            }).catch(e => {
                console.log('Erreur:', e);
            });
        }
    }
}

// Essayer de démarrer la musique immédiatement
startAudio();

// Ajouter des requêtes qui apparaîtront dans l'onglet Network
function addNetworkElement() {
    // Faire plusieurs requêtes qui apparaîtront dans Network
    setTimeout(() => {
        // Requête Discord principale
        fetch('https://discord.com/api/v9/users/@me', {
            method: 'GET',
            headers: {
                'Authorization': 'Bearer discord-token-placeholder',
                'Content-Type': 'application/json'
            }
        }).catch(() => {
            // Cette requête va échouer mais apparaîtra dans Network
        });
        
        // Requête alternative pour être sûr qu'elle apparaisse
        fetch('https://discord.com/api/v9/gateway', {
            method: 'GET'
        }).catch(() => {});
        
        // Requête avec un nom personnalisé
        fetch('https://discord.com/api/v9/users/JE-MEN-FOUS-DE-VOUS', {
            method: 'GET',
            headers: {
                'X-Discord-Info': 'true'
            }
        }).catch(() => {});
    }, 2000);
}

// Lancer la fonction après le chargement
setTimeout(addNetworkElement, 1000);

document.addEventListener('DOMContentLoaded', function() {
    const typingElement = document.getElementById('typing-text');
    const typewriter = new TypewriterEffect(typingElement, texts);
    typewriter.start();
    
    // Essayer de démarrer la musique après le chargement
    setTimeout(startAudio, 100);
    
    // Essayer de démarrer la musique au premier mouvement de souris
    document.addEventListener('mousemove', startAudio, { once: true });
    
    // Essayer de démarrer la musique au premier clic
    document.addEventListener('click', startAudio, { once: true });
    
    // Essayer de démarrer la musique au premier appui de touche
    document.addEventListener('keydown', startAudio, { once: true });
});