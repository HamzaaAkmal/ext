// Enhanced Islamic-Themed Content and Emojis
// World's First Professional Islamic Anti-Lust System Extension

class IslamicUIEnhancer {
    constructor() {
        this.islamicEmojis = {
            protection: ['🛡️', '🔒', '⚔️', '🏰'],
            spiritual: ['🕌', '☪️', '📿', '🤲', '✨'],
            success: ['🌟', '👑', '💎', '🏆', '⭐'],
            growth: ['🌱', '🌿', '🌳', '🦋', '🌸'],
            time: ['🕐', '⏰', '📅', '🌅', '🌙'],
            strength: ['💪', '⚡', '🔥', '💯', '🎯'],
            peace: ['☮️', '🕊️', '🌈', '💚', '🤍'],
            wisdom: ['📖', '📚', '🧠', '💡', '🔍']
        };
        
        this.islamicQuotes = {
            en: [
                "And whoever relies upon Allah - then He is sufficient for him. Indeed, Allah will accomplish His purpose.",
                "And it is He who created the heavens and earth in truth. And the day He says, 'Be,' and it is, His word is the truth.",
                "So remember Me; I will remember you. And be grateful to Me and do not deny Me.",
                "And whoever fears Allah - He will make for him a way out.",
                "Indeed, with hardship comes ease.",
                "And Allah is the best of protectors, and He is the most merciful of the merciful."
            ],
            ar: [
                "وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ ۚ إِنَّ اللَّهَ بَالِغُ أَمْرِهِ",
                "فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ",
                "وَمَن يَتَّقِ اللَّهَ يَجْعَل لَّهُ مَخْرَجًا",
                "فَإِنَّ مَعَ الْعُسْرِ يُسْرًا",
                "وَاللَّهُ خَيْرٌ حَافِظًا ۖ وَهُوَ أَرْحَمُ الرَّاحِمِينَ"
            ],
            ur: [
                "اور جو اللہ پر بھروسہ کرے تو وہ اس کے لیے کافی ہے۔ بیشک اللہ اپنا کام پورا کرنے والا ہے۔",
                "پس تم مجھے یاد کرو میں تمہیں یاد کروں گا اور میرا شکر کرو اور ناشکری نہ کرو۔",
                "اور جو اللہ سے ڈرے گا اللہ اس کے لیے نکلنے کا راستہ بنا دے گا۔",
                "پس بیشک مشکل کے ساتھ آسانی ہے۔",
                "اور اللہ بہترین محافظ ہے اور وہ سب رحم کرنے والوں سے زیادہ رحم کرنے والا ہے۔"
            ]
        };
        
        this.challengeMotivations = {
            en: [
                "Stay strong, believer! Every moment of resistance is a victory! 💪",
                "Your spiritual journey is beautiful. Keep protecting your soul! ✨",
                "Allah sees your efforts. Keep striving for purity! 🌟",
                "You're building character with every good choice! 🏗️",
                "Remember: This life is a test, and you're passing! 📝",
                "Your future self will thank you for today's discipline! 🙏"
            ],
            ar: [
                "ابق قوياً أيها المؤمن! كل لحظة مقاومة هي انتصار! 💪",
                "رحلتك الروحية جميلة. استمر في حماية روحك! ✨",
                "الله يرى جهودك. استمر في السعي للطهارة! 🌟",
                "أنت تبني الشخصية مع كل خيار جيد! 🏗️",
                "تذكر: هذه الحياة اختبار، وأنت تنجح! 📝",
                "ذاتك المستقبلية ستشكرك على انضباط اليوم! 🙏"
            ],
            ur: [
                "مضبوط رہو، مومن! مزاحمت کا ہر لمحہ فتح ہے! 💪",
                "آپ کا روحانی سفر خوبصورت ہے۔ اپنی روح کی حفاظت کرتے رہیں! ✨",
                "اللہ آپ کی کوششیں دیکھ رہا ہے۔ پاکیزگی کے لیے کوشش کرتے رہیں! 🌟",
                "آپ ہر اچھے انتخاب کے ساتھ کردار بنا رہے ہیں! 🏗️",
                "یاد رکھیں: یہ زندگی ایک امتحان ہے، اور آپ کامیاب ہو رہے ہیں! 📝",
                "آپ کا مستقبل کا نفس آج کے نظم و ضبط کے لیے شکریہ ادا کرے گا! 🙏"
            ]
        };
        
        this.init();
    }
    
    init() {
        this.enhanceTabIcons();
        this.addIslamicPatterns();
        this.enhanceMotivationalMessages();
        this.addDynamicEmojis();
        this.setupIslamicAnimations();
    }
    
    enhanceTabIcons() {
        const tabIcons = {
            'dashboardTabBtn': '🏠',
            'prayerTabBtn': '🕌',
            'challengesTabBtn': '🎯',
            'settingsTabBtn': '⚙️',
            'statusTabBtn': '📊',
            'analyticsTabBtn': '📈',
            'reportIssueTabBtn': '🐛',
            'supportTabBtn': '❤️',
            'aboutTabBtn': 'ℹ️'
        };
        
        Object.entries(tabIcons).forEach(([id, emoji]) => {
            const element = document.getElementById(id);
            if (element && !element.textContent.includes(emoji)) {
                element.textContent = `${emoji} ${element.textContent}`;
            }
        });
    }
    
    addIslamicPatterns() {
        // Add Islamic geometric patterns to background
        const body = document.body;
        if (!body.classList.contains('islamic-pattern-bg')) {
            body.classList.add('islamic-pattern-bg');
        }
        
        // Add subtle Islamic patterns to cards
        const modules = document.querySelectorAll('.popup-module');
        modules.forEach(module => {
            if (!module.querySelector('.islamic-decoration')) {
                const decoration = document.createElement('div');
                decoration.className = 'islamic-decoration';
                decoration.style.cssText = `
                    position: absolute;
                    top: 10px;
                    right: 10px;
                    opacity: 0.1;
                    font-size: 1.5em;
                    pointer-events: none;
                `;
                decoration.textContent = this.getRandomEmoji('spiritual');
                module.style.position = 'relative';
                module.appendChild(decoration);
            }
        });
    }
    
    enhanceMotivationalMessages() {
        const reminderElement = document.getElementById('hadith-dua-popup-content');
        if (reminderElement) {
            const currentLang = this.getCurrentLanguage();
            const quotes = this.islamicQuotes[currentLang] || this.islamicQuotes.en;
            const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
            
            reminderElement.innerHTML = `
                <div class="islamic-quote">
                    <div class="quote-icon">${this.getRandomEmoji('spiritual')}</div>
                    <p class="quote-text">${randomQuote}</p>
                    <div class="quote-decoration">✨</div>
                </div>
            `;
        }
    }
    
    addDynamicEmojis() {
        // Add dynamic emojis to various elements
        const elementsToEnhance = [
            { id: 'protectionStatusTitle', emoji: '🛡️' },
            { id: 'progressTitle', emoji: '📊' },
            { id: 'prayerTimesTitle', emoji: '🕌' },
            { id: 'challengesTitle', emoji: '🎯' },
            { id: 'generalSettingsTitle', emoji: '⚙️' },
            { id: 'serviceStatusTitle', emoji: '📡' },
            { id: 'supportTitle', emoji: '❤️' },
            { id: 'aboutTitle', emoji: 'ℹ️' }
        ];
        
        elementsToEnhance.forEach(({ id, emoji }) => {
            const element = document.getElementById(id);
            if (element && !element.textContent.includes(emoji)) {
                element.innerHTML = `<span class="islamic-emoji">${emoji}</span>${element.textContent}`;
            }
        });
    }
    
    setupIslamicAnimations() {
        // Add gentle animations to Islamic elements
        const style = document.createElement('style');
        style.textContent = `
            .islamic-quote {
                text-align: center;
                padding: 20px;
                background: linear-gradient(135deg, rgba(0, 188, 212, 0.1) 0%, rgba(156, 39, 176, 0.1) 100%);
                border-radius: 12px;
                border: 1px solid rgba(0, 188, 212, 0.2);
                position: relative;
                overflow: hidden;
            }
            
            .islamic-quote::before {
                content: '';
                position: absolute;
                top: 0;
                left: -100%;
                width: 100%;
                height: 100%;
                background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent);
                animation: quoteShimmer 4s ease-in-out infinite;
            }
            
            @keyframes quoteShimmer {
                0% { left: -100%; }
                100% { left: 100%; }
            }
            
            .quote-icon {
                font-size: 2em;
                margin-bottom: 10px;
                animation: gentleFloat 3s ease-in-out infinite;
            }
            
            @keyframes gentleFloat {
                0%, 100% { transform: translateY(0); }
                50% { transform: translateY(-5px); }
            }
            
            .quote-text {
                font-style: italic;
                font-size: 1.1em;
                line-height: 1.6;
                color: var(--text);
                margin: 15px 0;
                font-weight: 500;
            }
            
            .quote-decoration {
                font-size: 1.5em;
                opacity: 0.7;
                animation: sparkle 2s ease-in-out infinite;
            }
            
            @keyframes sparkle {
                0%, 100% { opacity: 0.7; transform: scale(1); }
                50% { opacity: 1; transform: scale(1.2); }
            }
            
            .islamic-decoration {
                animation: decorationPulse 4s ease-in-out infinite;
            }
            
            @keyframes decorationPulse {
                0%, 100% { opacity: 0.1; transform: scale(1); }
                50% { opacity: 0.3; transform: scale(1.1); }
            }
        `;
        document.head.appendChild(style);
    }
    
    getRandomEmoji(category) {
        const emojis = this.islamicEmojis[category] || this.islamicEmojis.spiritual;
        return emojis[Math.floor(Math.random() * emojis.length)];
    }
    
    getCurrentLanguage() {
        const languageSelect = document.getElementById('languageSelect');
        return languageSelect ? languageSelect.value : 'en';
    }
    
    showMotivationalMessage(type = 'success') {
        const currentLang = this.getCurrentLanguage();
        const messages = this.challengeMotivations[currentLang] || this.challengeMotivations.en;
        const randomMessage = messages[Math.floor(Math.random() * messages.length)];
        
        // Create motivational notification
        const notification = document.createElement('div');
        notification.className = 'motivational-notification';
        notification.innerHTML = `
            <div class="motivation-content">
                <div class="motivation-icon">${this.getRandomEmoji('success')}</div>
                <div class="motivation-text">${randomMessage}</div>
            </div>
        `;
        
        // Add styles for motivational notification
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(135deg, #4CAF50 0%, #45a049 100%);
            color: white;
            padding: 15px 20px;
            border-radius: 12px;
            box-shadow: 0 8px 25px rgba(76, 175, 80, 0.3);
            z-index: 10000;
            max-width: 300px;
            animation: motivationSlideIn 0.5s ease-out;
        `;
        
        document.body.appendChild(notification);
        
        // Auto remove after 4 seconds
        setTimeout(() => {
            notification.style.animation = 'motivationSlideOut 0.5s ease-in';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 500);
        }, 4000);
        
        // Add animation styles if not already added
        if (!document.getElementById('motivation-styles')) {
            const style = document.createElement('style');
            style.id = 'motivation-styles';
            style.textContent = `
                @keyframes motivationSlideIn {
                    from { transform: translateX(100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
                
                @keyframes motivationSlideOut {
                    from { transform: translateX(0); opacity: 1; }
                    to { transform: translateX(100%); opacity: 0; }
                }
                
                .motivation-content {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                }
                
                .motivation-icon {
                    font-size: 1.5em;
                    animation: motivationBounce 1s ease-in-out infinite;
                }
                
                @keyframes motivationBounce {
                    0%, 100% { transform: scale(1); }
                    50% { transform: scale(1.1); }
                }
                
                .motivation-text {
                    font-weight: 500;
                    line-height: 1.4;
                }
            `;
            document.head.appendChild(style);
        }
    }
    
    enhanceStreakDisplay() {
        const streakElement = document.getElementById('streakCountPopup');
        if (streakElement) {
            const streakValue = parseInt(streakElement.textContent) || 0;
            
            // Add special effects for milestone streaks
            if (streakValue > 0) {
                streakElement.style.position = 'relative';
                
                if (streakValue >= 30) {
                    streakElement.style.background = 'linear-gradient(45deg, #FFD700, #FFA500)';
                    streakElement.style.webkitBackgroundClip = 'text';
                    streakElement.style.webkitTextFillColor = 'transparent';
                } else if (streakValue >= 7) {
                    streakElement.style.background = 'linear-gradient(45deg, #4CAF50, #45a049)';
                    streakElement.style.webkitBackgroundClip = 'text';
                    streakElement.style.webkitTextFillColor = 'transparent';
                }
                
                // Add celebration effect for milestones
                if ([3, 7, 15, 30, 60].includes(streakValue)) {
                    this.createCelebrationEffect(streakElement);
                }
            }
        }
    }
    
    createCelebrationEffect(element) {
        // Create celebration particles
        for (let i = 0; i < 10; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: absolute;
                width: 6px;
                height: 6px;
                background: ${['#FFD700', '#4CAF50', '#00BCD4', '#9C27B0'][Math.floor(Math.random() * 4)]};
                border-radius: 50%;
                pointer-events: none;
                z-index: 1000;
                animation: celebrationParticle 2s ease-out forwards;
            `;
            
            const rect = element.getBoundingClientRect();
            particle.style.left = (rect.left + rect.width / 2) + 'px';
            particle.style.top = (rect.top + rect.height / 2) + 'px';
            
            document.body.appendChild(particle);
            
            // Random animation direction
            const angle = (Math.PI * 2 * i) / 10;
            const distance = 50 + Math.random() * 50;
            particle.style.setProperty('--end-x', Math.cos(angle) * distance + 'px');
            particle.style.setProperty('--end-y', Math.sin(angle) * distance + 'px');
            
            setTimeout(() => {
                if (particle.parentNode) {
                    particle.parentNode.removeChild(particle);
                }
            }, 2000);
        }
        
        // Add celebration animation styles
        if (!document.getElementById('celebration-styles')) {
            const style = document.createElement('style');
            style.id = 'celebration-styles';
            style.textContent = `
                @keyframes celebrationParticle {
                    0% {
                        transform: translate(0, 0) scale(1);
                        opacity: 1;
                    }
                    100% {
                        transform: translate(var(--end-x), var(--end-y)) scale(0);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }
    
    updateLanguage(language) {
        this.enhanceMotivationalMessages();
        this.enhanceTabIcons();
    }
    
    // Method to trigger motivational message on challenge completion
    onChallengeComplete() {
        this.showMotivationalMessage('success');
        this.enhanceStreakDisplay();
    }
    
    // Method to enhance badge display with Islamic themes
    enhanceBadgeDisplay() {
        const badges = document.querySelectorAll('.badge-item');
        badges.forEach(badge => {
            if (badge.classList.contains('earned')) {
                // Add special glow effect to earned badges
                badge.style.boxShadow = '0 0 20px rgba(0, 188, 212, 0.4)';
                
                // Add Islamic decoration
                if (!badge.querySelector('.badge-islamic-decoration')) {
                    const decoration = document.createElement('div');
                    decoration.className = 'badge-islamic-decoration';
                    decoration.style.cssText = `
                        position: absolute;
                        top: -5px;
                        right: -5px;
                        font-size: 1.2em;
                        animation: badgeGlow 2s ease-in-out infinite;
                    `;
                    decoration.textContent = '✨';
                    badge.style.position = 'relative';
                    badge.appendChild(decoration);
                }
            }
        });
        
        // Add badge glow animation
        if (!document.getElementById('badge-glow-styles')) {
            const style = document.createElement('style');
            style.id = 'badge-glow-styles';
            style.textContent = `
                @keyframes badgeGlow {
                    0%, 100% { opacity: 0.7; transform: scale(1); }
                    50% { opacity: 1; transform: scale(1.2); }
                }
            `;
            document.head.appendChild(style);
        }
    }
}

// Initialize Islamic UI Enhancer
let islamicUIEnhancer;

document.addEventListener('DOMContentLoaded', () => {
    islamicUIEnhancer = new IslamicUIEnhancer();
});

// Export for global use
if (typeof window !== 'undefined') {
    window.IslamicUIEnhancer = IslamicUIEnhancer;
    window.getIslamicUIEnhancer = () => islamicUIEnhancer;
}

