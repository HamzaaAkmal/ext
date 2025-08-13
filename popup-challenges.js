// Enhanced Popup Script with Islamic Challenge System Integration

// Import challenge system
let challengeSystem;

// Initialize challenge system when DOM is loaded
document.addEventListener('DOMContentLoaded', async function() {
    // Initialize challenge system
    challengeSystem = new IslamicChallengeSystem();
    
    // Continue with existing initialization...
    await initializePopup();
});

// Enhanced challenge tab functionality
async function initializeChallengesTab() {
    try {
        // Get current challenge and stats
        const { challenge: currentChallenge } = await challengeSystem.getCurrentChallenge();
        const { challengeStats, userStats } = await challengeSystem.getChallengeStats();
        const earnedBadges = await challengeSystem.getEarnedBadges();
        
        // Update current challenge section
        await updateCurrentChallengeDisplay(currentChallenge);
        
        // Update available challenges
        await updateAvailableChallenges();
        
        // Update challenge statistics
        updateChallengeStatistics(challengeStats, userStats);
        
        // Update badges display
        await updateBadgesDisplay(earnedBadges);
        
        // Force refresh badges after potential challenge completion
        setTimeout(async () => {
            const latestEarnedBadges = await challengeSystem.getEarnedBadges();
            await updateBadgesDisplay(latestEarnedBadges);
        }, 100);
        
        // Setup challenge interaction handlers
        setupChallengeHandlers();
        
    } catch (error) {
        console.error('Error initializing challenges tab:', error);
    }
}

// Update current challenge display
async function updateCurrentChallengeDisplay(currentChallenge) {
    const titleElement = document.getElementById('currentChallengeTitle');
    const descriptionElement = document.getElementById('currentChallengeDescription');
    const progressBarElement = document.getElementById('currentChallengeProgressBar');
    const progressTextElement = document.getElementById('currentChallengeProgressText');
    const checkboxElement = document.getElementById('markChallengeComplete');

    if (!currentChallenge) {
        if (titleElement) titleElement.textContent = 'No active challenge';
        if (descriptionElement) descriptionElement.textContent = 'Select a challenge from the available list below to start your spiritual journey.';
        if (progressBarElement) progressBarElement.style.width = '0%';
        if (progressTextElement) progressTextElement.textContent = '0/0 days';
        if (checkboxElement) checkboxElement.style.display = 'none';
        return;
    }

    const challengeData = challengeSystem.findChallengeById(currentChallenge.id);
    if (!challengeData) return;

    const progressPercentage = (currentChallenge.progress / challengeData.duration) * 100;

    if (titleElement) {
        titleElement.innerHTML = `${challengeData.translations[challengeSystem.currentLanguage]?.emoji || '🎯'} ${challengeData.translations[challengeSystem.currentLanguage]?.title || challengeData.translations.en.title}`;
    }

    if (descriptionElement) {
        descriptionElement.textContent = challengeData.translations[challengeSystem.currentLanguage]?.description || challengeData.translations.en.description;
    }

    if (progressBarElement) {
        progressBarElement.style.width = `${progressPercentage}%`;
        progressBarElement.style.backgroundColor = getDifficultyColor(challengeData.difficulty);
    }

    if (progressTextElement) {
        progressTextElement.textContent = `${currentChallenge.progress}/${challengeData.duration} days`;
    }

    if (checkboxElement) {
        checkboxElement.style.display = 'block';
        // Check if today is already marked
        const today = new Date().toISOString().split('T')[0];
        const { progress } = await challengeSystem.getCurrentChallenge();
        checkboxElement.checked = progress[today] || false;
    }
}

// Update available challenges list
async function updateAvailableChallenges() {
    const challengesListElement = document.getElementById('challengesList');
    if (!challengesListElement) return;
    
    const availableChallenges = challengeSystem.getAvailableChallenges();
    const { challenge: currentChallenge } = await challengeSystem.getCurrentChallenge();
    
    challengesListElement.innerHTML = '';
    
    // Group challenges by type
    const groupedChallenges = {
        daily: availableChallenges.filter(c => c.type === 'daily'),
        weekly: availableChallenges.filter(c => c.type === 'weekly'),
        monthly: availableChallenges.filter(c => c.type === 'monthly')
    };
    
    Object.entries(groupedChallenges).forEach(([type, challenges]) => {
        if (challenges.length === 0) return;
        
        // Create type header
        const typeHeader = document.createElement('div');
        typeHeader.className = 'challenge-type-header';
        typeHeader.innerHTML = `
            <h4>${type.charAt(0).toUpperCase() + type.slice(1)} Challenges</h4>
        `;
        challengesListElement.appendChild(typeHeader);
        
        // Create challenges for this type
        challenges.forEach(challenge => {
            const challengeCard = document.createElement('div');
            challengeCard.className = `challenge-card available ${challenge.difficulty}`;
            challengeCard.dataset.challengeId = challenge.id;
            
            const isActive = currentChallenge && currentChallenge.id === challenge.id;
            if (isActive) {
                challengeCard.classList.add('active');
            }
            
            challengeCard.innerHTML = `
                <div class="challenge-header">
                    <span class="challenge-emoji">${challenge.emoji}</span>
                    <div class="challenge-info">
                        <h5 class="challenge-title">${challenge.title}</h5>
                        <p class="challenge-description">${challenge.description}</p>
                    </div>
                </div>
                <div class="challenge-meta">
                    <span class="challenge-difficulty ${challenge.difficulty}">${challenge.difficulty.toUpperCase()}</span>
                    <span class="challenge-points">+${challenge.points} pts</span>
                    <span class="challenge-duration">${challenge.duration} day${challenge.duration > 1 ? 's' : ''}</span>
                </div>
                <div class="challenge-actions">
                    ${isActive ? 
                        '<button class="btn-secondary" disabled>Active Challenge</button>' :
                        '<button class="btn-primary select-challenge">Select Challenge</button>'
                    }
                </div>
            `;
            
            challengesListElement.appendChild(challengeCard);
        });
    });
}

// Update challenge statistics
function updateChallengeStatistics(challengeStats, userStats) {
    const elements = {
        totalCompleted: document.getElementById('totalCompletedChallenges'),
        currentStreak: document.getElementById('currentStreak'),
        challengePoints: document.getElementById('challengePoints')
    };
    
    if (elements.totalCompleted) {
        elements.totalCompleted.textContent = challengeStats.totalCompleted || 0;
    }
    
    if (elements.currentStreak) {
        elements.currentStreak.textContent = challengeStats.currentStreak || 0;
    }
    
    if (elements.challengePoints) {
        elements.challengePoints.textContent = userStats.totalPoints || 0;
    }
}

// Update badges display
async function updateBadgesDisplay(earnedBadges = null) {
    const badgesGridElement = document.getElementById('badgesGrid');
    if (!badgesGridElement) return;
    
    if (!earnedBadges) {
        earnedBadges = await challengeSystem.getEarnedBadges();
    }
    
    const allBadges = challengeSystem.badges;
    badgesGridElement.innerHTML = '';
    
    allBadges.forEach(badge => {
        const isEarned = earnedBadges.some(earned => earned.id === badge.id);
        
        const badgeElement = document.createElement('div');
        badgeElement.className = `badge-item ${badge.difficulty} ${isEarned ? 'earned' : 'locked'}`;
        
        badgeElement.innerHTML = `
            <div class="badge-icon">${badge.emoji}</div>
            <div class="badge-info">
                <h6 class="badge-name">${badge.name[challengeSystem.currentLanguage] || badge.name.en}</h6>
                <p class="badge-description">${badge.description[challengeSystem.currentLanguage] || badge.description.en}</p>
                <div class="badge-meta">
                    <span class="badge-points">+${badge.points} pts</span>
                    <span class="badge-difficulty">${badge.difficulty}</span>
                </div>
            </div>
            ${isEarned ? '<div class="badge-earned-indicator">✓</div>' : '<div class="badge-locked-indicator">🔒</div>'}
        `;
        
        badgesGridElement.appendChild(badgeElement);
    });
}

// Setup challenge interaction handlers
function setupChallengeHandlers() {
    // Handle challenge selection
    document.addEventListener('click', async (e) => {
        if (e.target.classList.contains('select-challenge')) {
            const challengeCard = e.target.closest('.challenge-card');
            const challengeId = challengeCard.dataset.challengeId;
            
            try {
                await challengeSystem.setCurrentChallenge(challengeId);
                await initializeChallengesTab(); // Refresh the tab
                showNotification('Challenge selected successfully! 🎯', 'success');
            } catch (error) {
                console.error('Error selecting challenge:', error);
                
                // Show specific error message based on the error
                let errorMessage = 'Failed to select challenge. Please try again.';
                if (error.message.includes('already have an active challenge')) {
                    errorMessage = '⚠️ You already have an active challenge. Complete it first before starting a new one!';
                } else if (error.message.includes('one challenge per day')) {
                    errorMessage = '🚫 You can only start one challenge per day. Come back tomorrow to start a new challenge!';
                }
                
                showNotification(errorMessage, 'error', 5000); // Show for 5 seconds
            }
        }
    });

    // Handle daily progress marking
    const markCompleteCheckbox = document.getElementById('markChallengeComplete');
    if (markCompleteCheckbox) {
        markCompleteCheckbox.addEventListener('change', async (e) => {
            if (e.target.checked) {
                try {
                    const result = await challengeSystem.markDailyProgress();
                    if (result.completed) {
                        showNotification('🎉 Challenge completed! Well done!', 'success');
                        
                        // Show badge notifications if any new badges were earned
                        if (result.newBadges && result.newBadges.length > 0) {
                            setTimeout(() => {
                                result.newBadges.forEach(badge => {
                                    showNotification(`🏆 Badge Unlocked: ${badge.name[challengeSystem.currentLanguage] || badge.name.en}!`, 'success', 4000);
                                });
                            }, 1000);
                        }
                        
                        await initializeChallengesTab(); // Refresh to show new state
                    } else {
                        showNotification('Daily progress marked! Keep going! 💪', 'success');
                        await updateCurrentChallengeDisplay((await challengeSystem.getCurrentChallenge()).challenge);
                    }
                } catch (error) {
                    console.error('Error marking progress:', error);
                    e.target.checked = false; // Revert checkbox
                    
                    let errorMessage = 'Failed to mark progress. Please try again.';
                    if (error.message.includes('already marked for today')) {
                        errorMessage = '✅ You have already marked your progress for today! Come back tomorrow.';
                    } else if (error.message.includes('No active challenge')) {
                        errorMessage = '⚠️ No active challenge found. Please select a challenge first.';
                    }
                    
                    showNotification(errorMessage, 'error', 4000);
                }
            }
        });
    }
}

// Helper function to get difficulty color
function getDifficultyColor(difficulty) {
    const colors = {
        easy: '#4CAF50',    // Green
        medium: '#FF9800',  // Orange
        hard: '#F44336',    // Red
        pro: '#9C27B0',     // Purple
        master: '#FFD700'   // Gold
    };
    return colors[difficulty] || '#2196F3'; // Default blue
}

// Enhanced notification system
function showNotification(message, type = 'info', duration = 3000) {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.challenge-notification');
    existingNotifications.forEach(notification => notification.remove());
    
    const notification = document.createElement('div');
    notification.className = `challenge-notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-icon">${getNotificationIcon(type)}</span>
            <span class="notification-message">${message}</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after duration
    setTimeout(() => {
        notification.classList.add('fade-out');
        setTimeout(() => notification.remove(), 300);
    }, duration);
}

function getNotificationIcon(type) {
    const icons = {
        success: '✅',
        error: '❌',
        warning: '⚠️',
        info: 'ℹ️'
    };
    return icons[type] || 'ℹ️';
}

// Enhanced analytics integration
async function updateAnalyticsWithChallenges() {
    try {
        const { challengeStats, userStats } = await challengeSystem.getChallengeStats();
        const earnedBadges = await challengeSystem.getEarnedBadges();
        
        // Update challenge-related analytics
        const challengePointsElement = document.getElementById('challengePointsAnalytics');
        const completedChallengesElement = document.getElementById('completedChallengesAnalytics');
        const earnedBadgesElement = document.getElementById('earnedBadgesAnalytics');
        
        if (challengePointsElement) {
            challengePointsElement.textContent = userStats.totalPoints || 0;
        }
        
        if (completedChallengesElement) {
            completedChallengesElement.textContent = challengeStats.totalCompleted || 0;
        }
        
        if (earnedBadgesElement) {
            earnedBadgesElement.textContent = earnedBadges.length;
        }
        
    } catch (error) {
        console.error('Error updating analytics with challenges:', error);
    }
}

// Initialize popup with enhanced features
async function initializePopup() {
    try {
        // Set language for challenge system
        const data = await chrome.storage.sync.get(['preferredLanguage']);
        const language = data.preferredLanguage || 'en';
        challengeSystem.setLanguage(language);
        
        // Initialize challenges tab if it's active
        if (document.getElementById('challenges-tab-content').classList.contains('active')) {
            await initializeChallengesTab();
        }
        
        // Setup tab change listener to initialize challenges when tab is opened
        document.addEventListener('click', async (e) => {
            if (e.target.dataset.tab === 'challenges') {
                await initializeChallengesTab();
            }
        });
        
        // Update analytics with challenge data
        await updateAnalyticsWithChallenges();
        
    } catch (error) {
        console.error('Error initializing popup:', error);
    }
}

// Export functions for global use
window.challengeSystem = challengeSystem;
window.initializeChallengesTab = initializeChallengesTab;
window.updateBadgesDisplay = updateBadgesDisplay;

// Debug functions for testing (available in console)
window.debugBadges = {
    award: async (badgeId) => {
        if (!challengeSystem) {
            console.error('Challenge system not initialized');
            return;
        }
        const result = await challengeSystem.debugAwardBadge(badgeId);
        if (result && typeof updateBadgesDisplay === 'function') {
            await updateBadgesDisplay();
        }
        return result;
    },
    reset: async () => {
        if (!challengeSystem) {
            console.error('Challenge system not initialized');
            return;
        }
        const result = await challengeSystem.debugResetBadges();
        if (result && typeof updateBadgesDisplay === 'function') {
            await updateBadgesDisplay();
        }
        return result;
    },
    list: () => {
        if (!challengeSystem) {
            console.error('Challenge system not initialized');
            return;
        }
        console.log('Available badges:');
        challengeSystem.badges.forEach(badge => {
            console.log(`- ${badge.id}: ${badge.name.en} (${badge.requirement.type}: ${badge.requirement.value})`);
        });
    },
    checkStats: async () => {
        if (!challengeSystem) {
            console.error('Challenge system not initialized');
            return;
        }
        const data = await chrome.storage.local.get(['challengeStats', 'userStats', 'badgesData']);
        console.log('Current stats:', data);
    }
};

