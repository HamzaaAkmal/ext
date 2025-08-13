/**
 * Safe Page Script for Islamic Anti-Lust Blocker
 * Handles interactions on the language-specific blocked pages
 */

// Simple function to close the current tab safely
function closeCurrentTab() {
    try {
        // Method 1: Try using browser extension API (requires tabs permission)
        if (typeof browser !== 'undefined' && browser.tabs) {
            browser.tabs.getCurrent(tab => {
                if (tab && tab.id) {
                    browser.tabs.remove(tab.id, () => {
                        // Tab closed successfully
                        console.info('Tab closed using browser API');
                    });
                } else {
                    // Fallback if can't get current tab
                    fallbackClose();
                }
            });
        } else {
            // Fallback if browser API not available
            fallbackClose();
        }
    } catch (error) {
        console.error('Error using browser API to close tab:', error);
        fallbackClose();
    }
}

// Fallback methods to close or navigate away from the tab
function fallbackClose() {
    try {
        // Method 2: Try window.close()
        window.close();
        
        // If window.close() doesn't work, try navigation fallbacks
        setTimeout(() => {
            if (!window.closed) {
                try {
                    // Method 3: Go back in history
                    if (window.history.length > 1) {
                        window.history.back();
                    } else {
                        // Method 4: Navigate to a safe page
                        window.location.href = 'about:blank';
                    }
                } catch (e) {
                    console.error('All close methods failed:', e);
                }
            }
        }, 100);
    } catch (error) {
        console.error('Error in fallback close methods:', error);
    }
}

// Simple block count increment (local only, no external analytics)
async function incrementBlockCount() {
    try {
        if (typeof browser !== 'undefined' && browser.storage) {
            const today = new Date().toISOString().split('T')[0];
            const result = await browser.storage.local.get(['simpleBlockCount', 'dailyBlocks']);
            
            const totalBlocks = (result.simpleBlockCount || 0) + 1;
            const dailyBlocks = result.dailyBlocks || {};
            dailyBlocks[today] = (dailyBlocks[today] || 0) + 1;
            
            await browser.storage.local.set({
                simpleBlockCount: totalBlocks,
                dailyBlocks: dailyBlocks
            });
            
            console.info(`Safe Page: Block count updated. Total: ${totalBlocks}, Today: ${dailyBlocks[today]}`);
        }
    } catch (error) {
        console.log('Storage not available:', error);
    }
}

// Initialize page when DOM loads
document.addEventListener('DOMContentLoaded', () => {
    // Increment block count when page loads
    incrementBlockCount();
    
    // Find the close button and add event listener
    const closeButton = document.getElementById('close-tab-button');
    
    // Ensure the button exists before adding an event listener
    if (closeButton) {
        closeButton.addEventListener('click', () => {
            console.info('Continue/Close button clicked');
            closeCurrentTab();
        });
    }
    
    // Optional: Add keyboard shortcuts for better UX
    document.addEventListener('keydown', function(event) {
        // Allow closing with Enter, Escape, or Space keys
        if (event.key === 'Enter' || event.key === 'Escape' || event.key === ' ') {
            event.preventDefault();
            closeCurrentTab();
        }
    });
    
    console.info('Islamic Anti-Lust Blocker: Safe page initialized');
});