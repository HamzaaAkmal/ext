// This background script acts as the main script for the extension.
// It listens for messages from content scripts, interacts with storage,
// communicates with the backend API, and orchestrates actions like redirecting or showing overlays.

// IMPORTANT: Replace with your actual backend API URL
const BACKEND_URL = 'https://api.alhudud.xyz/analyze.php';
// URL for the safe page hosted within the extension
const SAFE_PAGE_URL_ENG = browser.runtime.getURL("safe_page.html");
const SAFE_PAGE_URL_URDU = browser.runtime.getURL("safe_page.html"); // Add Urdu version URL

// Default Safe Page (can be made configurable later)
const DEFAULT_SAFE_PAGE_URL = SAFE_PAGE_URL_ENG; // Use English safe page as default

// --- Daily Challenges Definition ---
/* DAILY_CHALLENGES system is being consolidated with ISLAMIC_CHALLENGES from popup.js
const DAILY_CHALLENGES = [
    {
        id: "no_blocks_1day",
        description: "Zero Tolerance: Avoid any blocked sites for one full day.",
        targetBlockCount: 0, // User needs to have 0 blocks for the day
        durationDays: 1, // Challenge duration
        rewardPoints: 10,
        type: "abstinence" // Type of challenge
    },
    {
        id: "streak_3days",
        description: "Consistency is Key: Achieve a 3-day streak.",
        targetStreakCount: 3,
        rewardPoints: 15,
        type: "streak"
    },
    {
        id: "streak_7days",
        description: "Week of Willpower: Maintain a 7-day streak!",
        targetStreakCount: 7,
        rewardPoints: 30,
        type: "streak"
    },
    // Add more diverse challenges later
];
*/
console.info("Al-Hudud Background Script: Initialized."); // Changed to console.info

// --- Set Uninstall URL ---
// Sets a URL to be opened when the extension is uninstalled.
const goodbyePageUrl = "https://alhudud.xyz/goodbye"; /* Replace with user's actual external URL */
if (browser.runtime.setUninstallURL) {
    browser.runtime.setUninstallURL(goodbyePageUrl)
        .then(() => {
            console.info("Background Script: Uninstall URL set to " + goodbyePageUrl); // Changed to console.info
        })
        .catch(e => {
            console.error("Background Script: Failed to set uninstall URL:", e.message); // Added .message for cleaner error
        });
} else {
    console.warn("Background Script: browser.runtime.setUninstallURL API not available.");
    // As a fallback, the existing browser.management.onUninstalled listener can be used,
    // but setUninstallURL is preferred for reliability.
}

// --- On Installation/Update Listener ---
// Handles tasks to be performed when the extension is first installed or updated to a new version.
browser.runtime.onInstalled.addListener(async (details) => {
    console.info('Background Script: onInstalled event. Reason:', details.reason);
    
    // Initialize storage values on install/update

    // SYNC Storage Initialization
    const initialSyncSettings = {
        isEnabled: true, // Explicitly set to false by default
        enableBlur: false, 
        strictMode: false, 
        blockedCountToday: 0, // For dashboard display
        streakCount: 0,       // For dashboard display (based on blocks)
        lastBlockDate: null,  // Used for calculating streakCount
        quizNeededToDisable: true,
        theme: 'modern-light', // Default theme
        preferredLanguage: 'en', // Default language
        initialBlurDisabled: true
        // Old daily challenge related sync values (currentChallenge, completedChallengesCount, challengePoints) removed.
    };
    browser.storage.sync.set(initialSyncSettings).then(() => {
        console.info("SW: Initial sync settings applied.");
    }).catch(e => {
        console.error("SW: Failed to initialize sync storage settings:", e);
    });

    // LOCAL Storage Initialization (only if installing for the first time)
    if (details.reason === 'install') {
        const initialLocalSettings = {
            userStats: {
                challengesCompleted: 0,
                protectionStreak: 0, // Streak of days protection is active & not disabled by quiz etc.
                totalBlocks: 0,
                totalPoints: 0,       // Combined points from challenges and badges
                prayerChallengesCompleted: 0
            },
            badgesData: {}, // No badges earned initially
            challengesData: {}, // For storing progress of individual ISLAMIC_CHALLENGES
            currentChallenge: null, // Active ISLAMIC_CHALLENGE selected by user
            challengeStats: { // Stats related to ISLAMIC_CHALLENGES
                totalCompleted: 0,
                totalPoints: 0,    // Points from completed ISLAMIC_CHALLENGES only
                currentStreak: 0,  // Consecutive ISLAMIC_CHALLENGES streak
                longestStreak: 0
            },
            blockingStats: { // For the analytics tab
                totalBlocks30Days: 0, // Note: This might need a separate mechanism to truly reflect 30 days
                strictModeBlocks: 0,
                normalModeBlocks: 0,
                todayBlocks: 0,      // This will be updated by SW, sync.blockedCountToday is for popup quick view
                thisWeekBlocks: 0,
                lastWeekBlocks: 0,
                // protectionStreak is in userStats
            },
            dailyBlockHistory: {} // For detailed block history
        };
        browser.storage.local.set(initialLocalSettings).then(() => {
            console.info("SW: Initial local storage settings applied for new install.");
        }).catch(e => {
            console.error("SW: Failed to initialize local storage settings:", e);
        });
    }
    
    // Assign a daily challenge on install/update
    /* // Disabling DAILY_CHALLENGES system
    if (details.reason === 'install' || details.reason === 'update') {
        // console.info("Background Script: Assigning new daily challenge due to install/update.");
        assignNewDailyChallenge(); // Ensure this is robust and handles its own errors
    }
    */

    // Check if terms have been accepted (from local storage)
    // This needs to be done after ensuring storage is potentially initialized.
    if (details.reason === 'install' || details.reason === 'update') {
        browser.storage.local.get(['alHududTermsAccepted'], (result) => {
            if (browser.runtime.lastError) {
                console.error("Background Script: Error getting 'alHududTermsAccepted' on install:", browser.runtime.lastError.message);
                return;
            }
            if (!result.alHududTermsAccepted) {
                console.info('Background Script: Terms not accepted, user will see welcome screen in popup.');
            } else {
                console.info('Background Script: Terms previously accepted.');
                // Optional: Open dashboard on update for announcements etc.
                // if (details.reason === 'update' && details.previousVersion !== browser.runtime.getManifest().version) {
                //     console.log('Background Script: Updated, opening dashboard.');
                //     browser.tabs.create({ url: browser.runtime.getURL("dashboard.html") });
                // }
            }
        });
    }
});

// --- On Startup Listener ---
// Handles tasks to be performed when the browser starts and the extension is loaded.
browser.runtime.onStartup.addListener(async () => {
    console.info('Background Script: onStartup event triggered.');
    // assignNewDailyChallenge(); // Check and assign a daily challenge on startup - Disabled DAILY_CHALLENGES
    
    // Verify terms acceptance on startup as well
    browser.storage.local.get(['alHududTermsAccepted'], (result) => {
        if (browser.runtime.lastError) {
            console.error("Background Script: Error getting 'alHududTermsAccepted' on startup:", browser.runtime.lastError.message);
            return;
        }
        if (!result.alHududTermsAccepted) {
            console.info('Background Script: Terms not accepted on startup, user will see welcome screen in popup.');
        } else {
            console.info('Background Script: Terms accepted on startup.');
        }
    });

    // Check for incognito revocation on startup
    checkAndHandleIncognitoRevocation();
});

// --- Incognito Access Revocation Check ---
let incognitoRevokeQuizTriggered = false; // Module-level flag to prevent rapid re-triggering

async function checkAndHandleIncognitoRevocation() {
    if (!browser.extension || typeof browser.extension.isAllowedIncognitoAccess !== 'function') {
        console.warn("Background Script: Incognito access API not available. Skipping revocation check.");
        return;
    }

    if (incognitoRevokeQuizTriggered) {
        console.info("Background Script: Incognito revocation check skipped, quiz already triggered recently."); // UNCOMMENTED
        return;
    }

    try {
        const settings = await browser.storage.sync.get(['userEnabledIncognito', 'isEnabled', 'quizNeededToDisable']);

        if (settings.userEnabledIncognito === true) {
            browser.extension.isAllowedIncognitoAccess(async (isAllowed) => {
                if (!isAllowed) {
                    console.warn("Background Script: User had Incognito mode enabled, but it's now disabled. Triggering quiz.");

                    incognitoRevokeQuizTriggered = true; // Set flag to prevent immediate re-trigger

                    await browser.storage.sync.set({
                        isEnabled: true, // Re-enable protection
                        quizNeededToDisable: true, // Ensure quiz is needed
                        userEnabledIncognito: false, // Reset the flag, user needs to re-enable via welcome/settings
                        lastQuizReason: "incognito_revoked" // UNCOMMENTED for potential debugging
                    });

                    // Open the quiz page
                    browser.tabs.create({ url: browser.runtime.getURL("quiz_page.html") }).catch(e => {
                        console.error("Background Script: Failed to open quiz page for incognito revocation:", e.message);
                    });

                    // Show a notification
                    browser.notifications.create('incognitoRevoked', {
                        type: 'basic',
                        iconUrl: browser.runtime.getURL('assets/icon48.jpeg'), // Ensure you have this asset
                        title: 'Al-Hudud: Action Required',
                        message: "Incognito mode access was disabled. Please complete the quiz to re-evaluate your commitment, or re-enable Incognito access via the extension's welcome/setup page.",
                        priority: 2
                    });

                    // Reset the trigger flag after a short delay to allow for one trigger per "session" of finding it revoked
                    setTimeout(() => {
                        incognitoRevokeQuizTriggered = false;
                    }, 60000); // Reset after 1 minute
                } else {
                    console.info("Background Script: Incognito access still enabled as expected."); // UNCOMMENTED
                }
            });
        } else {
            console.info("Background Script: User did not have incognito explicitly enabled or flag already reset. Skipping revocation action."); // UNCOMMENTED
        }
    } catch (e) {
        console.error("Background Script: Error during incognito revocation check:", e.message);
    }
}

// Call the check also when a new window is created, as this might indicate user activity
// where they might have changed settings.
browser.windows.onCreated.addListener(() => {
    console.info("Background Script: New window created, checking incognito status."); // UNCOMMENTED
    // A short delay might be good if onCreated fires too early before settings are fully loaded or applied by user
    setTimeout(checkAndHandleIncognitoRevocation, 1000);
});

// --- Daily Challenge Logic --- (Disabling this system in favor of ISLAMIC_CHALLENGES in popup.js)
/*
async function assignNewDailyChallenge() {
    // ... (entire function content commented out) ...
}
*/

// --- Analytics Helper: Increment Block Count and Update Streak ---
async function incrementBlockAnalytics(blockType = 'normal') { // Added blockType for future use if needed by userStats
    const today = new Date();
    const todayDateString = today.toISOString().split('T')[0]; // YYYY-MM-DD format for key
    const startOfTodayTimestamp = new Date(today.setHours(0, 0, 0, 0)).getTime();

    let updatedSyncStreakCount = 0;

    // --- Update browser.storage.sync for streak and today's count (for dashboard popup) ---
    try {
        const syncData = await browser.storage.sync.get(['blockedCountToday', 'streakCount', 'lastBlockDate']);
        let { blockedCountToday = 0, streakCount = 0, lastBlockDate } = syncData;
        const lastBlockDateObj = lastBlockDate ? new Date(new Date(lastBlockDate).setHours(0,0,0,0)) : null; // Normalize to start of day

        const oneDay = 24 * 60 * 60 * 1000;

        if (lastBlockDateObj && (startOfTodayTimestamp - lastBlockDateObj.getTime() === oneDay)) {
            streakCount++;
            blockedCountToday = 1;
            console.info(`SW (Sync): Streak continued to ${streakCount}. Blocks today: 1.`);
        } else if (!lastBlockDateObj || lastBlockDateObj.getTime() < startOfTodayTimestamp) { // New day or first block ever
            blockedCountToday = 1;
            streakCount = 1;
            console.info(`SW (Sync): New streak started/reset to 1. Blocks today: 1.`);
        } else { // Block on the same day
            blockedCountToday++;
            console.info(`SW (Sync): Blocks today incremented to ${blockedCountToday}. Streak: ${streakCount}.`);
        }
        
        updatedSyncStreakCount = streakCount; // Capture the streak count determined by sync logic

        await browser.storage.sync.set({
            blockedCountToday: blockedCountToday,
            streakCount: streakCount,
            lastBlockDate: new Date(startOfTodayTimestamp).toISOString() // Store ISO string of start of today
        });
        console.info("SW (Sync): Daily streak and today's count updated in sync storage.");
    } catch (e) {
        console.error("SW (Sync): Failed to update daily streak/count in sync storage:", e.message);
    }

    // --- Update userStats in browser.storage.local (for badges) ---
    // This section also updates parts of blockingStats like todayBlocks, strict/normal mode blocks.
    try {
        const data = await browser.storage.local.get(['userStats', 'blockingStats']);
        let currentLocalUserStats = data.userStats || { totalBlocks: 0, protectionStreak: 0 }; // Default if not present
        let currentBlockingStats = data.blockingStats || { todayBlocks: 0, strictModeBlocks: 0, normalModeBlocks: 0 };

        currentLocalUserStats.totalBlocks = (currentLocalUserStats.totalBlocks || 0) + 1;
        currentLocalUserStats.protectionStreak = updatedSyncStreakCount;

        currentBlockingStats.todayBlocks = (currentBlockingStats.todayBlocks || 0) + 1;
        if (blockType === 'strict') {
            currentBlockingStats.strictModeBlocks = (currentBlockingStats.strictModeBlocks || 0) + 1;
        } else if (blockType === 'normal') {
            currentBlockingStats.normalModeBlocks = (currentBlockingStats.normalModeBlocks || 0) + 1;
        }

        // Save updated blockingStats (excluding aggregate fields which are handled daily)
        await browser.storage.local.set({ blockingStats: currentBlockingStats });
        console.info("SW (Local): Updated blockingStats (today, strict/normal).");

        // This will save the updated userStats and trigger badge evaluation
        await updateUserStatsServiceWorker(currentLocalUserStats);
        console.info("SW (Local): Updated userStats (totalBlocks, protectionStreak), badges re-evaluated.");

    } catch (e) {
        console.error("SW (Local): Failed to update userStats/blockingStats for badges:", e.message);
    }

    // --- Update browser.storage.local for detailed daily block history (remains the same) ---
    try {
        const challengeSyncData = await browser.storage.sync.get(['currentChallenge', 'completedChallengesCount', 'challengePoints']);
        let { currentChallenge, completedChallengesCount = 0, challengePoints = 0 } = challengeSyncData;

        if (currentChallenge && currentChallenge.assignedDate === todayDateString && !currentChallenge.completed) {
            let challengeCompletedThisUpdate = false;
            const challengeDefinition = DAILY_CHALLENGES.find(ch => ch.id === currentChallenge.id);

            if (challengeDefinition) {
                if (challengeDefinition.type === "abstinence") {
                    // This type of challenge is primarily evaluated by assignNewDailyChallenge at the start of the *next* day.
                    // However, if a block occurs on the day of an abstinence challenge, we can log it.
                    if (currentBlockedCountToday > (challengeDefinition.targetBlockCount || 0) ) {
                        console.info(`Background Script: Abstinence challenge '${currentChallenge.description}' is now failing for today due to block.`); // UNCOMMENTED
                        // No state change here; the check at day transition will confirm failure.
                    }
                } else if (challengeDefinition.type === "streak") {
                    if (currentStreakCount >= challengeDefinition.targetStreakCount) {
                        challengeCompletedThisUpdate = true;
                        console.info(`Background Script: Streak challenge '${currentChallenge.description}' conditions met!`); // UNCOMMENTED
                    }
                }
            }

            if (challengeCompletedThisUpdate) {
                currentChallenge.completed = true;
                completedChallengesCount++;
                challengePoints += (currentChallenge.rewardPoints || 0);
                await browser.storage.sync.set({ currentChallenge, completedChallengesCount, challengePoints });
                console.info(`Background Script: Challenge '${currentChallenge.description}' marked complete. Points: ${challengePoints}, Total Completed: ${completedChallengesCount}`);
            }
        }
    } catch (e) {
        console.error("Background Script: Error updating challenge progress:", e.message);
    }
    

    // --- Update browser.storage.local for detailed daily block history ---
    try {
        const localData = await browser.storage.local.get('dailyBlockHistory');
        let dailyBlockHistory = localData.dailyBlockHistory || {};
        
        // Increment block count for the specific day
        dailyBlockHistory[todayDateString] = (dailyBlockHistory[todayDateString] || 0) + 1;
        
        // Prune old data (older than 60 days)
        const sixtyDaysAgo = new Date();
        sixtyDaysAgo.setDate(today.getDate() - 60); // Use 'today' (which is set to start of day) for consistent comparison
        Object.keys(dailyBlockHistory).forEach(dateKey => {
            if (new Date(dateKey) < sixtyDaysAgo) {
                delete dailyBlockHistory[dateKey];
            }
        });

        await browser.storage.local.set({ dailyBlockHistory: dailyBlockHistory });
        console.info(`Background Script (Local): Updated daily block history for ${todayDateString}. Count: ${dailyBlockHistory[todayDateString]}`); // UNCOMMENTED
    } catch (e) {
        console.error("Background Script (Local): Failed to update daily block history in local storage:", e.message);
    }
}


// --- Listen for messages from content scripts ---
browser.runtime.onMessage.addListener((request, sender, sendResponse) => {
    // Ensure the message is from a content script in a tab with a valid ID and URL.
    if (!sender.tab || !sender.tab.id || !sender.url) {
        console.warn("Background Script: Received message without valid sender tab info (tab ID or URL missing).");
        return false; // No async response needed if sender is invalid.
    }

    // Handle the 'contentScriptInjected' message (Optional, for logging/state)
    if (request.action === "contentScriptInjected") {
        console.info(`Background Script: Content script injected into tab ${sender.tab.id} for URL: ${request.url} (Main frame: ${request.isMainFrame})`); // UNCOMMENTED
        // No direct action needed by SW for this message; analysis is triggered by 'analyzeContent'.
        // This can be useful for debugging content script injection issues.
        // the content script might send an analysis request anyway. The analysis logic handles skipping internal/safe pages.
        return false; // No async response needed
    }

     // Handle message from dashboard/settings/quiz about settings changes
     if (request.action === "settingsUpdated") {
         console.info("Background Script: Received settingsUpdated message (e.g., from dashboard)."); // UNCOMMENTED
         // The background script primarily reacts to direct browser.storage.onChanged events for settings,
         // so this message acts more as a notification if needed for other specific background tasks.
         return false; // No async response
     }

    // Handle the core analysis request
    if (request.action === "analyzeContent") {
        handleContentAnalysis(request, sender);
        // Indicate that the response is handled asynchronously
        return true;
    }

     // Handle request from Quiz page to update isEnabled status
     if (request.action === "setIsEnabled") {
          console.info(`Background Script: Received request to set isEnabled to ${request.value}`); // UNCOMMENTED
          browser.storage.sync.set({ isEnabled: request.value, quizNeededToDisable: request.quizNeededToDisable })
             .then(() => {
                  console.info(`Background Script: isEnabled set to ${request.value}. quizNeededToDisable set to ${request.quizNeededToDisable}.`); // UNCOMMENTED
                  sendResponse({ success: true }); 
             })
             .catch(e => {
                  console.error("Background Script: Failed to set isEnabled/quizNeededToDisable from Quiz page message:", e.message);
                  sendResponse({ success: false, error: e.message }); 
             });
          return true; // Indicate async response needed
     }

    // Handle request from content script to check extension status
    if (request.action === "getExtensionStatus") {
        console.info("Background Script: Received getExtensionStatus request."); // UNCOMMENTED
        browser.storage.sync.get(['isEnabled'], (settings) => {
            if (browser.runtime.lastError) {
                console.error("Background Script: Error getting isEnabled for getExtensionStatus:", browser.runtime.lastError.message);
                sendResponse({
                    isEnabled: false, // Assume disabled on error
                    isServiceWorkerActive: true, // It's active if it's responding
                    error: browser.runtime.lastError.message
                });
            } else {
                sendResponse({
                    isEnabled: settings.isEnabled !== false, // Default to true if undefined
                    isServiceWorkerActive: true
                });
            }
        });
        return true; // Indicate async response needed
    }

    return false; // Default for unhandled actions
});

// Separate function to handle content analysis to keep the listener cleaner
async function handleContentAnalysis(request, sender) {
    const tab = sender.tab;
    const urlToAnalyze = request.data.url || tab.url; // Use URL from request data or tab.url
    const { textContent, imageUrls } = request.data;

    // Avoid analyzing extension pages, internal URLs (browser://, edge://, about:), or the safe page itself.
    const extensionBaseUrl = browser.runtime.getURL("");
    if (urlToAnalyze.startsWith('chrome://') ||
        urlToAnalyze.startsWith('edge://') ||
        urlToAnalyze.startsWith('about:') ||
        urlToAnalyze.startsWith(extensionBaseUrl)) {
        console.info(`Background Script: Skipping analysis for internal/extension URL: ${urlToAnalyze}`); // UNCOMMENTED
        // Ensure any UI elements (like scanning overlays) from content scripts are removed.
        sendMessageToTab(tab.id, { action: 'none' }, "SW: Error sending 'none' to content script (internal URL):");
        return;
    }

    console.info(`Background Script: Received content for analysis from tab ${tab.id}: ${urlToAnalyze}`); // UNCOMMENTED

    // 1. Check current extension settings (isEnabled, enableBlur, strictMode)
    const settings = await browser.storage.sync.get(['isEnabled', 'enableBlur', 'strictMode']);
    const isEnabled = settings.isEnabled !== false; // Default to true
    const enableBlur = settings.enableBlur !== false; // Default to true
    const strictMode = settings.strictMode === true; // Default to false if undefined

    if (!isEnabled) {
        console.info(`Background Script: Protection is disabled. Skipping analysis for tab ${tab.id}.`); // UNCOMMENTED
        sendMessageToTab(tab.id, { action: 'none' }, "SW: Error sending 'none' to content script (protection disabled):");
        return;
    }

    // 2. Prepare data and call the backend API for content analysis
    try {
        console.info(`Background Script: Calling backend at ${BACKEND_URL} for analysis of ${urlToAnalyze}...`); // UNCOMMENTED
        const controller = new AbortController();
        const timeoutId = setTimeout(() => {
            controller.abort();
            console.warn(`Background Script: Backend request for ${urlToAnalyze} timed out.`);
            20000; // 20 seconds timeout for the API call
        }, 20000); // 20-second timeout for API call

        const response = await fetch(BACKEND_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json' // Explicitly request JSON response
            },
            body: JSON.stringify({
                textContent: textContent,
                imageUrls: imageUrls, // Include image URLs
                url: urlToAnalyze // Send the URL being analyzed
            }),
            signal: controller.signal // Add signal for timeout
        });

        clearTimeout(timeoutId); // Clear timeout if fetch completes

        if (!response.ok) {
            const errorDetails = await response.text(); 
            // Short, friendly error message with emoji
            const userFriendlyMessage = '😊 Alhamdulillah, try again!';
            console.error(`Background Script: Backend API error for ${urlToAnalyze}. Status: ${response.status}. Details: ${errorDetails.substring(0, 500)}`);
            sendMessageToTab(tab.id, { action: 'notify_error', message: userFriendlyMessage }, "SW: Error sending notify_error after backend API error:");
            sendMessageToTab(tab.id, { action: 'none' }, "SW: Error sending 'none' after backend API error:"); // Clear any overlays
            return;
        }

        // Attempt to parse the JSON response
        let analysisResult;
        try {
            const responseText = await response.text();
            console.info(`Background Script: Raw response from backend for ${urlToAnalyze}: ${responseText.substring(0, 200)}${responseText.length > 200 ? '...' : ''}`); // UNCOMMENTED
            
            const parseResult = robustJsonParse(responseText); // Use robust parser

            if (parseResult.success) {
                analysisResult = parseResult.data;
                if (parseResult.extractionMethod) { // UNCOMMENTED
                    console.info(`Background Script: Successfully extracted JSON using ${parseResult.extractionMethod} method for ${urlToAnalyze}.`); // UNCOMMENTED
                } // UNCOMMENTED
            } else { // JSON parsing failed
                console.error(`Background Script: Failed to parse JSON response from backend for ${urlToAnalyze}. Error: ${parseResult.error}. Raw response: ${responseText.substring(0, 500)}`);
                const userMessage = '😊 Alhamdulillah, try again!';
                sendMessageToTab(tab.id, { action: 'notify_error', message: userMessage }, "SW: Error sending notify_error after JSON parse failure:");
                sendMessageToTab(tab.id, { action: 'none' }, "SW: Error sending 'none' after JSON parse failure:");
                return;
            }
        } catch (e) { // Catch error from response.text() itself
            console.error(`Background Script: Failed to read response text from backend for ${urlToAnalyze}:`, e.message);
            const userMessage = '😊 Alhamdulillah, try again!';
            sendMessageToTab(tab.id, { action: 'notify_error', message: userMessage }, "SW: Error sending notify_error after reading response text failure:");
            sendMessageToTab(tab.id, { action: 'none' }, "SW: Error sending 'none' after reading response text failure:");
            return;
        }

        console.info(`Background Script: Backend analysis result (parsed) for ${urlToAnalyze}:`, analysisResult); // UNCOMMENTED

        // Validate essential fields in the analysisResult
        if (!analysisResult || typeof analysisResult !== 'object' || !('suggestedAction' in analysisResult)) {
            console.error(`Background Script: Invalid response format from backend for ${urlToAnalyze}. Missing 'suggestedAction'. Result:`, analysisResult);
            const userMessage = '😊 Alhamdulillah, try again!';
            sendMessageToTab(tab.id, { action: 'notify_error', message: userMessage }, "SW: Error sending notify_error for invalid response format:");
            sendMessageToTab(tab.id, { action: 'none' }, "SW: Error sending 'none' for invalid response format:");
            return;
        }

        // 3. Determine final action based on backend's suggestedAction and user's strictMode setting
        let finalAction;
        const backendSuggestedAction = analysisResult.suggestedAction; 
        const reason = analysisResult.reason || 'Content analysis result.'; // Default reason
        const advice = analysisResult.advice || ''; // Default advice
        const overallSafety = analysisResult.overallSafety || 'unknown'; // Default safety if not provided

        console.info(`Background Script: Processing backend result - Suggested Action: ${backendSuggestedAction}, Overall Safety: ${overallSafety}, Strict Mode: ${strictMode} for ${urlToAnalyze}`); // UNCOMMENTED

        // Map backend suggestion + settings to a final action for the content script or browser.
        if (backendSuggestedAction === 'error' || overallSafety === 'error') { // Check for explicit error signals
            finalAction = 'notify_error'; // Content script should show a notification about analysis error.
        } else if (strictMode && (backendSuggestedAction === 'warn' || backendSuggestedAction === 'block')) {
            finalAction = 'redirect'; // Strict mode overrides 'warn' to 'redirect'.
        } else if (backendSuggestedAction === 'block') {
            finalAction = 'show_block_overlay'; // Standard block action.
        } else { 
            // For 'warn' (non-strict) or 'none'.
            finalAction = backendSuggestedAction; 
        }

        // Prepare payload for the content script
        const actionPayload = {
            action: finalAction,
            reason: reason,
            advice: advice,
            // Include overallSafety for potentially more detailed display in CS
            overallSafety: overallSafety
        };

        // Add blur instruction if enabled AND the final action is one that keeps the user on the page and makes sense to blur.
        // Blur makes sense for 'warn' or 'show_block_overlay'. It doesn't make sense for 'none', 'redirect', or 'notify_error'.
        if (enableBlur && (finalAction === 'warn' || finalAction === 'show_block_overlay')) {
            actionPayload.blur = true;
        } else {
            actionPayload.blur = false; // Explicitly false otherwise
        }

        console.info(`Background Script: Final action for ${urlToAnalyze}: '${actionPayload.action}'. Blur: ${actionPayload.blur}. Reason: ${actionPayload.reason}`); // UNCOMMENTED

        // 4. Execute the final action
        if (actionPayload.action === 'redirect') {
            console.info(`Background Script: Redirecting tab ${tab.id} to ${DEFAULT_SAFE_PAGE_URL} due to strict mode or direct block.`); // UNCOMMENTED
            // Send a quick notification to the content script before redirecting (it might not always be processed in time).
            sendMessageToTab(tab.id, { action: 'notify', message: 'Content blocked. Redirecting to safe page...', type: 'warning', duration: 2000 }, "SW: Error sending pre-redirect notification:");
            
            incrementBlockAnalytics().catch(e => console.error("Background Script: Failed to increment block analytics after redirect decision:", e.message));
            
            browser.tabs.update(tab.id, { url: DEFAULT_SAFE_PAGE_URL }).catch(error => {
                console.error(`Background Script: Failed to redirect tab ${tab.id}:`, error.message);
            });

        } else if (actionPayload.action === 'show_block_overlay') {
             console.info(`Background Script: Sending '${actionPayload.action}' to content script for tab ${tab.id} (${urlToAnalyze}).`); // UNCOMMENTED
             incrementBlockAnalytics().catch(e => console.error("Background Script: Failed to increment block analytics after overlay decision:", e.message));
             
             // Send message to content script, with a retry for critical blocking actions.
             sendMessageToTab(tab.id, actionPayload, `SW: Error sending '${actionPayload.action}' (attempt 1):`);
             setTimeout(() => { // Retry mechanism
                 console.info(`Background Script: Retrying critical action '${actionPayload.action}' for tab ${tab.id}`); // UNCOMMENTED
                 sendMessageToTab(tab.id, actionPayload, `SW: Error sending '${actionPayload.action}' (retry):`);
             }, 500);

         } else { // For 'warn', 'none', 'notify_error'
            console.info(`Background Script: Sending non-blocking action '${actionPayload.action}' to content script for tab ${tab.id} (${urlToAnalyze}).`); // UNCOMMENTED
            sendMessageToTab(tab.id, actionPayload, `SW: Error sending action '${actionPayload.action}':`);
        }

    } catch (e) { // Catch any unexpected errors during the entire handleContentAnalysis process
        console.error(`Background Script: Unexpected error during content analysis for ${urlToAnalyze}:`, e.message, e.stack);
        const userMessage = '😊 Alhamdulillah, try again!';
        sendMessageToTab(tab.id, { action: 'notify_error', message: userMessage }, "SW: Error sending notify_error after unexpected exception:");
        sendMessageToTab(tab.id, { action: 'none' }, "SW: Error sending 'none' after unexpected exception:"); // Ensure UI is cleared
    }
}

// Helper function to robustly parse JSON that might contain PHP errors/warnings before or after the JSON string.
function robustJsonParse(responseText) {
    try {
        // Attempt direct parsing first.
        return { success: true, data: JSON.parse(responseText) };
    } catch (directError) {
        console.warn("RobustParse: Direct JSON parsing failed:", directError.message.substring(0, 100)); // Keep this warn

        // Common PHP error indicators (non-exhaustive)
        const phpErrorIndicators = [
            /Notice:/i, /Warning:/i, /Fatal error:/i, /Parse error:/i, /Deprecated:/i, 
            /<br \/>/i, /<b>/i, /<\/b>/i, /<pre>/i, /<\/pre>/i // HTML tags often indicate errors
        ];

        const seemsLikePhpError = phpErrorIndicators.some(pattern => pattern.test(responseText.substring(0, 200))); // Check start of response

        if (seemsLikePhpError) {
            console.warn("RobustParse: Detected possible PHP error/HTML in response preamble."); // Keep this warn
            
            // Attempt to extract JSON object using regex (handles JSON embedded in other text)
            // This looks for the first '{' that seems to start a JSON object and the last '}' that seems to end it.
            const jsonMatch = responseText.match(/\{(?:\s|.)*\}/);
            if (jsonMatch && jsonMatch[0]) {
                try {
                    const extractedJson = jsonMatch[0];
                    return { success: true, data: JSON.parse(extractedJson), extractionMethod: "Regex Extraction" };
                } catch (regexError) {
                    console.warn("RobustParse: Regex extraction found potential JSON but failed to parse:", regexError.message.substring(0,100)); // Keep this warn
                }
            }
        }
        
        // If all attempts fail, return the original direct parsing error.
        return { success: false, error: `Direct parse failed: ${directError.message}. PHP/HTML error suspected: ${seemsLikePhpError}. Response snippet: ${responseText.substring(0,200)}...`, responseText: responseText };
    }
}

// Helper function to send messages to tabs with error handling.
// It's common for messages to fail if the tab was closed or navigated away, so these errors are often ignored.
function sendMessageToTab(tabId, message, errorLogPrefix = "SW: Error sending message to tab:") {
    if (typeof tabId !== 'number') {
        console.warn("sendMessageToTab: Invalid tabId provided:", tabId); // Keep this warn
        return;
    }
    browser.tabs.sendMessage(tabId, message).catch(error => {
        const commonErrors = ["Could not establish connection.", "Receiving end does not exist.", "The tab was closed."];
        if (commonErrors.some(eMsg => error.message.includes(eMsg))) {
            console.info(`SW: Message to tab ${tabId} failed, likely because tab is no longer accessible: ${error.message.substring(0,100)}`); // Keep this info for debugging specific scenarios
        } else {
            // Log other, potentially more significant errors
            console.warn(`${errorLogPrefix} Tab ID ${tabId}:`, error.message); // Keep this warn
        }
    });
}

// --- Uninstall Listener ---
// Logs when the extension is uninstalled. The goodbye page is set via setUninstallURL.
// browser.management.onUninstalled.addListener((id) => {
//   console.log(`Background Script: Extension with ID ${id} is being uninstalled (detected by management API).`);
//   // Check if the uninstalled extension is this one
//   if (browser.runtime.id === id) {
//     console.log("Background Script: Self-uninstall detected via management API.");
//     // The goodbye page should ideally be opened by setUninstallURL.
//     // This listener can serve as a log or a less reliable fallback.
//   }
// });

// Listener for changes in storage, especially if userEnabledIncognito is set from welcome page later.
// This is more for reacting if the flag is set AFTER the initial startup checks.
browser.storage.onChanged.addListener((changes, namespace) => {
    if (namespace === 'sync' && changes.userEnabledIncognito) {
        console.info("Background Script: 'userEnabledIncognito' changed in sync storage. New value:", changes.userEnabledIncognito.newValue); // UNCOMMENTED
        // If it's set to true, and we haven't recently triggered the quiz, might be worth a check.
        // However, the primary check points are startup and window creation.
        // This could lead to loops if not careful. For now, rely on startup/window creation.
        // If it was set to true, and isAllowedIncognitoAccess is false, checkAndHandleIncognitoRevocation will pick it up.
    }

    // Listen for changes in local storage to potentially re-evaluate badges
    if (namespace === 'local') {
        if (changes.challengeStats || changes.userStats) {
            console.info("SW: challengeStats or userStats changed in local storage. Re-evaluating badges.");
            const newStats = changes.userStats ? changes.userStats.newValue : null;
            if (newStats) {
                checkAndAwardBadgesServiceWorker(newStats); // SW function for badges
            } else {
                // If only challengeStats changed (e.g. points updated but not directly userStats yet)
                // load fresh userStats to ensure badge evaluation has all current data.
                loadBadgesDataServiceWorker().then(data => {
                     if (data.userStats) {
                        // It's possible challengeStats change leads to userStats change that then re-triggers this.
                        // checkAndAwardBadgesServiceWorker itself loads userStats, so this path might be redundant if userStats always changes after challengeStats.
                        // However, to be safe, ensure an evaluation if challengeStats (which can affect totalPoints in userStats) changes.
                        checkAndAwardBadgesServiceWorker(data.userStats);
                     }
                });
            }
        }
    }

    // Listen for changes in sync storage, specifically for 'isEnabled' to reset protection streak
    if (namespace === 'sync' && changes.isEnabled) {
        const isEnabledChange = changes.isEnabled;
        console.info(`SW: 'isEnabled' changed in sync storage. Old: ${isEnabledChange.oldValue}, New: ${isEnabledChange.newValue}`);
        if (isEnabledChange.newValue === false && isEnabledChange.oldValue !== false) { // Check it was actually enabled before
            console.info("SW: Protection has been disabled. Resetting protection streak in userStats.");
            updateUserStatsServiceWorker({ protectionStreak: 0 }); // This will load, update, save, and check badges.
        }
    }
});

// --- Badge System (Moved from popup.js) ---
const BADGES = [
    {
        id: 'first_steps',
        title: 'First Steps',
        description: 'Complete your first challenge',
        icon: '🌱',
        requirement: { type: 'challenges_completed', value: 1 },
        points: 10
    },
    {
        id: 'dedicated_seeker',
        title: 'Dedicated Seeker',
        description: 'Complete 5 challenges',
        icon: '⭐',
        requirement: { type: 'challenges_completed', value: 5 },
        points: 50
    },
    {
        id: 'spiritual_warrior',
        title: 'Spiritual Warrior',
        description: 'Complete 10 challenges',
        icon: '🏆',
        requirement: { type: 'challenges_completed', value: 10 },
        points: 100
    },
    {
        id: 'streak_starter',
        title: 'Streak Starter',
        description: 'Maintain a 3-day protection streak',
        icon: '🔥',
        requirement: { type: 'protection_streak', value: 3 },
        points: 30
    },
    {
        id: 'consistent_guardian',
        title: 'Consistent Guardian',
        description: 'Maintain a 7-day protection streak',
        icon: '🛡️',
        requirement: { type: 'protection_streak', value: 7 },
        points: 70
    },
    {
        id: 'unwavering_faith',
        title: 'Unwavering Faith',
        description: 'Maintain a 30-day protection streak',
        icon: '💎',
        requirement: { type: 'protection_streak', value: 30 },
        points: 200
    },
    {
        id: 'content_blocker',
        title: 'Content Blocker',
        description: 'Block 100 inappropriate content attempts',
        icon: '🚫',
        requirement: { type: 'total_blocks', value: 100 },
        points: 80
    },
    {
        id: 'digital_fortress',
        title: 'Digital Fortress',
        description: 'Block 500 inappropriate content attempts',
        icon: '🏰',
        requirement: { type: 'total_blocks', value: 500 },
        points: 150
    },
    {
        id: 'prayer_champion',
        title: 'Prayer Champion',
        description: 'Complete a prayer-related challenge',
        icon: '🕌',
        requirement: { type: 'prayer_challenge', value: 1 },
        points: 60
    },
    {
        id: 'master_achiever',
        title: 'Master Achiever',
        description: 'Earn 500 total challenge points',
        icon: '👑',
        requirement: { type: 'total_points', value: 500 },
        points: 250
    }
];

// --- Badge Management Functions (Service Worker Version) ---
async function loadBadgesDataServiceWorker() {
    try {
        const result = await browser.storage.local.get(['badgesData', 'userStats']);
        return {
            badgesData: result.badgesData || {},
            userStats: result.userStats || { // Ensure default structure exists
                challengesCompleted: 0,
                protectionStreak: 0,
                totalBlocks: 0,
                totalPoints: 0, // Points from challenges
                prayerChallengesCompleted: 0
            }
        };
    } catch (error) {
        console.error('SW: Error loading badges data:', error);
        return { // Return default structure on error
            badgesData: {},
            userStats: {
                challengesCompleted: 0,
                protectionStreak: 0,
                totalBlocks: 0,
                totalPoints: 0,
                prayerChallengesCompleted: 0
            }
        };
    }
}

async function saveBadgesDataServiceWorker(badgesData, userStats) {
    try {
        await browser.storage.local.set({
            badgesData: badgesData,
            userStats: userStats
        });
        console.info("SW: Badges and userStats saved to local storage.");
    } catch (error) {
        console.error('SW: Error saving badges data:', error);
    }
}

function checkBadgeEligibilityServiceWorker(badge, userStats) {
    const req = badge.requirement;
    if (!userStats) {
        console.warn("SW: checkBadgeEligibilityServiceWorker called with null userStats for badge:", badge.id);
        return false;
    }

    switch (req.type) {
        case 'challenges_completed':
            return (userStats.challengesCompleted || 0) >= req.value;
        case 'protection_streak':
            return (userStats.protectionStreak || 0) >= req.value;
        case 'total_blocks':
            return (userStats.totalBlocks || 0) >= req.value;
        case 'total_points': // This refers to points from challenges contributing to a badge
            return (userStats.totalPoints || 0) >= req.value;
        case 'prayer_challenge':
            return (userStats.prayerChallengesCompleted || 0) >= req.value;
        default:
            return false;
    }
}

async function checkAndAwardBadgesServiceWorker(userStats) {
    if (!userStats) {
        console.warn("SW: checkAndAwardBadgesServiceWorker called with null userStats. Attempting to load fresh.");
        const loadedData = await loadBadgesDataServiceWorker();
        userStats = loadedData.userStats; // Load fresh if null
        if(!userStats) { // Still null after loading
            console.error("SW: userStats is still null after attempting to load fresh in checkAndAwardBadgesServiceWorker. Aborting.");
            return [];
        }
    }

    const data = await loadBadgesDataServiceWorker(); // Load current badgesData
    const newlyEarned = [];
    // userStats is guaranteed to be populated at this point by the check at the beginning of the function.
    let updatedUserStats = { ...userStats }; // Work with a copy

    BADGES.forEach(badge => {
        const isEligible = checkBadgeEligibilityServiceWorker(badge, updatedUserStats);
        const alreadyEarned = data.badgesData[badge.id] && data.badgesData[badge.id].earned;

        if (isEligible && !alreadyEarned) {
            data.badgesData[badge.id] = {
                earned: true,
                earnedDate: new Date().toISOString(),
                points: badge.points // Store the points awarded by this badge
            };
            newlyEarned.push(badge);
            console.info(`SW: Badge '${badge.title}' earned! Awarding ${badge.points} points.`);

            // Add badge points to userStats.totalPoints
            updatedUserStats.totalPoints = (updatedUserStats.totalPoints || 0) + badge.points;
        }
    });

    // data.userStats will be updated with the potentially modified updatedUserStats (due to badge points)
    data.userStats = updatedUserStats;

    await saveBadgesDataServiceWorker(data.badgesData, data.userStats); // Save updated badgesData and userStats

    if (newlyEarned.length > 0) {
        newlyEarned.forEach((badge, index) => {
            setTimeout(() => {
                browser.notifications.create(`badge-${badge.id}-${Date.now()}`, {
                    type: 'basic',
                    iconUrl: browser.runtime.getURL('assets/icon48.jpeg'),
                    title: 'Badge Earned!',
                    message: `You've earned the "${badge.title}" badge ${badge.icon}!`
                });
            }, index * 200); // Stagger notifications slightly
        });
    }

    return newlyEarned;
}

// Central function in Service Worker to update user stats and trigger badge checks
async function updateUserStatsServiceWorker(updates) {
    const data = await loadBadgesDataServiceWorker();
    let userStats = data.userStats;

    // Apply updates
    Object.keys(updates).forEach(key => {
        if (userStats.hasOwnProperty(key)) {
            if (typeof userStats[key] === 'number' && typeof updates[key] === 'number') {
                userStats[key] = updates[key]; // Assume direct replacement for now, or use += if delta is passed
            } else {
                 userStats[key] = updates[key];
            }
        } else {
            // If the key doesn't exist, add it (useful for new stats)
            userStats[key] = updates[key];
        }
    });

    console.info("SW: Updating userStats with:", updates, "New stats:", userStats);
    // Save the updated userStats first, then check for badges with these new stats
    // await saveBadgesDataServiceWorker(data.badgesData, userStats); // saveBadgesData is called within checkAndAwardBadges

    await checkAndAwardBadgesServiceWorker(userStats); // This will also save userStats
}

// --- Aggregate Stats Update (Daily) ---
const DAILY_ANALYTICS_ALARM_NAME = 'dailyAnalyticsUpdate';

// Calculates and updates 30-day rolling total, this week's, and last week's blocks
async function updateAggregateBlockStats() {
    console.info("SW: Running updateAggregateBlockStats");
    try {
        const data = await browser.storage.local.get(['dailyBlockHistory', 'blockingStats']);
        let dailyHistory = data.dailyBlockHistory || {};
        let currentBlockingStats = data.blockingStats || {
            totalBlocks30Days: 0,
            strictModeBlocks: 0, // These are cumulative, not reset by this function
            normalModeBlocks: 0, // These are cumulative, not reset by this function
            todayBlocks: 0,      // Reset by a separate part of the daily alarm
            thisWeekBlocks: 0,
            lastWeekBlocks: 0,
        };

        const today = new Date();
        today.setHours(0, 0, 0, 0); // Normalize today to its start

        let total30Day = 0;
        const thirtyDaysAgo = new Date(today);
        thirtyDaysAgo.setDate(today.getDate() - 30);

        // Calculate total blocks in the last 30 days
        for (const dateStr in dailyHistory) {
            const entryDate = new Date(dateStr);
            entryDate.setHours(0,0,0,0); // Ensure comparison is date-only
            if (entryDate >= thirtyDaysAgo && entryDate <= today) {
                total30Day += dailyHistory[dateStr];
            }
        }
        currentBlockingStats.totalBlocks30Days = total30Day;

        // Calculate this week's and last week's blocks
        // Assuming Sunday is the first day of the week (0), Saturday is the last (6)
        const currentDayOfWeek = today.getDay(); // 0 (Sun) - 6 (Sat)

        // Start of this week (Sunday)
        const startOfThisWeek = new Date(today);
        startOfThisWeek.setDate(today.getDate() - currentDayOfWeek);
        startOfThisWeek.setHours(0,0,0,0);

        // Start of last week (Sunday of the previous week)
        const startOfLastWeek = new Date(startOfThisWeek);
        startOfLastWeek.setDate(startOfThisWeek.getDate() - 7);

        // End of last week (Saturday of the previous week)
        const endOfLastWeek = new Date(startOfLastWeek);
        endOfLastWeek.setDate(startOfLastWeek.getDate() + 6); // Saturday

        let thisWeekBlocks = 0;
        let lastWeekBlocks = 0;

        for (const dateStr in dailyHistory) {
            const entryDate = new Date(dateStr);
            entryDate.setHours(0,0,0,0);

            if (entryDate >= startOfThisWeek && entryDate <= today) { // up to and including today for this week
                thisWeekBlocks += dailyHistory[dateStr];
            }
            if (entryDate >= startOfLastWeek && entryDate <= endOfLastWeek) {
                lastWeekBlocks += dailyHistory[dateStr];
            }
        }
        currentBlockingStats.thisWeekBlocks = thisWeekBlocks;
        currentBlockingStats.lastWeekBlocks = lastWeekBlocks;

        // Today's blocks are reset by another function called by the alarm.
        // Strict/Normal mode blocks are cumulative and not reset here.

        await browser.storage.local.set({ blockingStats: currentBlockingStats });
        console.info("SW: Updated aggregate blockingStats:", currentBlockingStats);

    } catch (error) {
        console.error("SW: Error in updateAggregateBlockStats:", error);
    }
}

// Function to reset today's block counts
async function resetTodayBlockCounts() {
    console.info("SW: Resetting today's block counts.");
    try {
        // Reset sync storage for popup display
        await browser.storage.sync.set({ blockedCountToday: 0 });

        // Reset local blockingStats for analytics tab
        const data = await browser.storage.local.get('blockingStats');
        let currentBlockingStats = data.blockingStats || {};
        currentBlockingStats.todayBlocks = 0;
        await browser.storage.local.set({ blockingStats: currentBlockingStats });
        console.info("SW: Today's block counts reset in sync and local storage.");
    } catch (error) {
        console.error("SW: Error resetting today's block counts:", error);
    }
}

// Function to manage protectionActiveSessionStartTime
async function updateProtectionSessionStartTime() {
    try {
        const syncSettings = await browser.storage.sync.get('isEnabled');
        if (syncSettings.isEnabled !== false) { // isEnabled is true or undefined (treat undefined as true)
            const localSettings = await browser.storage.local.get('protectionActiveSessionStartTime');
            let startTime = localSettings.protectionActiveSessionStartTime;
            const now = new Date();
            const todayDateString = now.toISOString().split('T')[0];

            if (startTime) {
                const startTimeDate = new Date(startTime);
                if (startTimeDate.toISOString().split('T')[0] === todayDateString) {
                    // Already started today, do nothing, keep existing start time for today's session
                    console.info("SW: Protection session already active for today.");
                    return;
                }
            }
            // If no start time, or it's from a previous day, set it to now.
            await browser.storage.local.set({ protectionActiveSessionStartTime: Date.now() });
            console.info("SW: protectionActiveSessionStartTime updated to now.");
        } else {
            // Protection is disabled
            await browser.storage.local.set({ protectionActiveSessionStartTime: null });
            console.info("SW: Protection is disabled, cleared protectionActiveSessionStartTime.");
        }
    } catch (error) {
        console.error("SW: Error updating protectionActiveSessionStartTime:", error);
    }
}


// --- Alarm Listener ---
browser.alarms.onAlarm.addListener(async (alarm) => {
    if (alarm.name === DAILY_ANALYTICS_ALARM_NAME) {
        console.info("SW: Daily analytics alarm triggered.");
        await resetTodayBlockCounts();
        await updateAggregateBlockStats();
        await updateProtectionSessionStartTime(); // Reset/update session start time daily
        // Any other daily tasks can be added here
    }
});

// --- Setup Alarms on Startup/Install ---
function setupDailyAlarm() {
    browser.alarms.get(DAILY_ANALYTICS_ALARM_NAME, (alarm) => {
        if (!alarm) { // Only create if it doesn't exist
            // Get current time and calculate time until next 1 AM (or a suitable time like early morning)
            const now = new Date();
            const nextRun = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 1, 0, 0, 0); // Next day at 1:00 AM
            const delayInMinutes = Math.max(1, Math.round((nextRun.getTime() - now.getTime()) / 60000) ); // Ensure delay is at least 1 minute

            browser.alarms.create(DAILY_ANALYTICS_ALARM_NAME, {
                // when: nextRun.getTime(), // Use 'when' for a specific first run time if not using delayInMinutes for first run
                delayInMinutes: delayInMinutes, // Time until first run
                periodInMinutes: 24 * 60    // Repeat every 24 hours
            });
            console.info(`SW: Daily analytics alarm "${DAILY_ANALYTICS_ALARM_NAME}" created. Next run in approx ${delayInMinutes} mins, then every 24 hours.`);
        } else {
            console.info(`SW: Daily analytics alarm "${DAILY_ANALYTICS_ALARM_NAME}" already exists.`);
        }
    });
}

// Call setupDailyAlarm on extension install and startup
browser.runtime.onInstalled.addListener(async (details) => {
    // ... (existing onInstalled code before this, like sync/local init)
    setupDailyAlarm();
    await updateProtectionSessionStartTime(); // Initialize on install
    // ... (existing onInstalled code after this, like welcome page redirect)
});

browser.runtime.onStartup.addListener(async () => {
    // ... (existing onStartup code before this)
    setupDailyAlarm();
    await updateProtectionSessionStartTime(); // Initialize on startup
    // ... (existing onStartup code after this)
});

// Modify existing storage.onChanged listener
browser.storage.onChanged.addListener(async (changes, namespace) => {
    // ... (existing listener code for 'local' namespace) ...
    if (namespace === 'local') {
        if (changes.challengeStats || changes.userStats) {
            console.info("SW: challengeStats or userStats changed in local storage. Re-evaluating badges.");
            const newStats = changes.userStats ? changes.userStats.newValue : null;
            if (newStats) {
                checkAndAwardBadgesServiceWorker(newStats); // SW function for badges
            } else {
                loadBadgesDataServiceWorker().then(data => {
                     if (data.userStats) {
                        checkAndAwardBadgesServiceWorker(data.userStats);
                     }
                });
            }
        }
    }

    // Listen for changes in sync storage
    if (namespace === 'sync') {
        if (changes.isEnabled) {
            const isEnabledChange = changes.isEnabled;
            console.info(`SW: 'isEnabled' changed in sync storage. Old: ${isEnabledChange.oldValue}, New: ${isEnabledChange.newValue}`);
            await updateProtectionSessionStartTime(); // Update session time when isEnabled changes

            if (isEnabledChange.newValue === false && isEnabledChange.oldValue !== false) {
                console.info("SW: Protection has been disabled. Resetting protection streak in userStats.");
                updateUserStatsServiceWorker({ protectionStreak: 0 });
            }
        }
        // Potentially other sync changes handlers here if needed in future
    }
});