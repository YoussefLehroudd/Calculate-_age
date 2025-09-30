// ===================================
// Language Management
// ===================================
let currentLang = 'ar';

const translations = {
    ar: {
        direction: 'rtl',
        lang: 'ar'
    },
    en: {
        direction: 'ltr',
        lang: 'en'
    }
};

// Initialize language toggle
function initLanguageToggle() {
    const langToggle = document.getElementById('langToggle');
    const langText = document.getElementById('langText');
    const html = document.documentElement;

    langToggle.addEventListener('click', () => {
        currentLang = currentLang === 'ar' ? 'en' : 'ar';
        langText.textContent = currentLang === 'ar' ? 'EN' : 'AR';
        
        // Update HTML attributes
        html.setAttribute('lang', translations[currentLang].lang);
        html.setAttribute('dir', translations[currentLang].direction);
        
        // Update all translatable elements
        updateTranslations();
        
        // Add animation
        langToggle.style.transform = 'scale(0.9)';
        setTimeout(() => {
            langToggle.style.transform = 'scale(1)';
        }, 150);
    });
}

// Update all text based on current language
function updateTranslations() {
    const elements = document.querySelectorAll('[data-ar][data-en]');
    elements.forEach(element => {
        element.textContent = element.getAttribute(`data-${currentLang}`);
    });
}

// ===================================
// Age Calculator Logic
// ===================================
class AgeCalculator {
    constructor() {
        this.birthdate = null;
        this.today = new Date();
    }

    // Set maximum date to today
    setMaxDate() {
        const dateInput = document.getElementById('birthdate');
        const today = new Date();
        const maxDate = today.toISOString().split('T')[0];
        dateInput.setAttribute('max', maxDate);
    }

    // Calculate age with precise details
    calculateAge(birthDate) {
        const birth = new Date(birthDate);
        const today = new Date();

        // Validate date
        if (birth > today) {
            this.showError(currentLang === 'ar' ? 'التاريخ المدخل في المستقبل!' : 'Date is in the future!');
            return null;
        }

        if (birth.getFullYear() < 1900) {
            this.showError(currentLang === 'ar' ? 'الرجاء إدخال تاريخ صحيح!' : 'Please enter a valid date!');
            return null;
        }

        // Calculate years
        let years = today.getFullYear() - birth.getFullYear();
        let months = today.getMonth() - birth.getMonth();
        let days = today.getDate() - birth.getDate();

        // Adjust for negative days
        if (days < 0) {
            months--;
            const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
            days += lastMonth.getDate();
        }

        // Adjust for negative months
        if (months < 0) {
            years--;
            months += 12;
        }

        // Calculate total days
        const totalDays = Math.floor((today - birth) / (1000 * 60 * 60 * 24));
        const totalHours = totalDays * 24;
        const totalMinutes = totalHours * 60;

        // Calculate next birthday
        const nextBirthday = new Date(today.getFullYear(), birth.getMonth(), birth.getDate());
        if (nextBirthday < today) {
            nextBirthday.setFullYear(today.getFullYear() + 1);
        }
        const daysToNextBirthday = Math.ceil((nextBirthday - today) / (1000 * 60 * 60 * 24));

        return {
            years,
            months,
            days,
            totalDays,
            totalHours,
            totalMinutes,
            daysToNextBirthday
        };
    }

    // Display results with animation
    displayResults(ageData) {
        const resultsSection = document.getElementById('results');
        
        // Show results section
        resultsSection.classList.remove('hidden');
        
        // Animate numbers counting up
        this.animateValue('years', 0, ageData.years, 800);
        this.animateValue('months', 0, ageData.months, 800);
        this.animateValue('days', 0, ageData.days, 800);
        
        // Update additional info
        document.getElementById('totalDays').textContent = this.formatNumber(ageData.totalDays);
        document.getElementById('totalHours').textContent = this.formatNumber(ageData.totalHours);
        document.getElementById('totalMinutes').textContent = this.formatNumber(ageData.totalMinutes);
        
        // Update next birthday
        const nextBirthdayText = currentLang === 'ar' 
            ? `${ageData.daysToNextBirthday} يوم`
            : `${ageData.daysToNextBirthday} days`;
        document.getElementById('nextBirthday').textContent = nextBirthdayText;
        
        // Scroll to results smoothly
        setTimeout(() => {
            resultsSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 100);
        
        // Add celebration effect
        this.celebrationEffect();
    }

    // Animate number counting
    animateValue(id, start, end, duration) {
        const element = document.getElementById(id);
        const range = end - start;
        const increment = range / (duration / 16);
        let current = start;
        
        const timer = setInterval(() => {
            current += increment;
            if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
                current = end;
                clearInterval(timer);
            }
            element.textContent = Math.floor(current);
        }, 16);
    }

    // Format large numbers with commas
    formatNumber(num) {
        return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    }

    // Show error message
    showError(message) {
        const existingError = document.querySelector('.error-message');
        if (existingError) {
            existingError.remove();
        }

        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.style.cssText = `
            background: linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%);
            color: white;
            padding: 15px 20px;
            border-radius: 12px;
            margin-top: 15px;
            text-align: center;
            font-weight: 600;
            animation: shake 0.5s ease-in-out;
            box-shadow: 0 4px 16px rgba(255, 107, 107, 0.3);
        `;
        errorDiv.textContent = message;

        const inputSection = document.querySelector('.input-section');
        inputSection.appendChild(errorDiv);

        // Add shake animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes shake {
                0%, 100% { transform: translateX(0); }
                25% { transform: translateX(-10px); }
                75% { transform: translateX(10px); }
            }
        `;
        document.head.appendChild(style);

        setTimeout(() => {
            errorDiv.style.animation = 'fadeOut 0.5s ease-out';
            setTimeout(() => errorDiv.remove(), 500);
        }, 3000);
    }

    // Celebration effect with confetti-like animation
    celebrationEffect() {
        const colors = ['#667eea', '#764ba2', '#f093fb', '#f5576c', '#43e97b'];
        const celebrationIcon = document.querySelector('.celebration-icon');
        
        // Pulse animation for celebration icon
        celebrationIcon.style.animation = 'none';
        setTimeout(() => {
            celebrationIcon.style.animation = 'rotate 2s linear infinite';
        }, 10);

        // Create floating particles
        for (let i = 0; i < 20; i++) {
            setTimeout(() => {
                this.createParticle(colors[Math.floor(Math.random() * colors.length)]);
            }, i * 50);
        }
    }

    // Create animated particle
    createParticle(color) {
        const particle = document.createElement('div');
        const size = Math.random() * 10 + 5;
        const startX = Math.random() * window.innerWidth;
        const endX = startX + (Math.random() - 0.5) * 200;
        const duration = Math.random() * 2 + 1;

        particle.style.cssText = `
            position: fixed;
            width: ${size}px;
            height: ${size}px;
            background: ${color};
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            left: ${startX}px;
            top: -20px;
            opacity: 1;
            animation: fall ${duration}s ease-in forwards;
        `;

        document.body.appendChild(particle);

        // Add fall animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes fall {
                to {
                    transform: translateY(${window.innerHeight + 50}px) translateX(${endX - startX}px) rotate(360deg);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);

        setTimeout(() => particle.remove(), duration * 1000);
    }

    // Initialize calculator
    init() {
        this.setMaxDate();
        
        const calculateBtn = document.getElementById('calculateBtn');
        const birthdateInput = document.getElementById('birthdate');

        // Calculate on button click
        calculateBtn.addEventListener('click', () => {
            const birthDate = birthdateInput.value;
            
            if (!birthDate) {
                this.showError(currentLang === 'ar' ? 'الرجاء إدخال تاريخ الميلاد!' : 'Please enter your birth date!');
                birthdateInput.focus();
                return;
            }

            const ageData = this.calculateAge(birthDate);
            if (ageData) {
                this.displayResults(ageData);
                
                // Add button animation
                calculateBtn.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    calculateBtn.style.transform = 'scale(1)';
                }, 150);
            }
        });

        // Calculate on Enter key
        birthdateInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                calculateBtn.click();
            }
        });

        // Hide results when input changes
        birthdateInput.addEventListener('change', () => {
            const resultsSection = document.getElementById('results');
            if (!resultsSection.classList.contains('hidden')) {
                resultsSection.style.animation = 'fadeOut 0.3s ease-out';
                setTimeout(() => {
                    resultsSection.classList.add('hidden');
                    resultsSection.style.animation = '';
                }, 300);
            }
        });
    }
}

// ===================================
// Performance Optimization
// ===================================

// Lazy load animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe feature cards
document.addEventListener('DOMContentLoaded', () => {
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
});

// ===================================
// Initialize Application
// ===================================
document.addEventListener('DOMContentLoaded', () => {
    // Initialize language toggle
    initLanguageToggle();
    
    // Initialize age calculator
    const calculator = new AgeCalculator();
    calculator.init();
    
    // Add loading animation complete
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
    
    // Service Worker registration for PWA (optional)
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('/sw.js').catch(() => {
                // Service worker registration failed, but app still works
            });
        });
    }
});

// ===================================
// Additional Features
// ===================================

// Add ripple effect to buttons
document.addEventListener('DOMContentLoaded', () => {
    const buttons = document.querySelectorAll('button');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.5);
                left: ${x}px;
                top: ${y}px;
                pointer-events: none;
                animation: ripple 0.6s ease-out;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });
    
    // Add ripple animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(2);
                opacity: 0;
            }
        }
        @keyframes fadeOut {
            to {
                opacity: 0;
                transform: translateY(-10px);
            }
        }
    `;
    document.head.appendChild(style);
});

// Prevent form submission on Enter (already handled in calculator)
document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('.calculator-card');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
        });
    }
});

// Add keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Alt + L to toggle language
    if (e.altKey && e.key === 'l') {
        e.preventDefault();
        document.getElementById('langToggle').click();
    }
    
    // Alt + C to focus on calculate button
    if (e.altKey && e.key === 'c') {
        e.preventDefault();
        document.getElementById('calculateBtn').focus();
    }
});

// Console message for developers
console.log('%c🎂 Age Calculator', 'font-size: 20px; font-weight: bold; color: #667eea;');
console.log('%cBuilt with ❤️ for accurate age calculations', 'font-size: 12px; color: #764ba2;');
console.log('%cKeyboard Shortcuts:', 'font-size: 14px; font-weight: bold; color: #667eea; margin-top: 10px;');
console.log('%c  Alt + L: Toggle Language', 'font-size: 12px; color: #4a5568;');
console.log('%c  Alt + C: Focus Calculate Button', 'font-size: 12px; color: #4a5568;');
console.log('%c  Enter: Calculate Age', 'font-size: 12px; color: #4a5568;');
