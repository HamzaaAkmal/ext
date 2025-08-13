/**
 * Al-Hudud Safe Page JavaScript
 * Islamic content protection with spiritual guidance
 */

class AlHududSafePage {
    constructor() {
        this.stats = {
            todayBlocked: 0,
            streakDays: 0,
            totalProtected: 0
        };
        
        this.init();
    }

    init() {
        // Prevent back navigation
        this.preventBackNavigation();
        
        // Load and display statistics
        this.loadStatistics();
        
        // Setup event listeners
        this.setupEventListeners();
        
        // Initialize page elements
        this.initializeElements();
        
        // Add security measures
        this.addSecurityMeasures();
    }

    /**
     * Prevent users from going back to blocked content
     */
    preventBackNavigation() {
        // Push current state to prevent back button
        history.pushState(null, null, location.href);
        
        // Handle back button attempts
        window.addEventListener('popstate', (event) => {
            history.pushState(null, null, location.href);
            this.showBackBlockedMessage();
        });
        
        // Prevent back navigation with keyboard shortcuts
        document.addEventListener('keydown', (event) => {
            // Block Alt+Left Arrow (Back)
            if (event.altKey && event.key === 'ArrowLeft') {
                event.preventDefault();
                this.showBackBlockedMessage();
            }
            
            // Block Backspace (when not in input field)
            if (event.key === 'Backspace' && 
                !['INPUT', 'TEXTAREA'].includes(event.target.tagName)) {
                event.preventDefault();
                this.showBackBlockedMessage();
            }
        });
    }

    /**
     * Show message when user tries to go back
     */
    showBackBlockedMessage() {
        // Create temporary notification
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(135deg, #2d5a27 0%, #4a7c59 100%);
            color: white;
            padding: 16px 24px;
            border-radius: 12px;
            box-shadow: 0 8px 32px rgba(45, 90, 39, 0.3);
            z-index: 10000;
            font-family: 'Inter', sans-serif;
            font-size: 14px;
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 255, 255, 0.2);
            display: flex;
            align-items: center;
            gap: 8px;
            animation: slideInRight 0.3s ease-out;
        `;
        
        notification.innerHTML = `
            <span>🛡️</span>
            <span>Navigation blocked for your protection</span>
        `;
        
        // Add animation keyframes
        if (!document.getElementById('notification-styles')) {
            const style = document.createElement('style');
            style.id = 'notification-styles';
            style.textContent = `
                @keyframes slideInRight {
                    from { transform: translateX(100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
                @keyframes slideOutRight {
                    from { transform: translateX(0); opacity: 1; }
                    to { transform: translateX(100%); opacity: 0; }
                }
            `;
            document.head.appendChild(style);
        }
        
        document.body.appendChild(notification);
        
        // Remove notification after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease-out';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }

    /**
     * Load statistics from localStorage
     */
    loadStatistics() {
        try {
            const stored = localStorage.getItem('alHududStats');
            if (stored) {
                this.stats = { ...this.stats, ...JSON.parse(stored) };
            }
            
            // Increment today's blocked count
            this.stats.todayBlocked++;
            this.stats.totalProtected++;
            
            // Update streak (simplified logic)
            const lastDate = localStorage.getItem('alHududLastDate');
            const today = new Date().toDateString();
            
            if (lastDate !== today) {
                this.stats.streakDays++;
                localStorage.setItem('alHududLastDate', today);
            }
            
            // Save updated stats
            this.saveStatistics();
            this.updateStatsDisplay();
            
        } catch (error) {
            console.log('Statistics loading error:', error);
            this.updateStatsDisplay();
        }
    }

    /**
     * Save statistics to localStorage
     */
    saveStatistics() {
        try {
            localStorage.setItem('alHududStats', JSON.stringify(this.stats));
        } catch (error) {
            console.log('Statistics saving error:', error);
        }
    }

    /**
     * Update statistics display
     */
    updateStatsDisplay() {
        const elements = {
            todayBlocked: document.getElementById('todayBlocked'),
            streakDays: document.getElementById('streakDays'),
            totalProtected: document.getElementById('totalProtected')
        };

        Object.keys(elements).forEach(key => {
            if (elements[key]) {
                this.animateNumber(elements[key], this.stats[key]);
            }
        });
    }

    /**
     * Animate number counting
     */
    animateNumber(element, targetValue) {
        const startValue = 0;
        const duration = 1500;
        const startTime = performance.now();

        const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const currentValue = Math.round(startValue + (targetValue - startValue) * easeOut);
            
            element.textContent = currentValue;
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };

        requestAnimationFrame(animate);
    }

    /**
     * Setup event listeners
     */
    setupEventListeners() {
        const continueButton = document.getElementById('continueButton');
        
        if (continueButton) {
            continueButton.addEventListener('click', () => {
                this.handleContinue();
            });
        }

        // Handle visibility change (when user switches tabs)
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                console.log('Tab hidden - maintaining protection');
            }
        });

        // Handle beforeunload to save stats
        window.addEventListener('beforeunload', () => {
            this.saveStatistics();
        });
    }

    /**
     * Handle continue button click
     */
    handleContinue() {
        const button = document.getElementById('continueButton');
        
        // Disable button to prevent multiple clicks
        button.disabled = true;
        button.style.opacity = '0.7';
        button.innerHTML = `
            <span>🤲</span>
            <span>May Allah guide you...</span>
        `;

        // Add final du'a and force close tab
        this.showFinalDua(() => {
            // Try multiple methods to close the tab
            try {
                // Method 1: Using window.close()
                window.close();
                
                // Method 2: Using window.open('','_self').close()
                window.open('','_self').close();
                
                // Method 3: Replace content with blank page
                window.location.replace('about:blank');
                
                // Method 4: Force navigation away
                window.location.href = 'about:blank';
                
                // If none of the above worked, show manual close message
                setTimeout(() => {
                    alert('Please close this tab manually for your protection.');
                }, 1000);
                
            } catch (error) {
                console.log('Tab close error:', error);
                alert('Please close this tab manually for your protection.');
            }
        });
    }

    /**
     * Show final du'a before closing
     */
    showFinalDua(callback) {
        const overlay = document.createElement('div');
        overlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(45, 90, 39, 0.95);
            backdrop-filter: blur(10px);
            z-index: 10000;
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-family: 'Amiri', serif;
            text-align: center;
            animation: fadeIn 0.5s ease-out;
        `;

        overlay.innerHTML = `
            <div style="max-width: 500px; padding: 40px;">
                <div style="font-size: 3rem; margin-bottom: 20px;">🤲</div>
                <h2 style="font-size: 1.5rem; margin-bottom: 20px;">May Allah protect you and guide you always</h2>
                <p style="font-size: 1.2rem; margin-bottom: 30px;">
                    Remember to seek knowledge, stay away from harmful content, and always strive to please Allah.
                </p>
                <button id="closeButton" style="
                    padding: 12px 24px;
                    background: #4a7c59;
                    color: white;
                    border: none;
                    border-radius: 8px;
                    cursor: pointer;
                    font-size: 1rem;
                    transition: background 0.3s;
                ">Close Tab</button>
            </div>
        `;    
        document.body.appendChild(overlay);
        document.getElementById('closeButton').addEventListener('click', () => {
            document.body.removeChild(overlay);
            if (callback) callback();
        });
    }
    /**
     * Close the current tab
     */
    closeTab() {

        // Attempt to close the tab
        window.close();
        
        // Fallback for browsers that don't allow closing tabs
        if (!window.closed) {
            alert('Please close this tab manually.');
        }
    }
    /**
     * Initialize page elements
     */
    initializeElements() {
        const statsContainer = document.getElementById('statsContainer');
        if (statsContainer) {
            statsContainer.innerHTML = `
                <h3>Today's Blocked: <span id="todayBlocked">${this.stats.todayBlocked}</span></h3>
                <h3>Streak Days: <span id="streakDays">${this.stats.streakDays}</span></h3>
                <h3>Total Protected: <span id="totalProtected">${this.stats.totalProtected}</span></h3>
            `;
        }         
        const continueButton = document.getElementById('continueButton');
        if (continueButton) {
            continueButton.innerHTML = `
                <span>🛡️</span >
                <span>Continue Safely</span>
            `;
            continueButton.style.cssText = `
                padding: 12px 24px;
                background: linear-gradient(135deg, #2d5a27 0%, #4a7c59 100%);
                color: white;
                border: none;
                border-radius: 8px;
                cursor: pointer;
                font-size: 1rem;
                transition: background 0.3s, transform 0.3s;
            `;  
            continueButton.addEventListener('mouseover', () => {
                continueButton.style.transform = 'scale(1.05)';
            }); 
            continueButton.addEventListener('mouseout', () => {
                continueButton.style.transform = 'scale(1)';
            });
        }
    } 
    /**
     * Add security measures to the page
     */
    addSecurityMeasures() {
        // Disable right-click context menu
        document.addEventListener('contextmenu', (event) => {
            event.preventDefault();
            this.showRightClickBlockedMessage();
        });
        // Disable text selection
        document.addEventListener('selectstart', (event) => {
            event.preventDefault();   
            this.showTextSelectionBlockedMessage();
        });
    } 
    /**
     * Show message when right-click is blocked
     */
    showRightClickBlockedMessage() {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(135deg, #2d5a27 0%, #4a7c59 100%);
            color: white;
            padding: 16px 24px;
            border-radius: 12px;  
            box-shadow: 0 8px 32px rgba(45, 90, 39, 0.3);
            z-index: 10000;
            font-family: 'Inter', sans-serif;
            font-size: 14px;
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 255, 255, 0.2);
            display: flex;
            align-items: center;  
            gap: 8px;
            animation: slideInRight 0.3s ease-out;
        `;    
        notification.innerHTML = `
            <span>🛡️</span>
            <span>Right-click is disabled for your protection</span>
        `;  
        if (!document.getElementById('notification-styles')) {
            const style = document.createElement('style');
            style.id = 'notification-styles';
            style.textContent = `
                @keyframes slideInRight {
                    from { transform: translateX(100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
                @keyframes slideOutRight {
                    from { transform: translateX(0); opacity: 1; }
                    to { transform: translateX(100%); opacity: 0; }
                }
            `;
            document.head.appendChild(style);
        }
        document.body.appendChild(notification);
        // Remove notification after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease-out';
            setTimeout(() => {  
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }
    /**
     * Show message when text selection is blocked
     */
    showTextSelectionBlockedMessage() {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(135deg, #2d5a27 0%, #4a7c59 100%);
            color: white;
            padding: 16px 24px;
            border-radius: 12px;  
            box-shadow: 0 8px 32px rgba(45, 90, 39, 0.3);
            z-index: 10000;
            font-family: 'Inter', sans-serif;
            font-size: 14px;    
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 255, 255, 0 
            display: flex;
            align-items: center;  
            gap: 8px;   
            animation: slideInRight 0.3s ease-out;
        `;
        notification.innerHTML = `
            <span>🛡️</span  
            <span>Text selection is disabled for your protection</span> 
        `;
        if (!document.getElementById('notification-styles')) {
            const style = document.createElement('style');    
            style.id = 'notification-styles';
            style.textContent = `
                @keyframes slideInRight {
                    from { transform: translateX(100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
                @keyframes slideOutRight {
                    from { transform: translateX(0); opacity: 1; }  
                    to { transform: translateX(100%); opacity: 0; }
                }
            `;
            document.head.appendChild(style);
        }
        document.body.appendChild(notification);
        // Remove notification after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease-out';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }
        , 3000);
    }
}