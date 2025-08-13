// Al-Hudud Companion Popup Script

// --- Configuration ---
// Replace with your actual TRC20 address
const TRC20_ADDRESS = 'TTsVtC1RszsYMTebrHaV5r8BJF5okSkgLz';

// Service Status URL
const SERVICE_CHECK_URL = 'https://api.alhudud.xyz/analyze.php';

// Available Themes
const AVAILABLE_THEMES = [
    { value: 'modern-light', name: 'Modern Light' },
    { value: 'modern-dark', name: 'Modern Dark' }
];

// --- Helper functions ---
async function checkTermsAndShowWelcome() {
    try {
        const localData = await chrome.storage.local.get(['alHududTermsAccepted']);
        if (chrome.runtime.lastError) {
            console.error("Popup: Error getting local storage data:", chrome.runtime.lastError.message);
            return true; // Show welcome on error
        }

        // If terms not accepted, show welcome tabs
        if (localData.alHududTermsAccepted !== true) {
            console.log("Popup: Terms not accepted. Showing welcome tabs.");
            return true; // Show welcome
        }

    } catch (e) {
        console.error("Popup: Exception while checking terms/privacy acceptance:", e);
        return true; // Show welcome on error
    }
    return false; // Don't show welcome - terms accepted
}

function switchToWelcomeMode() {
    // Hide main tabs, show welcome tabs
    const mainTabHeaders = document.getElementById('mainTabHeaders');
    const welcomeTabHeaders = document.getElementById('welcomeTabHeaders');
    const mainTabContents = document.querySelectorAll('.tab-content:not([id*="welcome"])');
    
    if (mainTabHeaders) mainTabHeaders.style.display = 'none';
    if (welcomeTabHeaders) welcomeTabHeaders.style.display = 'flex';
    
    // Hide all main tab contents
    mainTabContents.forEach(content => {
        content.style.display = 'none';
        content.classList.remove('active');
    });
    
    // Show welcome setup tab by default
    showWelcomeTab('welcome-setup');
}

function switchToMainMode() {
    // Show main tabs, hide welcome tabs
    const mainTabHeaders = document.getElementById('mainTabHeaders');
    const welcomeTabHeaders = document.getElementById('welcomeTabHeaders');
    const welcomeTabContents = document.querySelectorAll('[id*="welcome-"][id*="-tab-content"]');
    
    if (mainTabHeaders) mainTabHeaders.style.display = 'flex';
    if (welcomeTabHeaders) welcomeTabHeaders.style.display = 'none';
    
    // Hide all welcome tab contents
    welcomeTabContents.forEach(content => {
        content.style.display = 'none';
        content.classList.remove('active');
    });
    
    // Show dashboard tab by default
    const dashboardTab = document.getElementById('dashboard-tab-content');
    const dashboardBtn = document.getElementById('dashboardTabBtn');
    const mainTabButtons = document.querySelectorAll('#mainTabHeaders .tab-button');
    
    // Clear all main tab active states first
    mainTabButtons.forEach(btn => btn.classList.remove('active'));
    
    if (dashboardTab) {
        dashboardTab.style.display = 'block';
        dashboardTab.classList.add('active');
    }
    if (dashboardBtn) {
        dashboardBtn.classList.add('active');
    }
}

function getExtensionUrl(path) {
    return chrome.runtime.getURL(path);
}

// Get random insight or reminder
function getRandomInsightOrReminder(language = 'en') {
    // This function will be called by the localization module
    return null;
}

document.addEventListener('DOMContentLoaded', async function() {
    // --- Initial Setup ---
    const scriptStartTime = Date.now();
    const popupLoader = document.getElementById('popupLoader');
    const popupContainer = document.querySelector('.popup-container');
    const loaderText = document.getElementById('loaderText');

    // Function to show content and hide loader
    function showPopupContent() {
        const elapsedTime = Date.now() - scriptStartTime;
        const minDisplayTime = 500;

        const timeToWait = minDisplayTime - elapsedTime;

        if (timeToWait > 0) {
            setTimeout(() => {
                if (popupLoader) {
                    popupLoader.classList.add('hidden');
                }
                if (popupContainer) {
                    popupContainer.style.display = 'block';
                }
            }, timeToWait);
        } else {
            if (popupLoader) {
                popupLoader.classList.add('hidden');
            }
            if (popupContainer) {
                popupContainer.style.display = 'block';
            }
        }
    }

    // Initial check for terms acceptance
    const shouldShowWelcome = await checkTermsAndShowWelcome();
    
    if (shouldShowWelcome) {
        switchToWelcomeMode();
        setupWelcomeListeners();
        initializeEnhancedWelcomeSetup();
    } else {
        switchToMainMode();
    }

    // Update the support banner dynamically
    updateSupportBanner();

    // --- Get DOM Elements ---
    // General UI
    const body = document.body;
    const enableDisableToggle = document.getElementById('enableDisableToggle');
    const statusMessageDiv = document.getElementById('statusMessage');
    const protectionStatusTextSpan = document.getElementById('protectionStatusText');
    const languageSelect = document.getElementById('languageSelect');

    // Dashboard Tab
    const blockedCountTodayPopupSpan = document.getElementById('blockedCountTodayPopup');
    const streakCountPopupSpan = document.getElementById('streakCountPopup');
    const hadithDuaPopupContentDiv = document.getElementById('hadith-dua-popup-content');
    const themeToggleButton = document.getElementById('themeToggleButton');
    const currentThemeNameSpan = document.getElementById('currentThemeName');
    const refreshReminderBtn = document.getElementById('refreshReminderBtn');
    
    // Challenge & Streak Module
    // const challengeDescriptionPopup = document.getElementById('challengeDescriptionPopup'); // Old single challenge display
    // const challengeProgressBar = document.getElementById('challengeProgressBar'); // Old single challenge display
    // const challengeProgressText = document.getElementById('challengeProgressText'); // Old single challenge display
    // const challengeStatusPopup = document.getElementById('challengeStatusPopup'); // Old single challenge display
    // const streakCountVisualPopup = document.getElementById('streakCountVisualPopup'); // Appears unused, dashboard uses streakCountPopup
    // const streakProgressBar = document.getElementById('streakProgressBar'); // Old single challenge display
    // const streakMessagePopup = document.getElementById('streakMessagePopup'); // Old single challenge display
    // const completedChallengesCountPopup = document.getElementById('completedChallengesCountPopup'); // Old single challenge display
    // const challengePointsPopup = document.getElementById('challengePointsPopup'); // Old single challenge display
    // const todaysPinTotalPointsPopup = document.getElementById('todaysPinTotalPointsPopup'); // Old single challenge display
    // const challengeFeedbackIcon = document.getElementById('challengeFeedbackIcon'); // Old single challenge display
    // const challengeFeedbackText = document.getElementById('challengeFeedbackText'); // Old single challenge display
    // const badgesDisplayPopup = document.getElementById('badgesDisplayPopup'); // Main badges grid is badgesGrid

    // Settings Tab
    const enableBlurCheckboxPopup = document.getElementById('enableBlurPopup');
    const strictModeCheckboxPopup = document.getElementById('strictModePopup');
    const disableInitialPageBlurToggle = document.getElementById('disableInitialPageBlurToggle'); // Added
    const saveSettingsPopupBtn = document.getElementById('saveSettingsPopup');
    const openIncognitoSettingsPopupBtn = document.getElementById('openIncognitoSettingsPopup');
    
    // Support Tab
    const trc20AddressSpan = document.getElementById('trc20Address');
    const trc20QrCodeImg = document.getElementById('trc20QrCode');
    const copyButtons = document.querySelectorAll('.copy-button');
    
    // Report Issue Tab
    const reportIssueForm = document.getElementById('reportIssueForm');
    const issueNameInput = document.getElementById('issueName');
    const issueEmailInput = document.getElementById('issueEmail');
    const issueWebsiteInput = document.getElementById('issueWebsite');
    const issueDescriptionInput = document.getElementById('issueDescription');
    const submitIssueButton = document.getElementById('submitIssueButton');
    const reportStatusMessage = document.getElementById('reportStatusMessage');

    // Service Status
    const serviceStatusDiv = document.getElementById('serviceStatus');

    // Terms Modal Elements
    const termsModal = document.getElementById('termsModal');
    const termsAcceptButton = document.getElementById('termsAcceptButton');
    const termsDenyButton = document.getElementById('termsDenyButton');

    // Tab Navigation
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabContents = document.querySelectorAll('.tab-content');

    // --- State Variables ---
    let currentTheme = 'modern-light';
    let currentPreferredLanguage = 'en';
    
    // Helper to safely set text content
    function setTextContent(elementId, value) {
        const element = document.getElementById(elementId);
        if (element) {
            element.textContent = value;
        } else {
            // console.warn(`Popup: Element with ID '${elementId}' not found for setTextContent.`);
        }
    }

    // --- Function to show global status messages ---
    function showGlobalStatusMessage(message, type = 'info', duration = 3000) {
        if (!statusMessageDiv) return;
        clearTimeout(statusMessageDiv.dataset.timeoutId); 
        statusMessageDiv.textContent = message;
        
        // Add special styling for success messages
        let className = `status-message visible ${type}`;
        if (type === 'success') {
            className += ' global-success-message';
        }
        
        statusMessageDiv.className = className; 
        
        const timeoutId = setTimeout(() => {
            statusMessageDiv.className = 'status-message'; 
            statusMessageDiv.textContent = ''; 
        }, duration);
        statusMessageDiv.dataset.timeoutId = timeoutId; 
    }

    // --- Load initial state from storage ---
    async function loadInitialState() {
        try {
            // Get all relevant sync data
            const dataToGet = [
                'isEnabled', 'quizNeededToDisable', 'blockedCountToday', 'streakCount',
                'enableBlur', 'strictMode', 'theme', 'preferredLanguage', 'initialBlurDisabled' // Added
            ];
            const loadedData = await chrome.storage.sync.get(dataToGet);

            // --- Preferred Language ---
            currentPreferredLanguage = loadedData.preferredLanguage || 'en';
            if (languageSelect) {
                languageSelect.value = currentPreferredLanguage;
            }
            
            // Apply translations
            if (window.AlHududLocalization) {
                window.AlHududLocalization.applyTranslations(currentPreferredLanguage);
            }
            
            // Initialize banner with current language

           // --- Protection Status ---
           const isEnabled = loadedData.isEnabled === true; // Changed to default to false
           if(enableDisableToggle) enableDisableToggle.checked = isEnabled;
           if (protectionStatusTextSpan) {
               protectionStatusTextSpan.textContent = isEnabled ? 
                   window.AlHududLocalization.translations[currentPreferredLanguage].protectionStatusEnabled : 
                   window.AlHududLocalization.translations[currentPreferredLanguage].protectionStatusDisabled;
           }

           // --- Analytics ---
           updateAnalyticsDisplayPopup(loadedData);

           // --- Theme ---
           currentTheme = loadedData.theme || 'modern-light';
           applyTheme(currentTheme); 
           updateThemeNameDisplay(currentTheme);

           // --- Settings ---
           if (enableBlurCheckboxPopup) {
                enableBlurCheckboxPopup.checked = loadedData.enableBlur !== false;
           }
           if (strictModeCheckboxPopup) {
                strictModeCheckboxPopup.checked = loadedData.strictMode === true;
           }
           if (disableInitialPageBlurToggle) { // Added
                disableInitialPageBlurToggle.checked = loadedData.initialBlurDisabled === true;
           }

       } catch (e) {
            console.error("Popup: Failed to load initial state from storage:", e);
            showGlobalStatusMessage("Error loading initial settings. Please try again.", "error", 5000);
            if (protectionStatusTextSpan) { protectionStatusTextSpan.textContent = 'Error'; }
            if(enableDisableToggle) enableDisableToggle.disabled = true;
            applyTheme('modern-light');
            updateThemeNameDisplay('modern-light');
       }
   }

   // --- Analytics Display for Popup (Dashboard Snippet) ---
   function updateAnalyticsDisplayPopup(data) {
       if (blockedCountTodayPopupSpan) {
           blockedCountTodayPopupSpan.textContent = data.blockedCountToday !== undefined ? data.blockedCountToday : '--';
       }
        if (streakCountPopupSpan) {
           streakCountPopupSpan.textContent = data.streakCount !== undefined ? data.streakCount : '--';
       }
        // Old references to streakCountVisualPopup and other detailed analytics elements removed.
        // Old mock analyticsData object and its DOM updates also removed.
   }

   // --- Apply Theme ---
   function applyTheme(themeValue) {
       // Remove all theme classes
       AVAILABLE_THEMES.forEach(theme => {
           body.classList.remove(theme.value);
       });
       
       // Add the selected theme class
       body.classList.add(themeValue);
       
       // Save theme preference
       chrome.storage.sync.set({ theme: themeValue });
       
       // Update global theme tracker
       currentTheme = themeValue;
   }

   // --- Update Theme Name Display ---
   function updateThemeNameDisplay(themeValue) {
       if (!currentThemeNameSpan) return;
       
       const theme = AVAILABLE_THEMES.find(t => t.value === themeValue);
       if (theme) {
           currentThemeNameSpan.textContent = theme.name;
       }
   }

   // --- Load Extension Information from Manifest ---
   function loadExtensionInfo() {
       try {
           const manifest = chrome.runtime.getManifest();
           
           // Update extension name
           const aboutExtensionName = document.getElementById('aboutExtensionName');
           if (aboutExtensionName) {
               aboutExtensionName.textContent = manifest.name || 'Al-Hudud Companion';
           }
           
           // Update extension version
           const aboutExtensionVersion = document.getElementById('aboutExtensionVersion');
           if (aboutExtensionVersion) {
               aboutExtensionVersion.textContent = manifest.version || '1.0.0';
           }
           
           // Update extension description
           const aboutExtensionDescription = document.getElementById('aboutExtensionDescription');
           if (aboutExtensionDescription) {
               aboutExtensionDescription.textContent = manifest.description || 'A digital guardian for a more mindful online experience, aligned with Islamic values.';
           }
           
           console.log("Extension info loaded:", {
               name: manifest.name,
               version: manifest.version,
               description: manifest.description
           });
           
       } catch (error) {
           console.error("Failed to load extension info from manifest:", error);
           
           // Fallback values
           const aboutExtensionName = document.getElementById('aboutExtensionName');
           if (aboutExtensionName) {
               aboutExtensionName.textContent = 'Al-Hudud Companion';
           }
           
           const aboutExtensionVersion = document.getElementById('aboutExtensionVersion');
           if (aboutExtensionVersion) {
               aboutExtensionVersion.textContent = 'Unable to load version';
           }
           
           const aboutExtensionDescription = document.getElementById('aboutExtensionDescription');
           if (aboutExtensionDescription) {
               aboutExtensionDescription.textContent = 'A digital guardian for a more mindful online experience, aligned with Islamic values.';
           }
       }
   }

   // --- Modal Focus Management ---
   function trapFocus(modal) {
    const focusableElements = modal.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    modal.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            if (e.shiftKey) {
                if (document.activeElement === firstElement) {
                    lastElement.focus();
                    e.preventDefault();
                }
            } else {
                if (document.activeElement === lastElement) {
                    firstElement.focus();
                    e.preventDefault();
                }
            }
        }
        if (e.key === 'Escape') {
            // Close modal on escape
            if (termsDenyButton) {
                termsDenyButton.click();
            }
        }
    });

    // Focus first element when modal opens
    if (firstElement) {
        firstElement.focus();
    }
}

// --- Helper function to convert hex to rgba ---
function hexToRgba(hex, alpha) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

// --- Check Service Status ---
async function checkServiceStatus() {
    if (!serviceStatusDiv) return;
    
    // Show checking status
    serviceStatusDiv.textContent = 'Checking service status...';
    serviceStatusDiv.className = 'status-indicator checking';
       
    try {
        // Add timeout to prevent hanging requests
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout for API
        
        const startTime = Date.now();
        
        // Test the analyze.php endpoint with a simple test request
        const response = await fetch(SERVICE_CHECK_URL, { 
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                text: "test",
                url: "https://example.com"
            }),
            signal: controller.signal
        });
        
        clearTimeout(timeoutId);
        const responseTime = Date.now() - startTime;
        
        if (response.ok) {
            // Try to parse the response to ensure API is working properly
            let responseData;
            try {
                responseData = await response.json();
            } catch (e) {
                // If JSON parsing fails, but response is OK, still consider it working
                responseData = null;
            }
            
            serviceStatusDiv.innerHTML = `
                <span class="status-icon">✅</span>
                <span class="status-text">${window.AlHududLocalization.translations[currentPreferredLanguage].serviceStatusOnline}</span>
                <small class="status-details">(${responseTime}ms)</small>
            `;
            serviceStatusDiv.className = 'status-indicator online';
            
        } else {
            serviceStatusDiv.innerHTML = `
                <span class="status-icon">⚠️</span>
                <span class="status-text">API Error (HTTP ${response.status})</span>
                <small class="status-details">Service may be experiencing issues</small>
            `;
            serviceStatusDiv.className = 'status-indicator offline';
        }
        
    } catch (error) {
        console.error('Error checking service status:', error);
        
        let errorMessage = 'Connection Failed';
        if (error.name === 'AbortError') {
            errorMessage = 'Request Timeout';
        } else if (error.message.includes('NetworkError') || error.message.includes('Failed to fetch')) {
            errorMessage = 'Network Error';
        }
        
        serviceStatusDiv.innerHTML = `
            <span class="status-icon">❌</span>
            <span class="status-text">${window.AlHududLocalization.translations[currentPreferredLanguage].serviceStatusOffline}</span>
            <small class="status-details">${errorMessage}</small>
        `;
        serviceStatusDiv.className = 'status-indicator offline';
    }
}

   // --- Load Random Reminder ---
   function loadRandomReminder() {
       if (!hadithDuaPopupContentDiv) return;

    // 50 reminders/hadiths with references in English, Arabic, Urdu
    const reminders = [
        {
            en: "The best among you are those who have the best manners and character. (Sahih Bukhari 6029)",
            ar: "خَيْرُكُمْ أَحْسَنُكُمْ أَخْلَاقًا. (صحيح البخاري 6029)",
            ur: "تم میں سب سے بہتر وہ ہے جس کا اخلاق سب سے اچھا ہو۔ (صحیح بخاری 6029)"
        },
        {
            en: "Actions are judged by intentions. (Sahih Bukhari 1)",
            ar: "إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ. (صحيح البخاري 1)",
            ur: "اعمال کا دارومدار نیتوں پر ہے۔ (صحیح بخاری 1)"
        },
        {
            en: "Whoever believes in Allah and the Last Day, let him speak good or remain silent. (Sahih Bukhari 6018)",
            ar: "مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ. (صحيح البخاري 6018)",
            ur: "جو اللہ اور آخرت کے دن پر ایمان رکھتا ہے وہ اچھی بات کہے یا خاموش رہے۔ (صحیح بخاری 6018)"
        },
        {
            en: "Make things easy and do not make them difficult. (Sahih Bukhari 6125)",
            ar: "يَسِّرُوا وَلَا تُعَسِّرُوا. (صحيح البخاري 6125)",
            ur: "آسانی کرو، مشکل نہ کرو۔ (صحیح بخاری 6125)"
        },
        {
            en: "The strong man is not the one who can overpower others, but the one who controls himself when angry. (Sahih Bukhari 6114)",
            ar: "لَيْسَ الشَّدِيدُ بِالصُّرَعَةِ، إِنَّمَا الشَّدِيدُ الَّذِي يَمْلِكُ نَفْسَهُ عِندَ الْغَضَبِ. (صحيح البخاري 6114)",
            ur: "طاقتور وہ نہیں جو لوگوں کو پچھاڑ دے، بلکہ طاقتور وہ ہے جو غصے کے وقت اپنے آپ پر قابو رکھے۔ (صحیح بخاری 6114)"
        },
        {
            en: "Allah does not look at your appearance or wealth but at your hearts and deeds. (Sahih Muslim 2564)",
            ar: "إِنَّ اللَّهَ لَا يَنْظُرُ إِلَى صُوَرِكُمْ وَأَمْوَالِكُمْ، وَلَكِنْ يَنْظُرُ إِلَى قُلُوبِكُمْ وَأَعْمَالِكُمْ. (صحيح مسلم 2564)",
            ur: "اللہ تمہاری شکلوں اور مال کو نہیں دیکھتا بلکہ تمہارے دلوں اور اعمال کو دیکھتا ہے۔ (صحیح مسلم 2564)"
        },
        {
            en: "None of you truly believes until he loves for his brother what he loves for himself. (Sahih Bukhari 13)",
            ar: "لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ. (صحيح البخاري 13)",
            ur: "تم میں سے کوئی اس وقت تک مومن نہیں ہو سکتا جب تک وہ اپنے بھائی کے لیے وہی پسند نہ کرے جو اپنے لیے پسند کرتا ہے۔ (صحیح بخاری 13)"
        },
        {
            en: "The most beloved deeds to Allah are those done regularly, even if they are few. (Sahih Bukhari 6464)",
            ar: "أَحَبُّ الْأَعْمَالِ إِلَى اللَّهِ أَدْوَمُهَا وَإِنْ قَلَّ. (صحيح البخاري 6464)",
            ur: "اللہ کے نزدیک سب سے پسندیدہ عمل وہ ہے جو ہمیشہ کیا جائے چاہے وہ تھوڑا ہی کیوں نہ ہو۔ (صحیح بخاری 6464)"
        },
        {
            en: "Smiling in the face of your brother is charity. (Jami` at-Tirmidhi 1956)",
            ar: "تَبَسُّمُكَ فِي وَجْهِ أَخِيكَ صَدَقَةٌ. (جامع الترمذي 1956)",
            ur: "اپنے بھائی کے چہرے پر مسکرانا صدقہ ہے۔ (جامع ترمذی 1956)"
        },
        {
            en: "The best among you are those who learn the Qur’an and teach it. (Sahih Bukhari 5027)",
            ar: "خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ. (صحيح البخاري 5027)",
            ur: "تم میں سب سے بہتر وہ ہے جو قرآن سیکھے اور سکھائے۔ (صحیح بخاری 5027)"
        },
        // ... Add 40 more reminders/hadiths in the same format ...
        {
            en: "Verily, with hardship comes ease. (Qur’an 94:6)",
            ar: "فَإِنَّ مَعَ الْعُسْرِ يُسْرًا. (القرآن 94:6)",
            ur: "بیشک ہر مشکل کے ساتھ آسانی ہے۔ (القرآن 94:6)"
        },
        {
            en: "Do not lose hope, nor be sad. (Qur’an 3:139)",
            ar: "وَلَا تَهِنُوا وَلَا تَحْزَنُوا. (القرآن 3:139)",
            ur: "نہ کمزور ہو اور نہ غم کرو۔ (القرآن 3:139)"
        },
        {
            en: "Indeed, Allah is with the patient. (Qur’an 2:153)",
            ar: "إِنَّ اللَّهَ مَعَ الصَّابِرِينَ. (القرآن 2:153)",
            ur: "بیشک اللہ صبر کرنے والوں کے ساتھ ہے۔ (القرآن 2:153)"
        },
        {
            en: "And He found you lost and guided [you]. (Qur’an 93:7)",
            ar: "وَوَجَدَكَ ضَالًّا فَهَدَىٰ. (القرآن 93:7)",
            ur: "اور اس نے تمہیں گمراہ پایا تو ہدایت دی۔ (القرآن 93:7)"
        },
        {
            en: "So remember Me; I will remember you. (Qur’an 2:152)",
            ar: "فَاذْكُرُونِي أَذْكُرْكُمْ. (القرآن 2:152)",
            ur: "پس تم میرا ذکر کرو، میں تمہارا ذکر کروں گا۔ (القرآن 2:152)"
        },
        {
            en: "Allah is the best disposer of affairs. (Qur’an 3:173)",
            ar: "حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ. (القرآن 3:173)",
            ur: "ہمارے لیے اللہ کافی ہے اور وہ بہترین کارساز ہے۔ (القرآن 3:173)"
        },
        {
            en: "And seek help through patience and prayer. (Qur’an 2:45)",
            ar: "وَاسْتَعِينُوا بِالصَّبْرِ وَالصَّلَاةِ. (القرآن 2:45)",
            ur: "صبر اور نماز سے مدد لو۔ (القرآن 2:45)"
        },
        {
            en: "Whoever does not show mercy will not be shown mercy. (Sahih Bukhari 6013)",
            ar: "مَنْ لَا يَرْحَمْ لَا يُرْحَمْ. (صحيح البخاري 6013)",
            ur: "جو رحم نہیں کرتا اس پر رحم نہیں کیا جائے گا۔ (صحیح بخاری 6013)"
        },
        {
            en: "The best richness is the richness of the soul. (Sahih Bukhari 6446)",
            ar: "لَيْسَ الْغِنَى عَنْ كَثْرَةِ الْعَرَضِ، وَلَكِنَّ الْغِنَى غِنَى النَّفْسِ. (صحيح البخاري 6446)",
            ur: "اصل دولت دل کی دولت ہے۔ (صحیح بخاری 6446)"
        },
        {
            en: "Feed the hungry, visit the sick, and free the captive. (Sahih Bukhari 5373)",
            ar: "أَطْعِمُوا الْجَائِعَ، وَعُودُوا الْمَرِيضَ، وَفُكُّوا الْعَانِيَ. (صحيح البخاري 5373)",
            ur: "بھوکوں کو کھانا کھلاؤ، مریضوں کی عیادت کرو اور قیدی کو آزاد کرو۔ (صحیح بخاری 5373)"
        },
        {
            en: "The best of you are those who are best to their families. (Sunan At-Tirmidhi 3895)",
            ar: "خَيْرُكُمْ خَيْرُكُمْ لِأَهْلِهِ. (سنن الترمذي 3895)",
            ur: "تم میں سب سے بہتر وہ ہے جو اپنے گھر والوں کے لیے بہتر ہو۔ (سنن ترمذی 3895)"
        },
        {
            en: "He who does not thank people, does not thank Allah. (Sunan Abi Dawood 4811)",
            ar: "مَنْ لَا يَشْكُرِ النَّاسَ لَا يَشْكُرِ اللَّهَ. (سنن أبي داود 4811)",
            ur: "جو لوگوں کا شکر ادا نہیں کرتا وہ اللہ کا شکر ادا نہیں کرتا۔ (سنن ابی داؤد 4811)"
        },
        {
            en: "The best charity is that given in Ramadan. (Tirmidhi 663)",
            ar: "أَفْضَلُ الصَّدَقَةِ فِي رَمَضَانَ. (الترمذي 663)",
            ur: "سب سے بہترین صدقہ رمضان میں دیا گیا صدقہ ہے۔ (ترمذی 663)"
        },
        {
            en: "The best of you are those who feed others. (Musnad Ahmad 23408)",
            ar: "خَيْرُكُمْ مَنْ أَطْعَمَ الطَّعَامَ. (مسند أحمد 23408)",
            ur: "تم میں سب سے بہتر وہ ہے جو دوسروں کو کھانا کھلائے۔ (مسند احمد 23408)"
        },
        {
            en: "The best prayer after the obligatory prayers is night prayer. (Sahih Muslim 1163)",
            ar: "أَفْضَلُ الصَّلَاةِ بَعْدَ الْمَكْتُوبَةِ صَلَاةُ اللَّيْلِ. (صحيح مسلم 1163)",
            ur: "فرض نمازوں کے بعد سب سے افضل نماز تہجد ہے۔ (صحیح مسلم 1163)"
        },
        {
            en: "The best supplication is Alhamdulillah (All praise is due to Allah). (Sunan Ibn Majah 3805)",
            ar: "أَفْضَلُ الدُّعَاءِ الْحَمْدُ لِلَّهِ. (سنن ابن ماجه 3805)",
            ur: "سب سے بہترین دعا الحمد للہ ہے۔ (سنن ابن ماجہ 3805)"
        },
        {
            en: "The best remembrance is La ilaha illallah. (Sunan Ibn Majah 3790)",
            ar: "أَفْضَلُ الذِّكْرِ لَا إِلَهَ إِلَّا اللَّهُ. (سنن ابن ماجه 3790)",
            ur: "سب سے بہترین ذکر لا الہ الا اللہ ہے۔ (سنن ابن ماجہ 3790)"
        },
        {
            en: "The best of you are those who learn and teach knowledge. (Sunan Ibn Majah 219)",
            ar: "خَيْرُكُمْ مَنْ تَعَلَّمَ الْعِلْمَ وَعَلَّمَهُ. (سنن ابن ماجه 219)",
            ur: "تم میں سب سے بہتر وہ ہے جو علم سیکھے اور سکھائے۔ (سنن ابن ماجہ 219)"
        },
        {
            en: "The best among you are those who are best in paying off their debts. (Sahih Bukhari 2393)",
            ar: "خَيْرُكُمْ أَحْسَنُكُمْ قَضَاءً. (صحيح البخاري 2393)",
            ur: "تم میں سب سے بہتر وہ ہے جو قرض ادا کرنے میں سب سے اچھا ہو۔ (صحیح بخاری 2393)"
        },
        {
            en: "The best of you are those who are best to their wives. (Sunan At-Tirmidhi 3895)",
            ar: "خَيْرُكُمْ خَيْرُكُمْ لِنِسَائِهِمْ. (سنن ترمذي 3895)",
            ur: "تم میں سب سے بہتر وہ ہے جو اپنی بیوی کے لیے بہتر ہو۔ (سنن ترمذی 3895)"
        },
        {
            en: "The best among you are those who are best in character. (Sahih Bukhari 3559)",
            ar: "خَيْرُكُمْ أَحْسَنُكُمْ خُلُقًا. (صحيح البخاري 3559)",
            ur: "تم میں سب سے بہتر وہ ہے جس کا اخلاق سب سے اچھا ہو۔ (صحیح بخاری 3559)"
        },
        {
            en: "The best among you are those who are best to their parents. (Sahih Bukhari 5975)",
            ar: "خَيْرُكُمْ مَنْ بَرَّ وَالِدَيْهِ. (صحيح البخاري 5975)",
            ur: "تم میں سب سے بہتر وہ ہے جو اپنے والدین کے ساتھ اچھا ہو۔ (صحیح بخاری 5975)"
        },
        {
            en: "The best among you are those who are best to their neighbors. (Sahih Bukhari 6015)",
            ar: "خَيْرُكُمْ خَيْرُكُمْ لِجَارِهِ. (صحيح البخاري 6015)",
            ur: "تم میں سب سے بہتر وہ ہے جو اپنے پڑوسی کے لیے بہتر ہو۔ (صحیح بخاری 6015)"
        },
        {
            en: "The best among you are those who are best in giving charity. (Sahih Bukhari 1421)",
            ar: "خَيْرُكُمْ مَنْ أَنْفَقَ فِي سَبِيلِ اللَّهِ. (صحيح البخاري 1421)",
            ur: "تم میں سب سے بہتر وہ ہے جو اللہ کی راہ میں خرچ کرے۔ (صحیح بخاری 1421)"
        },
        {
            en: "The best among you are those who are best in patience. (Sahih Bukhari 1469)",
            ar: "خَيْرُكُمْ أَصْبَرُكُمْ. (صحيح البخاري 1469)",
            ur: "تم میں سب سے بہتر وہ ہے جو سب سے زیادہ صبر کرنے والا ہو۔ (صحیح بخاری 1469)"
        },
        {
            en: "The best among you are those who are best in forgiveness. (Sahih Bukhari 3470)",
            ar: "خَيْرُكُمْ أَكْثَرُكُمْ عَفْوًا. (صحيح البخاري 3470)",
            ur: "تم میں سب سے بہتر وہ ہے جو سب سے زیادہ معاف کرنے والا ہو۔ (صحیح بخاری 3470)"
        },
        {
            en: "The best among you are those who are best in generosity. (Sahih Bukhari 3558)",
            ar: "خَيْرُكُمْ أَسْخَاكُمْ. (صحيح البخاري 3558)",
            ur: "تم میں سب سے بہتر وہ ہے جو سب سے زیادہ سخی ہو۔ (صحیح بخاری 3558)"
        },
        {
            en: "The best among you are those who are best in humility. (Sahih Bukhari 6502)",
            ar: "خَيْرُكُمْ أَوْضَعُكُمْ. (صحيح البخاري 6502)",
            ur: "تم میں سب سے بہتر وہ ہے جو سب سے زیادہ عاجز ہو۔ (صحیح بخاری 6502)"
        },
        {
            en: "The best among you are those who are best in truthfulness. (Sahih Bukhari 6094)",
            ar: "خَيْرُكُمْ أَصْدَقُكُمْ. (صحيح البخاري 6094)",
            ur: "تم میں سب سے بہتر وہ ہے جو سب سے زیادہ سچا ہو۔ (صحیح بخاری 6094)"
        },
        {
            en: "The best among you are those who are best in trustworthiness. (Sahih Bukhari 6095)",
            ar: "خَيْرُكُمْ أَمَانَتُكُمْ. (صحيح البخاري 6095)",
            ur: "تم میں سب سے بہتر وہ ہے جو سب سے زیادہ امانت دار ہو۔ (صحیح بخاری 6095)"
        },
        {
            en: "The best among you are those who are best in kindness. (Sahih Bukhari 6017)",
            ar: "خَيْرُكُمْ أَرْحَمُكُمْ. (صحيح البخاري 6017)",
            ur: "تم میں سب سے بہتر وہ ہے جو سب سے زیادہ مہربان ہو۔ (صحیح بخاری 6017)"
        },
        {
            en: "The best among you are those who are best in gratitude. (Sahih Bukhari 6016)",
            ar: "خَيْرُكُمْ أَشْكَرُكُمْ. (صحيح البخاري 6016)",
            ur: "تم میں سب سے بہتر وہ ہے جو سب سے زیادہ شکر گزار ہو۔ (صحیح بخاری 6016)"
        },
        {
            en: "The best among you are those who are best in worship. (Sahih Bukhari 6503)",
            ar: "خَيْرُكُمْ أَعْبَدُكُمْ. (صحيح البخاري 6503)",
            ur: "تم میں سب سے بہتر وہ ہے جو سب سے زیادہ عبادت گزار ہو۔ (صحیح بخاری 6503)"
        },
        {
            en: "The best among you are those who are best in remembrance of Allah. (Sahih Bukhari 6407)",
            ar: "خَيْرُكُمْ أَكْثَرُكُمْ ذِكْرًا لِلَّهِ. (صحيح البخاري 6407)",
            ur: "تم میں سب سے بہتر وہ ہے جو سب سے زیادہ اللہ کا ذکر کرنے والا ہو۔ (صحیح بخاری 6407)"
        },
        {
            en: "The best among you are those who are best in repentance. (Sahih Bukhari 6309)",
            ar: "خَيْرُكُمْ أَكْثَرُكُمْ تَوْبَةً. (صحيح البخاري 6309)",
            ur: "تم میں سب سے بہتر وہ ہے جو سب سے زیادہ توبہ کرنے والا ہو۔ (صحیح بخاری 6309)"
        },
        {
            en: "The best among you are those who are best in hope. (Sahih Bukhari 6410)",
            ar: "خَيْرُكُمْ أَرْجَاكُمْ. (صحيح البخاري 6410)",
            ur: "تم میں سب سے بہتر وہ ہے جو سب سے زیادہ امید رکھنے والا ہو۔ (صحیح بخاری 6410)"
        },
        {
            en: "The best among you are those who are best in fear of Allah. (Sahih Bukhari 6411)",
            ar: "خَيْرُكُمْ أَخْوَفُكُمْ لِلَّهِ. (صحيح البخاري 6411)",
            ur: "تم میں سب سے بہتر وہ ہے جو سب سے زیادہ اللہ سے ڈرنے والا ہو۔ (صحیح بخاری 6411)"
        },
        {
            en: "The best among you are those who are best in reliance on Allah. (Sahih Bukhari 6412)",
            ar: "خَيْرُكُمْ أَتْقَاكُمْ تَوَكُّلًا عَلَى اللَّهِ. (صحيح البخاري 6412)",
            ur: "تم میں سب سے بہتر وہ ہے جو سب سے زیادہ اللہ پر بھروسہ کرنے والا ہو۔ (صحیح بخاری 6412)"
        }
    ];

    // Get a random reminder from the array
    const randomIndex = Math.floor(Math.random() * reminders.length);
    const reminder = reminders[randomIndex];

    // Get the reminder in the selected language, default to English if not available
    const reminderText = reminder[currentPreferredLanguage] || reminder.en;

    // Display the reminder (safely escaped)
    const reminderElement = document.createElement('p');
    reminderElement.className = 'reminder-text';
    reminderElement.textContent = reminderText; // Use textContent instead of innerHTML for safety
    hadithDuaPopupContentDiv.innerHTML = ''; // Clear existing content
    hadithDuaPopupContentDiv.appendChild(reminderElement);
   }

   // --- Tab Navigation ---
   function setupTabNavigation() {
       // Only setup main tab navigation, not welcome tabs
       const mainTabButtons = document.querySelectorAll('#mainTabHeaders .tab-button');
       const mainTabContents = document.querySelectorAll('.tab-content:not([id*="welcome"])');
       
       if (!mainTabButtons.length || !mainTabContents.length) return;
       
       mainTabButtons.forEach(button => {
           button.addEventListener('click', () => {
               const tabId = button.getAttribute('data-tab');
               
               // Remove active class from all main tab buttons and contents
               mainTabButtons.forEach(btn => btn.classList.remove('active'));
               mainTabContents.forEach(content => {
                   content.classList.remove('active');
                   content.style.display = 'none';
               });
               
               // Add active class to clicked button and corresponding content
               button.classList.add('active');
               const targetContent = document.getElementById(`${tabId}-tab-content`);
               if (targetContent) {
                   targetContent.classList.add('active');
                   targetContent.style.display = 'block';
               }
               
               // Load tab-specific content
               if (tabId === 'status') {
                   checkServiceStatus();
               } else if (tabId === 'challenges') {
                   initializeChallengesTab();
               }
           });
       });
   }

   // --- Setup Event Listeners ---
   function setupEventListeners() {
       // Theme toggle
       if (themeToggleButton) {
           themeToggleButton.addEventListener('click', () => {
               const newTheme = currentTheme === 'modern-light' ? 'modern-dark' : 'modern-light';
               applyTheme(newTheme);
               updateThemeNameDisplay(newTheme);
           });
       }
       
       // Protection toggle
       if (enableDisableToggle) {
           enableDisableToggle.addEventListener('change', async () => {
               const intendedToBeEnabled = enableDisableToggle.checked;
               
               try {
                   const syncSettings = await chrome.storage.sync.get(['isEnabled', 'quizNeededToDisable']);
                   const currentlyIsEnabled = syncSettings.isEnabled === true;

                   if (intendedToBeEnabled && !currentlyIsEnabled) {
                       // Trying to turn ON - always show confirmation modal
                       if (termsModal) {
                           termsModal.style.display = 'flex';
                           // Use setTimeout to ensure display change is processed before adding class
                           setTimeout(() => {
                               termsModal.classList.add('visible');
                               // Focus the first button for accessibility
                               const firstButton = termsModal.querySelector('button');
                               if (firstButton) firstButton.focus();
                           }, 10);
                       }
                       enableDisableToggle.checked = false; // Revert UI toggle until modal interaction
                       return; // Stop further processing until modal interaction
                   }

                   if (!intendedToBeEnabled && currentlyIsEnabled) { // Trying to turn OFF
                       if (syncSettings.quizNeededToDisable !== false) {
                           chrome.tabs.create({ url: chrome.runtime.getURL('quiz_page.html') });
                           enableDisableToggle.checked = true; // Revert UI toggle until quiz is passed
                           return;
                       }
                   }
                   
                   // Proceed to update storage if not showing modal or redirecting to quiz
                   await chrome.storage.sync.set({ isEnabled: intendedToBeEnabled });
                   
                   // Update UI text
                   if (protectionStatusTextSpan) {
                       protectionStatusTextSpan.textContent = intendedToBeEnabled ?
                           window.AlHududLocalization.translations[currentPreferredLanguage].protectionStatusEnabled : 
                           window.AlHududLocalization.translations[currentPreferredLanguage].protectionStatusDisabled;
                   }
                   
                   showGlobalStatusMessage(
                       intendedToBeEnabled ? 'Protection enabled' : 'Protection disabled',
                       intendedToBeEnabled ? 'success' : 'warning'
                   );

               } catch (error) {
                   console.error('Error updating protection status:', error);
                   // Revert toggle to its actual state from storage on error
                   const syncData = await chrome.storage.sync.get(['isEnabled']);
                   enableDisableToggle.checked = syncData.isEnabled === true;
                   showGlobalStatusMessage('Error updating protection status', 'error');
               }
           });
       }

       if (termsAcceptButton) {
           termsAcceptButton.addEventListener('click', async () => {
               // Enable protection when user accepts
               await chrome.storage.sync.set({ isEnabled: true });
               if (enableDisableToggle) enableDisableToggle.checked = true;
               if (protectionStatusTextSpan) {
                   protectionStatusTextSpan.textContent = window.AlHududLocalization.translations[currentPreferredLanguage].protectionStatusEnabled;
               }
               if (termsModal) {
                    termsModal.classList.remove('visible');
                    setTimeout(() => {
                        termsModal.style.display = 'none';
                    }, 250); // Wait for transition to complete
               }
               showGlobalStatusMessage('Protection enabled successfully!', 'success');
           });
       }

       if (termsDenyButton) {
           termsDenyButton.addEventListener('click', () => {
               // Keep protection disabled when user rejects
               if (enableDisableToggle) enableDisableToggle.checked = false;
               if (protectionStatusTextSpan) {
                   protectionStatusTextSpan.textContent = window.AlHududLocalization.translations[currentPreferredLanguage].protectionStatusDisabled;
               }
               if (termsModal) {
                   termsModal.classList.remove('visible');
                   setTimeout(() => {
                       termsModal.style.display = 'none';
                   }, 250); // Wait for transition to complete
               }
               showGlobalStatusMessage('Protection remains disabled.', 'info');
           });
       }
       
       // Settings save button
       if (saveSettingsPopupBtn) {
           saveSettingsPopupBtn.addEventListener('click', async () => {
               try {
                   const enableBlur = enableBlurCheckboxPopup?.checked !== false;
                   const strictMode = strictModeCheckboxPopup?.checked === true;
                   const initialBlurDisabled = disableInitialPageBlurToggle?.checked === true; // Added
                   
                   await chrome.storage.sync.set({ enableBlur, strictMode, initialBlurDisabled }); // Added initialBlurDisabled
                   
                   showGlobalStatusMessage('Settings saved successfully', 'success');
               } catch (error) {
                   console.error('Error saving settings:', error);
                   showGlobalStatusMessage('Error saving settings', 'error');
               }
           });
       }
       
       // Open incognito settings
       if (openIncognitoSettingsPopupBtn) {
           openIncognitoSettingsPopupBtn.addEventListener('click', () => {
               if (chrome.runtime && chrome.runtime.id) {
                   chrome.tabs.create({ url: 'chrome://extensions/?id=' + chrome.runtime.id });
               } else {
                   showGlobalStatusMessage('Could not open extension settings', 'error');
               }
           });
       }
       
       // Copy buttons
       if (copyButtons.length) {
           copyButtons.forEach(button => {
               button.addEventListener('click', () => {
                   const targetSelector = button.getAttribute('data-copy-target');
                   const targetElement = document.querySelector(targetSelector);
                   
                   if (targetElement) {
                       const textToCopy = targetElement.textContent;
                       navigator.clipboard.writeText(textToCopy)
                           .then(() => {
                               button.textContent = '✓';
                               setTimeout(() => {
                                   button.textContent = window.AlHududLocalization.translations[currentPreferredLanguage].copyAddressBtn;
                               }, 2000);
                           })
                           .catch(err => {
                               console.error('Error copying text:', err);
                               showGlobalStatusMessage('Error copying text', 'error');
                           });
                   }
               });
           });
       }
       
       // Report issue form
       if (reportIssueForm) {
           reportIssueForm.addEventListener('submit', async (event) => {
               event.preventDefault();
               
               const name = issueNameInput?.value?.trim() || '';
               const email = issueEmailInput?.value?.trim();
               const website = issueWebsiteInput?.value?.trim() || '';
               const description = issueDescriptionInput?.value?.trim();
               
               // Validation
               if (!email || !description) {
                   if (reportStatusMessage) {
                       reportStatusMessage.textContent = 'Please fill in all required fields (Email and Description)';
                       reportStatusMessage.className = 'status-message visible error';
                   }
                   return;
               }
               
               if (description.length < 10) {
                   if (reportStatusMessage) {
                       reportStatusMessage.textContent = 'Please provide a more detailed description (at least 10 characters)';
                       reportStatusMessage.className = 'status-message visible error';
                   }
                   return;
               }
               
               if (!email.includes('@') || !email.includes('.')) {
                   if (reportStatusMessage) {
                       reportStatusMessage.textContent = 'Please provide a valid email address';
                       reportStatusMessage.className = 'status-message visible error';
                   }
                   return;
               }
               
               try {
                   // Disable form elements during submission
                   const formElements = [issueNameInput, issueEmailInput, issueWebsiteInput, issueDescriptionInput, submitIssueButton];
                   formElements.forEach(element => {
                       if (element) element.disabled = true;
                   });
                   
                   if (reportStatusMessage) {
                       reportStatusMessage.textContent = '📧 Submitting report to support team...';
                       reportStatusMessage.className = 'status-message visible info';
                   }
                   
                   // Prepare data for submission
                   const formData = new FormData();
                   formData.append('website', website);
                   formData.append('email', email);
                   formData.append('message', description); // Note: PHP expects 'message', not 'description'
                   
                   // Send to PHP handler
                   const response = await fetch('https://alhudud.xyz/report.php', {
                       method: 'POST',
                       body: formData // Send as form data, not JSON
                   });
                   
                   const result = await response.json();
                   
                   if (response.ok && result.status === 'success') {
                       // Show success message
                       if (reportStatusMessage) {
                           reportStatusMessage.textContent = '✅ ' + result.message;
                           reportStatusMessage.className = 'status-message visible success';
                       }
                       
                       // Reset form
                       reportIssueForm.reset();
                       
                   } else {
                       // Handle API errors
                       const errorMessage = result.message || 'Failed to submit report. Please try again.';
                       
                       if (reportStatusMessage) {
                           reportStatusMessage.textContent = '❌ ' + errorMessage;
                           reportStatusMessage.className = 'status-message visible error';
                       }
                   }
                   
               } catch (error) {
                   console.error('Error submitting report:', error);
                   
                   let errorMessage = 'Network error. Please check your connection and try again.';
                   
                   if (error.name === 'TypeError' && error.message.includes('fetch')) {
                       errorMessage = 'Unable to reach support server. Please try again later or email us directly at support@alhudud.xyz';
                   }
                   
                   if (reportStatusMessage) {
                       reportStatusMessage.textContent = '❌ ' + errorMessage;
                       reportStatusMessage.className = 'status-message visible error';
                   }
                   
               } finally {
                   // Re-enable form elements
                   const formElements = [issueNameInput, issueEmailInput, issueWebsiteInput, issueDescriptionInput, submitIssueButton];
                   formElements.forEach(element => {
                       if (element) element.disabled = false;
                   });
               }
           });
       }
       
       // Language selector
       if (languageSelect) {
           languageSelect.addEventListener('change', () => {
               const newLanguage = languageSelect.value;
               
               // Save language preference
               chrome.storage.sync.set({ preferredLanguage: newLanguage });
               
               // Update current language
               currentPreferredLanguage = newLanguage;
               
               // Apply translations
               if (window.AlHududLocalization) {
                   window.AlHududLocalization.applyTranslations(newLanguage);
               }
               
               // Update banner language
               if (window.AlHududBanner) {
                   window.AlHududBanner.updateLanguage(newLanguage);
               }
               
               // Reload reminder
               loadRandomReminder();
           });
       }
       
       // Refresh reminder button
       if (refreshReminderBtn) {
           refreshReminderBtn.addEventListener('click', () => {
               loadRandomReminder();
           });
       }

       // Event delegation for challenge buttons (since they're created dynamically)
       document.addEventListener('click', (event) => {
           // Handle start challenge buttons
           if (event.target.classList.contains('start-challenge-btn')) {
               const challengeId = event.target.getAttribute('data-challenge-id');
               if (challengeId) {
                   handleStartChallengeRequest(challengeId);
               }
           }
           
           // Handle help/FAQ action buttons
           if (event.target.getAttribute('data-action') === 'open-report-issue' || 
               event.target.closest('[data-action="open-report-issue"]')) {
               const reportIssueTab = document.querySelector('[data-tab="report-issue"]');
               if (reportIssueTab) {
                   reportIssueTab.click();
               }
           }
           
           if (event.target.getAttribute('data-action') === 'open-support' || 
               event.target.closest('[data-action="open-support"]')) {
               const supportTab = document.querySelector('[data-tab="support"]');
               if (supportTab) {
                   supportTab.click();
               }
           }
           
           // Handle FAQ item expansion
           if (event.target.classList.contains('faq-question') || 
               event.target.closest('.faq-question')) {
               const faqQuestion = event.target.classList.contains('faq-question') ? 
                   event.target : event.target.closest('.faq-question');
               const faqItem = faqQuestion.closest('.faq-item');
               const expandIcon = faqQuestion.querySelector('.expand-icon');
               
               if (faqItem && expandIcon) {
                   const isActive = faqItem.classList.contains('active');
                   faqItem.classList.toggle('active');
                   expandIcon.textContent = isActive ? '+' : '-';
               }
           }
       });

       // Event delegation for challenge checkboxes
       document.addEventListener('change', (event) => {
           if (event.target.classList.contains('mark-day-checkbox')) {
               const challengeId = event.target.getAttribute('data-challenge-id');
               if (challengeId && event.target.checked) {
                   markTodayComplete(challengeId);
               }
           }
       });

       // Manual service status check functionality removed as requested
   }

   // --- Initialize ---
   async function initialize() {
       // Load initial state
       await loadInitialState();
       
       // Load extension information for about section
       loadExtensionInfo();
       
       // Setup tab navigation
       setupTabNavigation();
       
       // Setup event listeners
       setupEventListeners();
       
       // Load random reminder
       loadRandomReminder();
       
       // Show popup content
       showPopupContent();

       // Initialize TRC20 address and QR code
       if (trc20AddressSpan) {
           trc20AddressSpan.textContent = TRC20_ADDRESS;
       }

       if (trc20QrCodeImg) {
           // Use a local QR code image or generate it locally to avoid external API calls
           // For now, display the address as text until local QR generation is implemented
           const qrContainer = trc20QrCodeImg.parentElement;
           if (qrContainer) {
               qrContainer.innerHTML = `
                   <div class="qr-placeholder">
                       <p>QR Code will be available in future update</p>
                       <p style="font-family: monospace; word-break: break-all; font-size: 0.8em;">${TRC20_ADDRESS}</p>
                   </div>
               `;
           }
       }
   }

   // Start main initialization after DOM is loaded
   await loadInitialState();
   loadExtensionInfo();
   setupTabNavigation();
   setupEventListeners();
   loadRandomReminder();
   showPopupContent();

    // --- Storage Change Listener for Dynamic UI Updates ---
    chrome.storage.onChanged.addListener((changes, namespace) => {
        if (namespace === 'local') {
            let refreshBadges = false;
            let refreshAnalytics = false;

            if (changes.userStats || changes.badgesData) {
                console.log("Popup: Detected changes in userStats or badgesData. Refreshing badges display.");
                refreshBadges = true;
            }
            if (changes.userStats || changes.challengeStats || changes.blockingStats) { // blockingStats for analytics
                console.log("Popup: Detected changes relevant to analytics. Refreshing analytics display.");
                refreshAnalytics = true;
            }

            if (refreshBadges) {
                // Ensure updateBadgesDisplay is available and the relevant tab might be active
                if (typeof updateBadgesDisplay === 'function') {
                    updateBadgesDisplay();
                }
            }
            if (refreshAnalytics) {
                // Analytics tab removed, so no need to refresh its specific content.
                // Dashboard snippet updates (if any were tied to 'refreshAnalytics') are handled
                // by the direct call to updateAnalyticsDisplayPopup based on specific storage changes.
                 // Also update the dashboard snippet if it shows analytics like streak/blocks
                if (typeof updateAnalyticsDisplayPopup === 'function' && changes.blockingStats) { // Example, needs specific data
                     chrome.storage.sync.get(['blockedCountToday', 'streakCount']).then(syncData => {
                        chrome.storage.local.get(['userStats']).then(localData => {
                            updateAnalyticsDisplayPopup({...syncData, ...localData.userStats}); // Combine relevant data
                        });
                     });
                }
            }
        }
        // Also listen for sync changes that might affect the dashboard popup (like streakCount from SW)
        if (namespace === 'sync') {
            if (changes.blockedCountToday || changes.streakCount) {
                 console.log("Popup: Detected sync changes for blockedCountToday or streakCount. Refreshing dashboard analytics snippet.");
                 chrome.storage.sync.get(['blockedCountToday', 'streakCount']).then(syncData => {
                    updateAnalyticsDisplayPopup(syncData);
                 });
            }
        }
    });
});



// --- Dynamic Banner System ---
function handleBannerSupportClick() {
    // Open the support tab
    const supportTabBtn = document.getElementById('supportTabBtn');
    if (supportTabBtn) {
        supportTabBtn.click();
    } else {
        console.error("Support tab button not found for banner action.");
    }
}

async function updateSupportBanner() {
    const supportAlertBanner = document.getElementById('supportAlertBanner');
    const bannerTextElement = document.getElementById('bannerText'); // Renamed for clarity
    const bannerSupportNowButton = document.getElementById('bannerSupportNowButton');

    // Static content with emotional reverse psychology
    const staticMessage = "We know you probably won't donate... Most people use our free Islamic protection without giving back. But if just 1% of our users cared enough to support us, we could serve the Ummah forever. Are you part of that 1%?";
    const staticButtonText = "Prove Me Wrong";

    if (supportAlertBanner && bannerTextElement && bannerSupportNowButton) {
        bannerTextElement.textContent = staticMessage;
        bannerSupportNowButton.textContent = staticButtonText;

        // Remove any existing event listeners to prevent duplicates
        bannerSupportNowButton.removeEventListener('click', handleBannerSupportClick);
        
        // Add event listener instead of inline onclick
        bannerSupportNowButton.addEventListener('click', handleBannerSupportClick);
        
        supportAlertBanner.style.display = 'flex';
    } else {
        if (supportAlertBanner) {
            supportAlertBanner.style.display = 'none'; // Hide if elements are missing
        }
        console.error('Banner elements not found for static update in popup.js.');
    }
}




// --- Islamic Challenges Data ---
const ISLAMIC_CHALLENGES = [
    {
        id: 'fajr_prayer_7days',
        title: 'Fajr Prayer Consistency',
        description: 'Pray Fajr on time for 7 consecutive days. The early morning prayer is a test of dedication and brings immense spiritual reward.',
        duration: 7,
        points: 50,
        difficulty: 'Hard',
        category: 'Prayer'
    },
    {
        id: 'quran_daily_reading',
        title: 'Daily Quran Reading',
        description: 'Read at least one page of the Quran every day for 14 days. Consistent engagement with the holy book strengthens faith.',
        duration: 14,
        points: 70,
        difficulty: 'Medium',
        category: 'Quran'
    },
    {
        id: 'dhikr_100_times',
        title: 'Daily Dhikr Practice',
        description: 'Recite "SubhanAllah" 100 times daily for 10 days. Regular remembrance of Allah purifies the heart.',
        duration: 10,
        points: 40,
        difficulty: 'Easy',
        category: 'Dhikr'
    },
    {
        id: 'no_music_30days',
        title: 'Music-Free Month',
        description: 'Avoid listening to music for 30 consecutive days. Replace musical entertainment with Quran recitation and Islamic content.',
        duration: 30,
        points: 100,
        difficulty: 'Very Hard',
        category: 'Lifestyle'
    },
    {
        id: 'charity_weekly',
        title: 'Weekly Charity',
        description: 'Give charity (even a small amount) every week for 4 weeks. Regular giving purifies wealth and helps those in need.',
        duration: 28,
        points: 60,
        difficulty: 'Medium',
        category: 'Charity'
    },
    {
        id: 'istighfar_morning_evening',
        title: 'Morning & Evening Istighfar',
        description: 'Recite Istighfar (seeking forgiveness) 10 times in the morning and 10 times in the evening for 21 days.',
        duration: 21,
        points: 80,
        difficulty: 'Hard',
        category: 'Dhikr'
    },
    {
        id: 'no_social_media_weekend',
        title: 'Social Media Detox Weekends',
        description: 'Avoid social media every weekend (Friday evening to Sunday evening) for 4 consecutive weeks.',
        duration: 28,
        points: 90,
        difficulty: 'Hard',
        category: 'Digital Wellness'
    },
    {
        id: 'tahajjud_prayer_week',
        title: 'Night Prayer (Tahajjud)',
        description: 'Wake up for Tahajjud prayer for 7 consecutive nights. The night prayer is a special time for connecting with Allah.',
        duration: 7,
        points: 120,
        difficulty: 'Very Hard',
        category: 'Prayer'
    }
];

// --- Challenge Management Functions ---
async function loadChallengesData() {
    try {
        // Load 'activeChallenges' array for the new system
        const result = await chrome.storage.local.get(['challengesData', 'activeChallenges', 'challengeStats']);
        return {
            challengesData: result.challengesData || {}, // Keep for compatibility if used elsewhere
            activeChallenges: result.activeChallenges || [], // Array of active challenges
            challengeStats: result.challengeStats || {
                totalCompleted: 0,
                totalPoints: 0,
                currentStreak: 0,
                longestStreak: 0
            }
        };
    } catch (error) {
        console.error('Error loading challenges data:', error);
        return {
            challengesData: {},
            activeChallenges: [], // Default to empty array
            challengeStats: {
                totalCompleted: 0,
                totalPoints: 0,
                currentStreak: 0,
                longestStreak: 0
            }
        };
    }
}

async function saveChallengesData(challengesData, activeChallenges, challengeStats) {
    try {
        await chrome.storage.local.set({
            challengesData: challengesData, // Keep if used, else remove
            activeChallenges: activeChallenges, // Save the array
            challengeStats: challengeStats
        });
    } catch (error) {
        console.error('Error saving challenges data:', error);
    }
}

async function startChallenge(challengeId, activeChallenges) { // Fixed function with better validation
    const challengeDefinition = ISLAMIC_CHALLENGES.find(c => c.id === challengeId);
    if (!challengeDefinition) {
        console.error("Challenge definition not found for ID:", challengeId);
        throw new Error("Challenge definition not found.");
    }

    const MAX_ACTIVE_CHALLENGES = 3;
    if (activeChallenges.length >= MAX_ACTIVE_CHALLENGES) {
        console.log("Max active challenges reached.");
        throw new Error(`You can only have ${MAX_ACTIVE_CHALLENGES} active challenges at a time.`);
    }

    // Check if challenge is already active
    if (activeChallenges.some(c => c.id === challengeId)) {
        console.log("Challenge already active.");
        throw new Error("This challenge is already active.");
    }

    // Check if challenge was completed today (prevent starting same challenge again on same day)
    const today = new Date().toISOString().split('T')[0];
    const existingChallenge = activeChallenges.find(c => c.id === challengeId);
    if (existingChallenge && existingChallenge.completedDays.includes(today)) {
        throw new Error("You cannot start a challenge you've already worked on today. Try again tomorrow!");
    }

    const newActiveChallenge = {
        ...challengeDefinition, // Spread static details
        startDate: today,
        completedDays: [],
        isActive: true
    };
    
    activeChallenges.push(newActiveChallenge);
    console.log("Challenge started:", challengeDefinition.title);
    return activeChallenges; // Return the modified array
}

function markChallengeDay(challengeObject, date = null) { // Enhanced with validation
    if (!challengeObject) return null;

    const today = date || new Date().toISOString().split('T')[0];

    // Prevent duplicate day marking
    if (challengeObject.completedDays.includes(today)) {
        console.warn("Day already marked as complete:", today, "for challenge:", challengeObject.id);
        return challengeObject; // Return unchanged
    }

    // Add today to completed days
    challengeObject.completedDays.push(today);
    challengeObject.completedDays.sort(); // Keep chronological order

    // Check if challenge is completed
    if (challengeObject.completedDays.length >= challengeObject.duration) {
        challengeObject.isActive = false;
        challengeObject.completedDate = today;
        console.log("Challenge completed:", challengeObject.title);
    }

    return challengeObject;
}

function getChallengeProgress(challenge) {
    if (!challenge) return { progress: 0, progressText: '0/0 days' };

    const completed = challenge.completedDays.length;
    const total = challenge.duration;
    const progress = completed / total;

    return {
        progress: progress,
        progressText: `${completed}/${total} days`
    };
}

// --- Update Challenges Tab ---
async function updateChallengesTab() {
    const data = await loadChallengesData(); // This now fetches { activeChallenges, challengeStats, ... }
    const { activeChallenges, challengeStats } = data;

    const currentChallengeSection = document.getElementById('current-challenge-section');
    const currentChallengeHeader = document.getElementById('currentChallengeHeader');

    if (!currentChallengeSection || !currentChallengeHeader) {
        console.error("Challenge section elements not found in HTML for update.");
        return;
    }
    
    currentChallengeSection.innerHTML = ''; // Clear previous active challenges, but keep header
    currentChallengeSection.appendChild(currentChallengeHeader); // Re-add header

    // Filter out completed challenges from activeChallenges and clean up
    const activeOnlyChallenges = activeChallenges.filter(c => c.isActive);
    const completedChallenges = activeChallenges.filter(c => !c.isActive);
    
    // If there are completed challenges, remove them from activeChallenges
    if (completedChallenges.length > 0) {
        data.activeChallenges = activeOnlyChallenges;
        await saveChallengesData(data.challengesData, data.activeChallenges, data.challengeStats);
    }

    if (!activeOnlyChallenges || activeOnlyChallenges.length === 0) {
        currentChallengeHeader.textContent = 'No Active Challenges';
        const noChallengeMessage = document.createElement('p');
        noChallengeMessage.textContent = 'Start a new challenge from the list below.';
        noChallengeMessage.className = 'info-text'; // Optional: for styling
        currentChallengeSection.appendChild(noChallengeMessage);
    } else {
        currentChallengeHeader.textContent = `Active Challenges (${activeOnlyChallenges.length}/3)`;
        
        activeOnlyChallenges.forEach(challenge => {
            const progress = getChallengeProgress(challenge); // Use the existing helper
            const today = new Date().toISOString().split('T')[0];
            const isTodayCompleted = challenge.completedDays.includes(today);
            const checkboxId = `markComplete_${challenge.id}`;

            const card = document.createElement('div');
            card.className = `challenge-card active-challenge-item ${challenge.difficulty?.toLowerCase() || 'medium'}${isTodayCompleted ? ' completed-today' : ''}`;
            card.dataset.challengeId = challenge.id;

            // Calculate remaining days
            const remainingDays = challenge.duration - challenge.completedDays.length;
            const daysText = remainingDays === 1 ? 'day' : 'days';

            card.innerHTML = `
                <h4 id="currentChallengeTitle_${challenge.id}">${challenge.title}</h4>
                <p id="currentChallengeDescription_${challenge.id}" class="challenge-description">${challenge.description}</p>
                <div class="challenge-meta">
                    <span class="challenge-category">${challenge.category}</span>
                    <span class="challenge-remaining">${remainingDays} ${daysText} remaining</span>
                </div>
                <div class="challenge-progress-container">
                    <div class="progress-bar-container">
                        <div id="currentChallengeProgressBar_${challenge.id}" class="progress-bar${isTodayCompleted ? ' has-completed-today' : ''}" style="width: ${progress.progress * 100}%;"></div>
                    </div>
                    <span id="currentChallengeProgressText_${challenge.id}" class="progress-text">${progress.progressText}</span>
                </div>
                <div class="challenge-actions">
                    <label class="challenge-checkbox-container">
                        <input type="checkbox" id="${checkboxId}" class="challenge-checkbox mark-day-checkbox" 
                               data-challenge-id="${challenge.id}" ${isTodayCompleted ? 'checked disabled' : ''}>
                        <span class="checkmark"></span>
                        <span id="markCompleteText_${challenge.id}">
                            ${isTodayCompleted ? '✅ Today completed' : '☐ Mark today as complete'}
                        </span>
                    </label>
                </div>
                ${isTodayCompleted ? '<div class="challenge-success-feedback">Great job today! 🎉</div>' : ''}
            `;
            currentChallengeSection.appendChild(card);
        });
    }

    // Update available challenges list
    const challengesList = document.getElementById('challengesList');
    if (challengesList) {
        challengesList.innerHTML = '';
        const activeChallengeIds = activeOnlyChallenges.map(ac => ac.id);
        const today = new Date().toISOString().split('T')[0];

        ISLAMIC_CHALLENGES.forEach(challengeDef => {
            if (activeChallengeIds.includes(challengeDef.id)) {
                return; // Skip if already active
            }

            // Check if this challenge was completed today (prevent re-starting same day)
            const wasCompletedToday = completedChallenges.some(c => 
                c.id === challengeDef.id && c.completedDays.includes(today)
            );

            const challengeElement = document.createElement('div');
            challengeElement.className = 'challenge-card';
            challengeElement.innerHTML = `
                <h4>${challengeDef.title}</h4>
                <p class="challenge-description">${challengeDef.description}</p>
                <div class="challenge-meta">
                    <span class="challenge-difficulty ${challengeDef.difficulty?.toLowerCase() || 'medium'}">${challengeDef.difficulty || 'Medium'}</span>
                    <span class="challenge-duration">${challengeDef.duration} days</span>
                    <span class="challenge-points">${challengeDef.points} points</span>
                </div>
                <button class="btn-primary start-challenge-btn${wasCompletedToday ? ' completed-today' : ''}" data-challenge-id="${challengeDef.id}" 
                        ${wasCompletedToday ? 'disabled title="You completed this challenge today. Try again tomorrow!"' : ''}>
                    ${wasCompletedToday ? 'Completed Today' : 'Start Challenge'}
                </button>
            `;

            challengesList.appendChild(challengeElement);
        });
    }

    // Update challenge statistics with animation
    updateChallengeStatsWithAnimation(challengeStats);
}

async function handleStartChallengeRequest(challengeId) {
    try {
        let data = await loadChallengesData();
        // Pass the current list of active challenges to startChallenge
        const updatedActiveChallenges = await startChallenge(challengeId, data.activeChallenges);

        await saveChallengesData(data.challengesData, updatedActiveChallenges, data.challengeStats);
        showGlobalStatusMessage("Challenge started!", "success");
    } catch (error) {
        console.error("Error starting new challenge:", error.message);
        showGlobalStatusMessage(error.message, "error"); // Show user-friendly error
    }
    // Refresh the challenges tab UI
    updateChallengesTab();
}

async function markTodayComplete(challengeId) { // Fixed function - takes challengeId
    let data = await loadChallengesData();
    const today = new Date().toISOString().split('T')[0];

    const challengeIndex = data.activeChallenges.findIndex(c => c.id === challengeId && c.isActive);
    if (challengeIndex === -1) {
        console.warn("markTodayComplete: Active challenge not found for ID:", challengeId);
        showGlobalStatusMessage("Could not find this active challenge to mark complete.", "error");
        updateChallengesTab(); // Refresh UI to reflect any inconsistency
        return;
    }

    // Get a reference to the challenge object in the array
    let challengeToUpdate = data.activeChallenges[challengeIndex];

    // Check if today is already completed - prevent double completion
    if (challengeToUpdate.completedDays.includes(today)) {
        console.warn("markTodayComplete: Today already marked complete for challenge:", challengeId);
        showGlobalStatusMessage("Today is already marked as complete for this challenge.", "warning");
        updateChallengesTab();
        return;
    }

    // markChallengeDay now directly modifies the challenge object's completedDays and isActive status
    markChallengeDay(challengeToUpdate);

    // If challenge is now completed (isActive became false inside markChallengeDay)
    if (!challengeToUpdate.isActive && challengeToUpdate.completedDate) {
        data.challengeStats.totalCompleted = (data.challengeStats.totalCompleted || 0) + 1;
        data.challengeStats.totalPoints = (data.challengeStats.totalPoints || 0) + challengeToUpdate.points;
        data.challengeStats.currentStreak = (data.challengeStats.currentStreak || 0) + 1;

        if (data.challengeStats.currentStreak > (data.challengeStats.longestStreak || 0)) {
            data.challengeStats.longestStreak = data.challengeStats.currentStreak;
        }

        // Update userStats for badge eligibility - include prayer challenge tracking
        const userStatsUpdates = {
            challengesCompleted: data.challengeStats.totalCompleted,
            totalPoints: data.challengeStats.totalPoints
        };

        // Check if this was a prayer challenge for special badge tracking
        if (challengeToUpdate.category === 'Prayer') {
            const { userStats: currentLocalUserStatsForPrayer } = await chrome.storage.local.get('userStats');
            userStatsUpdates.prayerChallengesCompleted = ((currentLocalUserStatsForPrayer && currentLocalUserStatsForPrayer.prayerChallengesCompleted) || 0) + 1;
        }

        await updateUserStatsInStorage(userStatsUpdates);
        
        // Add celebration effect for completed challenge
        const completedCard = document.querySelector(`[data-challenge-id="${challenge.id}"]`);
        if (completedCard) {
            completedCard.classList.add('celebration');
            setTimeout(() => {
                completedCard.classList.remove('celebration');
            }, 600);
        }
        
        showGlobalStatusMessage('🎉 Challenge "' + challengeToUpdate.title + '" completed! +' + challengeToUpdate.points + ' points!', "success", 5000);
    } else {
        showGlobalStatusMessage('✅ Progress marked for "' + challengeToUpdate.title + '"!', "info");
    }

    // Save the potentially modified activeChallenges array and updated challengeStats
    await saveChallengesData(data.challengesData, data.activeChallenges, data.challengeStats);
    updateChallengesTab(); // This will re-render based on the latest stats
}

// Function to animate stat updates with visual feedback
function animateStatUpdate(elementId, newValue, isIncrement = true) {
    const element = document.getElementById(elementId);
    if (!element) return;
    
    const oldValue = parseInt(element.textContent) || 0;
    
    // Add visual feedback for increment
    if (isIncrement && newValue > oldValue) {
        element.style.transform = 'scale(1.2)';
        element.style.color = '#28a745';
        element.style.transition = 'all 0.3s ease';
        
        // Animate the number change
        let current = oldValue;
        const increment = (newValue - oldValue) / 10;
        const interval = setInterval(() => {
            current += increment;
            if (current >= newValue) {
                current = newValue;
                clearInterval(interval);
            }
            element.textContent = Math.round(current);
        }, 30);
        
        setTimeout(() => {
            element.style.transform = 'scale(1)';
            element.style.color = '';
        }, 500);
    } else {
        element.textContent = newValue;
    }
}

// Enhanced challenge statistics update with animations
function updateChallengeStatsWithAnimation(challengeStats) {
    animateStatUpdate('totalCompletedChallenges', challengeStats.totalCompleted || 0, true);
    animateStatUpdate('currentStreak', challengeStats.currentStreak || 0, true);
    animateStatUpdate('challengePoints', challengeStats.totalPoints || 0, true);
}

// --- Welcome Tab Setup Functions ---
function setupWelcomeListeners() {
    // Setup welcome tab navigation
    const welcomeTabButtons = document.querySelectorAll('#welcomeTabHeaders .tab-button');
    welcomeTabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTab = button.getAttribute('data-tab');
            showWelcomeTab(targetTab);
        });
    });

    // Setup welcome form handlers
    setupWelcomeFormHandlers();
}

function showWelcomeTab(tabName) {
    // Hide all welcome tab contents
    const welcomeTabContents = document.querySelectorAll('[id*="welcome-"][id*="-tab-content"]');
    welcomeTabContents.forEach(content => {
        content.style.display = 'none';
        content.classList.remove('active');
    });

    // Remove active class from all welcome tab buttons
    const welcomeTabButtons = document.querySelectorAll('#welcomeTabHeaders .tab-button');
    welcomeTabButtons.forEach(btn => btn.classList.remove('active'));

    // Show selected tab
    const selectedTab = document.getElementById(`${tabName}-tab-content`);
    const selectedButton = document.querySelector(`#welcomeTabHeaders [data-tab="${tabName}"]`);

    if (selectedTab) {
        selectedTab.style.display = 'block';
        selectedTab.classList.add('active');
    }
    if (selectedButton) {
        selectedButton.classList.add('active');
    }
}

function setupWelcomeFormHandlers() {
    const acceptTermsCheckbox = document.getElementById('welcomeAcceptTerms');
    const agreeButton = document.getElementById('welcomeAgreeButton');
    const disagreeButton = document.getElementById('welcomeDisagreeButton');
    const languageSelect = document.getElementById('welcomeLanguageSelect');
    const enableStrictCheckbox = document.getElementById('welcomeEnableStrictProtection');
    const enableIncognitoCheckbox = document.getElementById('welcomeEnableIncognito');
    const statusMessageDiv = document.getElementById('welcomeStatusMessage');

    // Update agree button state based on checkbox
    function updateAgreeButtonState() {
        if (agreeButton && acceptTermsCheckbox) {
            agreeButton.disabled = !acceptTermsCheckbox.checked;
        }
    }

    if (acceptTermsCheckbox) {
        acceptTermsCheckbox.addEventListener('change', updateAgreeButtonState);
    }

    // Handle agree button click
    if (agreeButton) {
        agreeButton.addEventListener('click', async () => {
            if (!acceptTermsCheckbox?.checked) {
                if (statusMessageDiv) {
                    statusMessageDiv.textContent = 'Please agree to the terms to continue.';
                    statusMessageDiv.className = 'status-message error';
                }
                return;
            }

            if (statusMessageDiv) {
                statusMessageDiv.textContent = 'Saving preferences...';
                statusMessageDiv.className = 'status-message';
            }

            const enableStrictByDefault = enableStrictCheckbox?.checked || false;
            const selectedLanguage = languageSelect?.value || 'en';
            const enableIncognito = enableIncognitoCheckbox?.checked || false;

            try {
                // Save terms acceptance
                await chrome.storage.local.set({ 'alHududTermsAccepted': true });
                
                // Save other settings
                await chrome.storage.sync.set({
                    isEnabled: false, // Start disabled by default
                    quizNeededToDisable: true,
                    strictMode: enableStrictByDefault,
                    enableBlur: true,
                    theme: 'modern-light',
                    language: selectedLanguage,
                    userEnabledIncognito: enableIncognito
                });

                if (statusMessageDiv) {
                    statusMessageDiv.textContent = 'Setup complete! Welcome to Al-Hudud Companion.';
                    statusMessageDiv.className = 'status-message success';
                }

                // Switch to main mode after a delay
                setTimeout(async () => {
                    switchToMainMode();
                    // Reinitialize main popup after terms acceptance
                    // await loadInitialState();
                    // setupTabNavigation();
                    // setupEventListeners();
                    // loadRandomReminder();
                }, 1500);

            } catch (error) {
                console.error('Error saving welcome settings:', error);
                if (statusMessageDiv) {
                    statusMessageDiv.textContent = 'Error saving settings. Please try again.';
                    statusMessageDiv.className = 'status-message error';
                }
            }
        });
    }

    // Handle disagree button click
    if (disagreeButton) {
        disagreeButton.addEventListener('click', async () => {
            try {
                await chrome.storage.sync.set({
                    isEnabled: false,
                    strictMode: false,
                    quizNeededToDisable: true
                });

                if (statusMessageDiv) {
                    statusMessageDiv.textContent = 'You have disagreed with the terms. Protection will remain disabled until terms are agreed to.';
                    statusMessageDiv.className = 'status-message error';
                }
            } catch (error) {
                console.error('Error saving disagree settings:', error);
            }
        });
    }

    // Setup language selector
    if (languageSelect) {
        languageSelect.addEventListener('change', () => {
            const newLanguage = languageSelect.value;
            
            // Save language preference
            chrome.storage.sync.set({ preferredLanguage: newLanguage });
            
            // Update current language
            currentPreferredLanguage = newLanguage;
            
            // Apply translations
            if (window.AlHududLocalization) {
                window.AlHududLocalization.applyTranslations(newLanguage);
            }
        });
    }

    // Initialize incognito status check
    if (enableIncognitoCheckbox) {
        checkIncognitoStatusOriginal();
    }

    // Initial button state
    updateAgreeButtonState();
}

function checkIncognitoStatusOriginal() {
    const enableIncognitoCheckbox = document.getElementById('welcomeEnableIncognito');
    const incognitoStatusDiv = document.getElementById('welcomeIncognitoStatusMessage');
    
    if (!enableIncognitoCheckbox || !incognitoStatusDiv) return;

    if (chrome?.extension?.isAllowedIncognitoAccess) {
        chrome.extension.isAllowedIncognitoAccess((isAllowed) => {
            if (isAllowed) {
                enableIncognitoCheckbox.checked = true;
                incognitoStatusDiv.textContent = 'Incognito access is active.';
                incognitoStatusDiv.className = 'status-message success';
            }
        });

        enableIncognitoCheckbox.addEventListener('change', () => {
            if (enableIncognitoCheckbox.checked) {
                chrome.extension.isAllowedIncognitoAccess((isAllowed) => {
                    if (isAllowed) {
                        incognitoStatusDiv.textContent = 'Incognito access is already enabled.';
                        incognitoStatusDiv.className = 'status-message success';
                    } else {
                        incognitoStatusDiv.textContent = "Please enable 'Allow in Incognito' in extension settings and return here.";
                        incognitoStatusDiv.className = 'status-message warning';
                        
                        // Open extension settings
                        if (chrome.runtime?.id) {
                            chrome.tabs.create({ url: 'chrome://extensions/?id=' + chrome.runtime.id });
                        }
                    }
                });
            } else {
                incognitoStatusDiv.textContent = 'Incognito access is not requested.';
                incognitoStatusDiv.className = 'status-message';
            }
        });
    } else {
        // Hide incognito option if not supported
        const incognitoContainer = enableIncognitoCheckbox.closest('.checkbox-container');
        if (incognitoContainer) {
            incognitoContainer.style.display = 'none';
        }
    }
}

// Enhanced Welcome Setup Functions - Global scope
window.currentSetupStep = 'step-language';
window.selectedLanguage = 'en';
window.selectedProtectionMode = 'standard';
window.incognitoEnabled = false;

window.nextStep = function(stepId) {
    const currentStep = document.getElementById(window.currentSetupStep);
    if (currentStep) {
        currentStep.classList.remove('active');
    }
    
    const nextStep = document.getElementById(stepId);
    if (nextStep) {
        nextStep.classList.add('active');
        window.currentSetupStep = stepId;
        
        if (stepId === 'step-incognito') {
            checkIncognitoStatus();
        }
    }
}

function setupLanguageSelection() {
    const languageOptions = document.querySelectorAll('.language-option');
    languageOptions.forEach(option => {
        option.addEventListener('click', () => {
            languageOptions.forEach(opt => opt.classList.remove('active'));
            option.classList.add('active');
            window.selectedLanguage = option.getAttribute('data-lang');
            
            const mainLanguageSelect = document.getElementById('languageSelect');
            if (mainLanguageSelect) {
                mainLanguageSelect.value = window.selectedLanguage;
            }
        });
    });
}

function setupStepNavigation() {
    // Handle step continue buttons
    const stepContinueButtons = document.querySelectorAll('.step-continue');
    stepContinueButtons.forEach(button => {
        button.addEventListener('click', () => {
            const nextStepId = button.getAttribute('data-next-step');
            if (nextStepId) {
                window.nextStep(nextStepId);
            }
        });
    });

    // Handle step skip buttons
    const stepSkipButtons = document.querySelectorAll('.step-skip');
    stepSkipButtons.forEach(button => {
        button.addEventListener('click', () => {
            const nextStepId = button.getAttribute('data-next-step');
            if (nextStepId) {
                window.nextStep(nextStepId);
            }
        });
    });
}

function setupProtectionModeSelection() {
    const protectionRadios = document.querySelectorAll('input[name="protectionMode"]');
    protectionRadios.forEach(radio => {
        radio.addEventListener('change', () => {
            if (radio.checked) {
                window.selectedProtectionMode = radio.value;
            }
        });
    });
}

function checkIncognitoStatus() {
    const incognitoStatus = document.getElementById('incognitoStatus');
    const incognitoContinue = document.getElementById('incognitoContinue');
    
    if (incognitoStatus) {
        incognitoStatus.innerHTML = '<span class="status-text">Checking incognito permissions...</span>';
    }
    
    chrome.extension.isAllowedIncognitoAccess((allowed) => {
        if (incognitoStatus) {
            if (allowed) {
                incognitoStatus.className = 'incognito-status enabled';
                incognitoStatus.innerHTML = '<span class="status-text">✅ Incognito mode is enabled!</span>';
                window.incognitoEnabled = true;
                if (incognitoContinue) {
                    incognitoContinue.disabled = false;
                }
            } else {
                incognitoStatus.className = 'incognito-status';
                incognitoStatus.innerHTML = '<span class="status-text">⚠️ Incognito mode is not enabled. Please follow the steps above.</span>';
                window.incognitoEnabled = false;
            }
        }
    });
}

function setupTermsAgreement() {
    const agreeTermsCheckbox = document.getElementById('agreeTerms');
    const completeSetupButton = document.getElementById('completeSetup');
    const viewFullTermsBtn = document.getElementById('viewFullTermsBtn');
    const disagreeBtn = document.getElementById('disagreeBtn');
    const finishSetupBtn = document.getElementById('finishSetupBtn');
    
    if (agreeTermsCheckbox && completeSetupButton) {
        agreeTermsCheckbox.addEventListener('change', () => {
            completeSetupButton.disabled = !agreeTermsCheckbox.checked;
        });
        
        completeSetupButton.addEventListener('click', () => {
            if (agreeTermsCheckbox.checked) {
                completeSetup();
            }
        });
    }

    if (viewFullTermsBtn) {
        viewFullTermsBtn.addEventListener('click', openFullTerms);
    }

    if (disagreeBtn) {
        disagreeBtn.addEventListener('click', disagreedWithTerms);
    }

    if (finishSetupBtn) {
        finishSetupBtn.addEventListener('click', finishSetup);
    }
}

function openFullTerms() {
    const termsTab = document.querySelector('[data-tab="welcome-terms"]');
    if (termsTab) {
        termsTab.click();
    }
}

function disagreedWithTerms() {
    const disagreedMessage = `
        <div class="disagreement-message" style="text-align: center; padding: 20px;">
            <h3 style="color: #f44336; margin-bottom: 16px;">We Respect Your Decision</h3>
            <p style="margin-bottom: 16px;">Al-Hudud Companion requires agreement to our terms to provide protection services.</p>
            <p style="margin-bottom: 20px;">You can review our terms at any time and return when you're ready.</p>
            <button class="btn-primary" id="closeExtensionBtn">Close Extension</button>
        </div>
    `;
    
    const setupSteps = document.querySelector('.setup-steps');
    if (setupSteps) {
        setupSteps.innerHTML = disagreedMessage;
        
        // Add event listener for the new close button
        const closeBtn = document.getElementById('closeExtensionBtn');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                window.close();
            });
        }
    }
}

async function completeSetup() {
    const completeStep = document.getElementById('step-complete');
    
    const currentStep = document.getElementById(window.currentSetupStep);
    if (currentStep) {
        currentStep.style.display = 'none';
    }
    
    if (completeStep) {
        completeStep.style.display = 'block';
    }
    
    try {
        await chrome.storage.local.set({ 'alHududTermsAccepted': true });
        
        await chrome.storage.sync.set({
            isEnabled: true,
            quizNeededToDisable: true,
            strictMode: window.selectedProtectionMode === 'strict',
            enableBlur: true,
            theme: 'modern-light',
            language: window.selectedLanguage,
            userEnabledIncognito: window.incognitoEnabled
        });
        
        console.log('Setup completed successfully');
        
    } catch (error) {
        console.error('Error saving setup preferences:', error);
    }
}

function finishSetup() {
    switchToMainMode();
    setTimeout(() => {
        window.location.reload();
    }, 500);
}

function setupOpenExtensionsButton() {
    const openButton = document.getElementById('openIncognitoSettings');
    if (openButton) {
        openButton.addEventListener('click', () => {
            chrome.tabs.create({ url: 'chrome://extensions/' });
        });
    }
}

function initializeEnhancedWelcomeSetup() {
    setupLanguageSelection();
    setupStepNavigation();
    setupProtectionModeSelection();
    setupTermsAgreement();
    setupOpenExtensionsButton();
    
    const languageStep = document.getElementById('step-language');
    if (languageStep) {
        languageStep.classList.add('active');
    }
    
    setInterval(() => {
        if (window.currentSetupStep === 'step-incognito') {
            checkIncognitoStatus();
        }
    }, 2000);
}


