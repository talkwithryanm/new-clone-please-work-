// Dance Stories - Interactive JavaScript

document.addEventListener('DOMContentLoaded', () => {
    initRotatingWords();
    initVideoCards();
    initScrollAnimations();
});

// ===== Rotating Words Animation =====
function initRotatingWords() {
    const words = [
        'Freedom',
        'Expression',
        'Joy',
        'Connection',
        'Healing',
        'Passion',
        'Movement',
        'Life',
        'Power',
        'Art',
        'Identity',
        'Community'
    ];

    const wordElement = document.getElementById('rotatingWord');
    if (!wordElement) return;

    let currentIndex = 0;

    function changeWord() {
        // Fade out
        wordElement.style.opacity = '0';
        wordElement.style.transform = 'translateY(-10px)';

        setTimeout(() => {
            currentIndex = (currentIndex + 1) % words.length;
            wordElement.textContent = words[currentIndex];

            // Fade in
            wordElement.style.opacity = '1';
            wordElement.style.transform = 'translateY(0)';
        }, 300);
    }

    // Add CSS transition
    wordElement.style.transition = 'opacity 0.3s ease, transform 0.3s ease';

    // Change word every 3 seconds
    setInterval(changeWord, 3000);
}

// ===== Video Card Interactions =====
function initVideoCards() {
    const videoCards = document.querySelectorAll('.video-card');

    videoCards.forEach(card => {
        card.addEventListener('click', () => {
            // Get the dancer name from the sibling card
            const storyCard = card.closest('.story-card');
            const dancerName = storyCard.querySelector('.dancer-info h3').textContent;

            // Simulate video play (in a real app, this would open a video modal)
            console.log(`Playing video for: ${dancerName}`);

            // Add a visual feedback
            card.style.transform = 'scale(0.98)';
            setTimeout(() => {
                card.style.transform = '';
            }, 150);

            // You could implement a video modal here
            showVideoModal(dancerName, card.querySelector('img').src);
        });
    });
}

// ===== Video Modal (Placeholder) =====
function showVideoModal(dancerName, thumbnailSrc) {
    // Create modal element
    const modal = document.createElement('div');
    modal.className = 'video-modal';
    modal.innerHTML = `
        <div class="video-modal-backdrop"></div>
        <div class="video-modal-content">
            <button class="video-modal-close" aria-label="Close">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M18 6L6 18M6 6l12 12"/>
                </svg>
            </button>
            <div class="video-modal-player">
                <img src="${thumbnailSrc}" alt="${dancerName}">
                <div class="video-modal-play">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M8 5v14l11-7z"/>
                    </svg>
                </div>
            </div>
            <h3 class="video-modal-title">${dancerName}'s Story</h3>
            <p class="video-modal-subtitle">Video would play here in the full implementation</p>
        </div>
    `;

    // Add modal styles
    const style = document.createElement('style');
    style.textContent = `
        .video-modal {
            position: fixed;
            inset: 0;
            z-index: 1000;
            display: flex;
            align-items: center;
            justify-content: center;
            animation: modalFadeIn 0.3s ease;
        }

        @keyframes modalFadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }

        .video-modal-backdrop {
            position: absolute;
            inset: 0;
            background: rgba(0, 0, 0, 0.9);
            backdrop-filter: blur(10px);
        }

        .video-modal-content {
            position: relative;
            max-width: 800px;
            width: 90%;
            text-align: center;
            animation: modalSlideUp 0.3s ease;
        }

        @keyframes modalSlideUp {
            from { transform: translateY(20px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
        }

        .video-modal-close {
            position: absolute;
            top: -50px;
            right: 0;
            width: 40px;
            height: 40px;
            display: flex;
            align-items: center;
            justify-content: center;
            background: rgba(255, 255, 255, 0.1);
            border: none;
            border-radius: 50%;
            color: white;
            cursor: pointer;
            transition: background 0.2s;
        }

        .video-modal-close:hover {
            background: rgba(255, 255, 255, 0.2);
        }

        .video-modal-close svg {
            width: 20px;
            height: 20px;
        }

        .video-modal-player {
            position: relative;
            aspect-ratio: 16/9;
            background: #1a1a1a;
            border-radius: 16px;
            overflow: hidden;
            margin-bottom: 24px;
        }

        .video-modal-player img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            opacity: 0.7;
        }

        .video-modal-play {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 80px;
            height: 80px;
            background: #f7d949;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: transform 0.2s;
        }

        .video-modal-play:hover {
            transform: translate(-50%, -50%) scale(1.1);
        }

        .video-modal-play svg {
            width: 32px;
            height: 32px;
            margin-left: 4px;
            color: #0a0a0a;
        }

        .video-modal-title {
            font-size: 24px;
            margin-bottom: 8px;
        }

        .video-modal-subtitle {
            color: #666;
            font-size: 14px;
        }
    `;

    document.head.appendChild(style);
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';

    // Close modal handlers
    const closeModal = () => {
        modal.style.animation = 'modalFadeIn 0.2s ease reverse';
        setTimeout(() => {
            modal.remove();
            style.remove();
            document.body.style.overflow = '';
        }, 200);
    };

    modal.querySelector('.video-modal-backdrop').addEventListener('click', closeModal);
    modal.querySelector('.video-modal-close').addEventListener('click', closeModal);

    // Close on Escape key
    const handleEscape = (e) => {
        if (e.key === 'Escape') {
            closeModal();
            document.removeEventListener('keydown', handleEscape);
        }
    };
    document.addEventListener('keydown', handleEscape);
}

// ===== Scroll Animations =====
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe story cards
    document.querySelectorAll('.story-card').forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(card);
    });

    // Add animate-in styles
    const style = document.createElement('style');
    style.textContent = `
        .story-card.animate-in {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);
}

// ===== Search Functionality (Placeholder) =====
document.querySelector('.search-btn')?.addEventListener('click', () => {
    console.log('Search clicked - implement search modal');
    // You could implement a search modal here
});

// ===== Smooth scroll for anchor links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
