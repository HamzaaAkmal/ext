// Enhanced Theme Management System
// Handles theme switching, persistence, and smooth transitions

class ThemeManager {
    constructor() {
        this.currentTheme = 'modern-light';
        this.themes = {
            'modern-light': {
                name: 'Light',
                icon: '☀️',
                class: 'theme-modern-light'
            },
            'modern-dark': {
                name: 'Dark',
                icon: '🌙',
                class: 'theme-modern-dark'
            }
        };
        this.transitionDuration = 300;
        this.init();
    }

    async init() {
        try {
            // Load saved theme
            await this.loadSavedTheme();
            
            // Setup theme toggle button
            this.setupThemeToggle();
            
            // Apply initial theme
            this.applyTheme(this.currentTheme, false);
            
            // Listen for system theme changes
            this.setupSystemThemeListener();
            
        } catch (error) {
            console.error('Error initializing theme manager:', error);
            // Fallback to light theme
            this.applyTheme('modern-light', false);
        }
    }

    async loadSavedTheme() {
        try {
            const data = await chrome.storage.sync.get(['theme']);
            this.currentTheme = data.theme || 'modern-light';
        } catch (error) {
            console.error('Error loading saved theme:', error);
            this.currentTheme = 'modern-light';
        }
    }

    async saveTheme(theme) {
        try {
            await chrome.storage.sync.set({ theme });
        } catch (error) {
            console.error('Error saving theme:', error);
        }
    }

    setupThemeToggle() {
        const themeToggleButton = document.getElementById('themeToggleButton');
        const currentThemeNameSpan = document.getElementById('currentThemeName');
        
        if (themeToggleButton) {
            themeToggleButton.addEventListener('click', () => {
                this.toggleTheme();
            });
        }
        
        // Update button appearance
        this.updateThemeToggleButton();
    }

    setupSystemThemeListener() {
        // Listen for system theme changes
        if (window.matchMedia) {
            const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
            mediaQuery.addEventListener('change', (e) => {
                // Only auto-switch if user hasn't manually set a preference
                const autoTheme = e.matches ? 'modern-dark' : 'modern-light';
                // You could implement auto-switching logic here if desired
            });
        }
    }

    toggleTheme() {
        const newTheme = this.currentTheme === 'modern-light' ? 'modern-dark' : 'modern-light';
        this.applyTheme(newTheme, true);
    }

    applyTheme(themeName, animate = true) {
        if (!this.themes[themeName]) {
            console.error('Unknown theme:', themeName);
            return;
        }

        const body = document.body;
        const oldTheme = this.currentTheme;
        this.currentTheme = themeName;

        if (animate) {
            // Add transition class for smooth animation
            body.classList.add('theme-transition');
            
            // Create a fade effect
            this.createThemeTransition(() => {
                this.switchThemeClasses(body, oldTheme, themeName);
            });
            
            // Remove transition class after animation
            setTimeout(() => {
                body.classList.remove('theme-transition');
            }, this.transitionDuration);
        } else {
            this.switchThemeClasses(body, oldTheme, themeName);
        }

        // Update theme toggle button
        this.updateThemeToggleButton();
        
        // Save theme preference
        this.saveTheme(themeName);
        
        // Notify other components about theme change
        this.notifyThemeChange(themeName);
    }

    switchThemeClasses(body, oldTheme, newTheme) {
        // Remove old theme class
        if (oldTheme && this.themes[oldTheme]) {
            body.classList.remove(this.themes[oldTheme].class);
        }
        
        // Add new theme class
        body.classList.add(this.themes[newTheme].class);
    }

    createThemeTransition(callback) {
        // Create a smooth transition overlay
        const overlay = document.createElement('div');
        overlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: ${this.currentTheme === 'modern-light' ? '#121212' : '#f5f5f5'};
            opacity: 0;
            pointer-events: none;
            z-index: 10001;
            transition: opacity ${this.transitionDuration / 2}ms ease-in-out;
        `;
        
        document.body.appendChild(overlay);
        
        // Fade in overlay
        requestAnimationFrame(() => {
            overlay.style.opacity = '0.3';
        });
        
        // Switch theme at peak of transition
        setTimeout(() => {
            callback();
            
            // Fade out overlay
            overlay.style.opacity = '0';
            
            // Remove overlay after fade out
            setTimeout(() => {
                if (overlay.parentNode) {
                    overlay.parentNode.removeChild(overlay);
                }
            }, this.transitionDuration / 2);
        }, this.transitionDuration / 2);
    }

    updateThemeToggleButton() {
        const themeToggleButton = document.getElementById('themeToggleButton');
        const currentThemeNameSpan = document.getElementById('currentThemeName');
        
        if (themeToggleButton) {
            const theme = this.themes[this.currentTheme];
            themeToggleButton.textContent = theme.icon;
            themeToggleButton.title = `Switch to ${this.currentTheme === 'modern-light' ? 'Dark' : 'Light'} Theme`;
            
            // Add ripple effect
            themeToggleButton.addEventListener('click', this.createRippleEffect.bind(this));
        }
        
        if (currentThemeNameSpan) {
            currentThemeNameSpan.textContent = this.themes[this.currentTheme].name;
        }
    }

    createRippleEffect(event) {
        const button = event.currentTarget;
        const ripple = document.createElement('span');
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            background: rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            transform: scale(0);
            animation: ripple 0.6s ease-out;
            pointer-events: none;
        `;
        
        // Add ripple animation keyframes if not already added
        if (!document.getElementById('ripple-styles')) {
            const style = document.createElement('style');
            style.id = 'ripple-styles';
            style.textContent = `
                @keyframes ripple {
                    to {
                        transform: scale(2);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }
        
        button.style.position = 'relative';
        button.style.overflow = 'hidden';
        button.appendChild(ripple);
        
        // Remove ripple after animation
        setTimeout(() => {
            if (ripple.parentNode) {
                ripple.parentNode.removeChild(ripple);
            }
        }, 600);
    }

    notifyThemeChange(themeName) {
        // Dispatch custom event for other components to listen to
        const event = new CustomEvent('themeChanged', {
            detail: { theme: themeName, themeData: this.themes[themeName] }
        });
        document.dispatchEvent(event);
        
        // Update charts if they exist
        if (window.enhancedAnalytics && typeof window.enhancedAnalytics.updateChartsTheme === 'function') {
            window.enhancedAnalytics.updateChartsTheme(themeName);
        }
        
        // Update challenge system theme
        if (window.challengeSystem && typeof window.challengeSystem.updateTheme === 'function') {
            window.challengeSystem.updateTheme(themeName);
        }
    }

    getCurrentTheme() {
        return this.currentTheme;
    }

    getThemeData(themeName = null) {
        const theme = themeName || this.currentTheme;
        return this.themes[theme];
    }

    isLightTheme() {
        return this.currentTheme === 'modern-light';
    }

    isDarkTheme() {
        return this.currentTheme === 'modern-dark';
    }

    // Get CSS custom property value for current theme
    getThemeProperty(property) {
        return getComputedStyle(document.documentElement).getPropertyValue(property);
    }

    // Set CSS custom property
    setThemeProperty(property, value) {
        document.documentElement.style.setProperty(property, value);
    }

    // Apply theme-specific styles to charts
    getChartThemeConfig() {
        const isDark = this.isDarkTheme();
        
        return {
            backgroundColor: isDark ? '#1e1e1e' : '#ffffff',
            textColor: isDark ? '#e0e0e0' : '#121212',
            gridColor: isDark ? '#3a3a3a' : '#e0e0e0',
            tooltipBackgroundColor: isDark ? '#2a2a2a' : '#ffffff',
            tooltipTextColor: isDark ? '#e0e0e0' : '#121212',
            accentColor: '#00bcd4'
        };
    }

    // Update all charts with current theme
    updateChartsTheme() {
        const themeConfig = this.getChartThemeConfig();
        
        // Update Chart.js default colors
        if (window.Chart) {
            Chart.defaults.color = themeConfig.textColor;
            Chart.defaults.borderColor = themeConfig.gridColor;
            Chart.defaults.backgroundColor = themeConfig.backgroundColor;
        }
        
        // Trigger chart updates if analytics system exists
        if (window.enhancedAnalytics) {
            setTimeout(() => {
                window.enhancedAnalytics.loadAnalyticsData();
            }, this.transitionDuration);
        }
    }

    // Accessibility: Respect user's motion preferences
    respectsReducedMotion() {
        return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }

    // Get appropriate transition duration based on user preferences
    getTransitionDuration() {
        return this.respectsReducedMotion() ? 0 : this.transitionDuration;
    }
}

// Initialize theme manager when DOM is loaded
let themeManager;

document.addEventListener('DOMContentLoaded', () => {
    themeManager = new ThemeManager();
});

// Export for global use
if (typeof window !== 'undefined') {
    window.ThemeManager = ThemeManager;
    window.getThemeManager = () => themeManager;
}

