class PresentationApp {
    constructor() {
        this.currentSlide = 1;
        this.totalSlides = 20;
        this.isTimerRunning = false;
        this.startTime = null;
        this.elapsedTime = 0;
        this.timerInterval = null;
        this.revealIndex = 0;

        // Speaker notes for each slide
        this.speakerNotes = {
            1: "Welcome to Module 6 on Ethical Decisions in Software Development. Today we'll explore the critical balance between quality and speed in software development.",
            2: "We'll cover four main areas today: the relationship between ethics and quality, different development approaches, safety and risk management, and industry standards and best practices.",
            3: "In today's interconnected world, a small team of developers can create software that impacts millions of users. This gives us tremendous power but also great responsibility.",
            4: "Software quality isn't just about working code - it encompasses usability, performance, meeting requirements, and most importantly, safety and reliability.",
            5: "Quality becomes absolutely critical in systems where failure can have catastrophic consequences. These systems require the highest standards of development and testing.",
            6: "Even the best software contains defects. The question is: how many defects are acceptable, and what's the cost of poor quality?",
            7: "This is the central challenge every development team faces: investing in quality takes time, but rushing to market can have severe consequences.",
            8: "Market pressures create real tension between doing things right and doing things fast. How do we navigate this challenge ethically?",
            9: "Different methodologies approach this challenge differently. Waterfall emphasizes upfront planning, while Agile embraces iterative improvement.",
            10: "The Agile Manifesto prioritizes people and working software over processes and documentation. But how do we maintain quality with this approach?",
            11: "Testing strategies help us find defects early. Each approach has its place in a comprehensive quality strategy.",
            12: "The economics of quality are stark: fixing defects early is dramatically cheaper than fixing them after release.",
            13: "CMMI provides a framework for organizational maturity. Higher maturity levels correlate with better quality and lower costs.",
            14: "The reality is sobering: most organizations struggle to achieve high maturity. What does this mean for software quality?",
            15: "When software controls life-critical systems, the stakes change completely. Failure isn't just inconvenient - it can be deadly.",
            16: "Real-world examples show the massive costs of software failures in safety-critical systems. These aren't hypothetical risks.",
            17: "Risk management provides tools for quantifying and managing software risks. Understanding these formulas helps make better decisions.",
            18: "We have four main strategies for dealing with risk. The choice depends on the specific context and consequences.",
            19: "Industry standards like ISO 9001 and methods like FMEA provide frameworks for systematic quality management.",
            20: "As software developers, we have an ethical responsibility to prioritize quality and safety. The decisions we make can literally save or cost lives."
        };

        this.initializeElements();
        this.initializeSlides();
        this.attachEventListeners();
        this.updateSlideCounter();
        this.updateProgressBar();
        this.updateSpeakerNotes();
        this.updateNavigationButtons();
    }

    initializeElements() {
        this.slidesContainer = document.getElementById('slidesContainer');
        this.slides = document.querySelectorAll('.slide');
        this.prevBtn = document.getElementById('prevBtn');
        this.nextBtn = document.getElementById('nextBtn');
        this.currentSlideSpan = document.getElementById('currentSlide');
        this.totalSlidesSpan = document.getElementById('totalSlides');
        this.progressFill = document.getElementById('progressFill');
        this.fullscreenBtn = document.getElementById('fullscreenBtn');
        this.notesBtn = document.getElementById('notesBtn');
        this.timerBtn = document.getElementById('timerBtn');
        this.timerDisplay = document.getElementById('timerDisplay');
        this.speakerNotesPanel = document.getElementById('speakerNotes');
        this.notesText = document.getElementById('notesText');
        this.pollingModal = document.getElementById('pollingModal');
        this.closePoll = document.getElementById('closePoll');

        // Set total slides
        this.totalSlidesSpan.textContent = this.totalSlides;
    }

    initializeSlides() {
        // Ensure only the first slide is active initially
        this.slides.forEach((slide, index) => {
            slide.classList.remove('active', 'prev');
            if (index === 0) {
                slide.classList.add('active');
            }
        });
        
        // Reset current slide to ensure consistency
        this.currentSlide = 1;
    }

    attachEventListeners() {
        // Navigation buttons
        this.prevBtn.addEventListener('click', () => this.previousSlide());
        this.nextBtn.addEventListener('click', () => this.nextSlide());

        // Control buttons
        this.fullscreenBtn.addEventListener('click', () => this.toggleFullscreen());
        this.notesBtn.addEventListener('click', () => this.toggleNotes());
        this.timerBtn.addEventListener('click', () => this.toggleTimer());

        // Keyboard navigation
        document.addEventListener('keydown', (e) => this.handleKeydown(e));

        // Modal controls
        this.closePoll.addEventListener('click', () => this.closePollingModal());
        document.addEventListener('click', (e) => {
            if (e.target === this.pollingModal) {
                this.closePollingModal();
            }
        });

        // Poll options
        document.querySelectorAll('.poll-option').forEach(option => {
            option.addEventListener('click', (e) => this.selectPollOption(e));
        });

        // Click to reveal functionality
        document.addEventListener('click', (e) => {
            if (e.target.closest('.slide') && !e.target.closest('.nav-controls') && !e.target.closest('.modal') && !e.target.closest('.speaker-notes')) {
                this.revealNextItem();
            }
        });
    }

    handleKeydown(e) {
        switch(e.key) {
            case 'ArrowLeft':
            case 'ArrowUp':
                e.preventDefault();
                this.previousSlide();
                break;
            case 'ArrowRight':
            case 'ArrowDown':
            case ' ': // Spacebar
                e.preventDefault();
                this.nextSlide();
                break;
            case 'Home':
                e.preventDefault();
                this.goToSlide(1);
                break;
            case 'End':
                e.preventDefault();
                this.goToSlide(this.totalSlides);
                break;
            case 'f':
            case 'F11':
                e.preventDefault();
                this.toggleFullscreen();
                break;
            case 'n':
                e.preventDefault();
                this.toggleNotes();
                break;
            case 't':
                e.preventDefault();
                this.toggleTimer();
                break;
            case 'p':
                if (this.currentSlide === 13) { // CMMI slide
                    e.preventDefault();
                    this.showPollingModal();
                }
                break;
            case 'Escape':
                this.closePollingModal();
                break;
        }
    }

    nextSlide() {
        if (this.currentSlide < this.totalSlides) {
            this.goToSlide(this.currentSlide + 1);
        }
    }

    previousSlide() {
        if (this.currentSlide > 1) {
            this.goToSlide(this.currentSlide - 1);
        }
    }

    goToSlide(slideNumber) {
        if (slideNumber < 1 || slideNumber > this.totalSlides) return;

        // Remove active class from current slide
        this.slides[this.currentSlide - 1].classList.remove('active');
        this.slides[this.currentSlide - 1].classList.add('prev');

        // Add active class to new slide
        this.currentSlide = slideNumber;
        this.slides[this.currentSlide - 1].classList.remove('prev');
        this.slides[this.currentSlide - 1].classList.add('active');

        // Reset reveal index for new slide
        this.revealIndex = 0;
        this.resetSlideReveals();

        // Update UI elements
        this.updateSlideCounter();
        this.updateProgressBar();
        this.updateSpeakerNotes();
        this.updateNavigationButtons();

        // Show polling for specific slides
        if (this.currentSlide === 13) {
            setTimeout(() => {
                this.showPollingModal();
            }, 1000);
        }
    }

    updateSlideCounter() {
        this.currentSlideSpan.textContent = this.currentSlide;
    }

    updateProgressBar() {
        const progress = (this.currentSlide / this.totalSlides) * 100;
        this.progressFill.style.width = `${progress}%`;
    }

    updateNavigationButtons() {
        this.prevBtn.disabled = this.currentSlide === 1;
        this.nextBtn.disabled = this.currentSlide === this.totalSlides;
    }

    updateSpeakerNotes() {
        const notes = this.speakerNotes[this.currentSlide] || "No notes available for this slide.";
        this.notesText.textContent = notes;
    }

    revealNextItem() {
        const currentSlideElement = this.slides[this.currentSlide - 1];
        const revealItems = currentSlideElement.querySelectorAll('[data-reveal]');
        
        if (this.revealIndex < revealItems.length) {
            const item = revealItems[this.revealIndex];
            item.classList.add('revealed');
            this.revealIndex++;
            
            // Add a slight delay for animation
            setTimeout(() => {
                this.animateRevealedItem(item);
            }, 100);
        } else if (this.currentSlide < this.totalSlides) {
            // All items revealed, go to next slide
            this.nextSlide();
        }
    }

    animateRevealedItem(item) {
        // Add specific animations based on slide content
        const slideNumber = this.currentSlide;
        
        // Special animations for specific slides
        switch(slideNumber) {
            case 6: // Defect stats
                if (item.classList.contains('shocking')) {
                    item.style.transform = 'scale(1.05)';
                    setTimeout(() => {
                        item.style.transform = 'scale(1)';
                    }, 200);
                }
                break;
            case 12: // Cost impact
                if (item.querySelector('.big-number')) {
                    item.style.transform = 'scale(1.1)';
                    setTimeout(() => {
                        item.style.transform = 'scale(1)';
                    }, 300);
                }
                break;
        }
    }

    resetSlideReveals() {
        const currentSlideElement = this.slides[this.currentSlide - 1];
        const revealItems = currentSlideElement.querySelectorAll('[data-reveal]');
        
        revealItems.forEach(item => {
            item.classList.remove('revealed');
        });
    }

    toggleFullscreen() {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().catch(err => {
                console.log('Error attempting to enable fullscreen:', err);
            });
            this.fullscreenBtn.textContent = '⛶';
        } else {
            document.exitFullscreen().catch(err => {
                console.log('Error attempting to exit fullscreen:', err);
            });
            this.fullscreenBtn.textContent = '⛶';
        }
    }

    toggleNotes() {
        this.speakerNotesPanel.classList.toggle('hidden');
        this.notesBtn.style.backgroundColor = this.speakerNotesPanel.classList.contains('hidden') 
            ? 'var(--color-secondary)' 
            : 'var(--color-primary)';
        this.notesBtn.style.color = this.speakerNotesPanel.classList.contains('hidden') 
            ? 'var(--color-text)' 
            : 'var(--color-btn-primary-text)';
    }

    toggleTimer() {
        if (this.isTimerRunning) {
            this.stopTimer();
        } else {
            this.startTimer();
        }
    }

    startTimer() {
        this.isTimerRunning = true;
        this.startTime = Date.now() - this.elapsedTime;
        this.timerDisplay.classList.remove('hidden');
        
        this.timerInterval = setInterval(() => {
            this.elapsedTime = Date.now() - this.startTime;
            this.updateTimerDisplay();
        }, 1000);

        this.timerBtn.style.backgroundColor = 'var(--color-primary)';
        this.timerBtn.style.color = 'var(--color-btn-primary-text)';
    }

    stopTimer() {
        this.isTimerRunning = false;
        clearInterval(this.timerInterval);
        
        this.timerBtn.style.backgroundColor = 'var(--color-secondary)';
        this.timerBtn.style.color = 'var(--color-text)';
    }

    updateTimerDisplay() {
        const minutes = Math.floor(this.elapsedTime / 60000);
        const seconds = Math.floor((this.elapsedTime % 60000) / 1000);
        
        this.timerDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }

    showPollingModal() {
        this.pollingModal.classList.remove('hidden');
        this.pollingModal.classList.add('active');
        
        // Reset poll selections
        document.querySelectorAll('.poll-option').forEach(option => {
            option.classList.remove('selected');
        });
    }

    closePollingModal() {
        this.pollingModal.classList.remove('active');
        this.pollingModal.classList.add('hidden');
    }

    selectPollOption(e) {
        // Remove previous selections
        document.querySelectorAll('.poll-option').forEach(option => {
            option.classList.remove('selected');
        });
        
        // Select current option
        e.target.classList.add('selected');
        
        // Auto-close after 2 seconds
        setTimeout(() => {
            this.closePollingModal();
        }, 2000);
        
        // You could send this data to a server for real polling
        const selectedOption = e.target.dataset.option;
        console.log('Poll response:', selectedOption);
    }

    // Auto-advance functionality (optional)
    startAutoAdvance(intervalMs = 30000) {
        this.autoAdvanceInterval = setInterval(() => {
            if (this.currentSlide < this.totalSlides) {
                this.nextSlide();
            } else {
                this.stopAutoAdvance();
            }
        }, intervalMs);
    }

    stopAutoAdvance() {
        if (this.autoAdvanceInterval) {
            clearInterval(this.autoAdvanceInterval);
            this.autoAdvanceInterval = null;
        }
    }

    // Slide transitions with custom effects
    addSlideTransition(fromSlide, toSlide) {
        const from = this.slides[fromSlide - 1];
        const to = this.slides[toSlide - 1];
        
        // Add specific transition effects based on content
        if (toSlide === 3) { // Power of Code slide
            to.style.animation = 'slideInWithBounce 0.6s ease-out';
        } else if (toSlide === 15) { // Safety critical slide
            to.style.animation = 'slideInWithWarning 0.8s ease-out';
        }
        
        // Clear animation after completion
        setTimeout(() => {
            to.style.animation = '';
        }, 1000);
    }

    // Accessibility improvements
    announceSlideChange() {
        const slideTitle = this.slides[this.currentSlide - 1].querySelector('h1')?.textContent || `Slide ${this.currentSlide}`;
        
        // Create or update screen reader announcement
        let announcement = document.getElementById('slide-announcement');
        if (!announcement) {
            announcement = document.createElement('div');
            announcement.id = 'slide-announcement';
            announcement.setAttribute('aria-live', 'polite');
            announcement.className = 'sr-only';
            document.body.appendChild(announcement);
        }
        
        announcement.textContent = `${slideTitle}, slide ${this.currentSlide} of ${this.totalSlides}`;
    }

    // Initialize slide-specific interactions
    initializeSlideInteractions() {
        // Add hover effects for interactive elements
        document.querySelectorAll('.quality-item, .system-item, .case-study').forEach(item => {
            item.addEventListener('mouseenter', () => {
                item.style.transform = 'translateY(-5px)';
            });
            
            item.addEventListener('mouseleave', () => {
                item.style.transform = 'translateY(0)';
            });
        });

        // Add click handlers for specific interactive elements
        document.querySelectorAll('.stat-item').forEach(item => {
            item.addEventListener('click', () => {
                item.style.animation = 'pulse 0.3s ease-in-out';
                setTimeout(() => {
                    item.style.animation = '';
                }, 300);
            });
        });
    }
}

// Custom CSS animations for enhanced effects
const customStyles = `
@keyframes slideInWithBounce {
    0% {
        opacity: 0;
        transform: translateX(100px) scale(0.9);
    }
    60% {
        opacity: 1;
        transform: translateX(-10px) scale(1.05);
    }
    100% {
        opacity: 1;
        transform: translateX(0) scale(1);
    }
}

@keyframes slideInWithWarning {
    0% {
        opacity: 0;
        transform: translateY(50px);
        filter: hue-rotate(0deg);
    }
    50% {
        opacity: 0.8;
        transform: translateY(-10px);
        filter: hue-rotate(15deg);
    }
    100% {
        opacity: 1;
        transform: translateY(0);
        filter: hue-rotate(0deg);
    }
}

@keyframes pulse {
    0% { transform: scale(1); }
    50% { transform: scale(1.05); }
    100% { transform: scale(1); }
}

.slide-announcement {
    position: absolute;
    left: -10000px;
    width: 1px;
    height: 1px;
    overflow: hidden;
}
`;

// Add custom styles to document
const styleSheet = document.createElement('style');
styleSheet.textContent = customStyles;
document.head.appendChild(styleSheet);

// Initialize the presentation when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const presentation = new PresentationApp();
    presentation.initializeSlideInteractions();
    
    // Optional: Start with a welcome message
    console.log('Presentation loaded. Use arrow keys or click to navigate.');
    console.log('Keyboard shortcuts: F - Fullscreen, N - Notes, T - Timer, P - Poll (on CMMI slide)');
    
    // Automatically reveal first item on load if present
    setTimeout(() => {
        presentation.revealNextItem();
    }, 500);
});

// Handle fullscreen changes
document.addEventListener('fullscreenchange', () => {
    const fullscreenBtn = document.getElementById('fullscreenBtn');
    if (document.fullscreenElement) {
        fullscreenBtn.textContent = '⛶';
        fullscreenBtn.title = 'Exit Fullscreen (F)';
    } else {
        fullscreenBtn.textContent = '⛶';
        fullscreenBtn.title = 'Enter Fullscreen (F)';
    }
});

// Prevent context menu on right click (professional presentation behavior)
document.addEventListener('contextmenu', (e) => {
    e.preventDefault();
});

// Handle window resize for responsive behavior
window.addEventListener('resize', () => {
    // Ensure proper scaling on window resize
    const slides = document.querySelectorAll('.slide');
    slides.forEach(slide => {
        slide.style.fontSize = window.innerWidth < 768 ? '14px' : '16px';
    });
});

// Export for potential external use
window.PresentationApp = PresentationApp;