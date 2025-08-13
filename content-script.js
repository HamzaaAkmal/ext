// This content script runs on the webpage at document_start
// console.info("Al-Hudud Companion Content Script: Injected and running at document_start."); // Changed to info

// Flag to ensure analysis is triggered only once per main page load
// This flag should be reset by the service worker if protection is disabled mid-page-load
let hasInitiatedAnalysis = false;

// --- Add CSS for Overlays to the Head ---
// This ensures styles are applied early
const style = document.createElement('style');
style.textContent = `
/* Style for the scanning overlay */
#al-hudud-scanning-overlay {
    position: fixed;
    top: 0; left: 0; right: 0; bottom: 0;
    background-color: rgba(44, 62, 80, 0.85); /* Dark Blue/Gray, slightly transparent (from theme) */
    color: #f8f9fa; /* Light text */
    font-family: 'Roboto', sans-serif;
    z-index: 10000; /* High z-index */
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    font-size: 1.5em;
    text-align: center;
    pointer-events: none; /* Allow clicks to pass through while scanning */
    transition: opacity 0.3s ease; /* Smooth fade out */
}

#al-hudud-scanning-overlay .spinner {
    border: 4px solid rgba(195, 155, 211, 0.3); /* Light purple transparent border for spinner base */
    border-top: 4px solid #9b59b6; /* Purple spinner top */
    border-radius: 50%;
    width: 40px;
    height: 40px;
    animation: spin 1s linear infinite;
    margin-bottom: 20px;
}

@keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
}

/* Style for the blur overlay */
#al-hudud-blur-overlay {
    position: fixed;
    top: 0; left: 0; right: 0; bottom: 0;
    backdrop-filter: blur(15px); /* Apply blur effect */
    -webkit-backdrop-filter: blur(15px); /* For Safari */
    z-index: 9998; /* Below scanning/blocking/warning overlays */
    pointer-events: none; /* Allow clicks/interactions to pass through */
    transition: opacity 0.3s ease, backdrop-filter 0.3s ease; /* Smooth transition for both opacity and blur */
}

/* Style for the block overlay */
#al-hudud-block-overlay {
    position: fixed;
    top: 0; left: 0; right: 0; bottom: 0;
    background: linear-gradient(to bottom right, #2c3e50, #1a252f); /* Dark gradient from theme */
    color: #f8f9fa; /* Light text */
    font-family: 'Roboto', sans-serif;
    z-index: 10000;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    padding: 30px;
    text-align: center;
    overflow-y: auto;
    animation: fadeIn 0.5s ease;
}

@keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
}

#al-hudud-block-overlay .content-box {
    max-width: 600px;
    background-color: #343a40; /* Dark Gray card background */
    padding: 40px;
    border-radius: 12px;
    box-shadow: 0 8px 20px rgba(0,0,0,0.25);
    border: 1px solid #495057; /* Lighter gray border */
}

#al-hudud-block-overlay h2 {
    font-family: 'Poppins', sans-serif;
    color: #c39bd3; /* Light Purple heading */
    margin-top: 0;
    font-weight: 700;
    font-size: 2em;
}

#al-hudud-block-overlay p {
    margin-top: 15px;
    font-size: 1.1em;
    line-height: 1.5;
    color: #f8f9fa; /* Light text */
}

#al-hudud-block-overlay .advice {
    margin-top: 20px;
    font-style: italic;
    color: #b3b3cc; /* Muted purple/gray */
}
#al-hudud-block-overlay .branding {
    margin-top: 30px;
    font-size: 0.9em;
    color: #b3b3cc; /* Muted purple/gray */
}


#al-hudud-block-overlay button {
    margin-top: 30px;
    padding: 12px 25px;
    background-color: #9b59b6; /* Purple */
    color: #ffffff; /* White text */
    border: none;
    border-radius: 6px;
    cursor: pointer;
    font-size: 1.1em;
    font-weight: 500;
    transition: background-color 0.3s ease, transform 0.1s ease;
}
#al-hudud-block-overlay button:hover {
    background-color: #8e44ad; /* Darker purple */
}
#al-hudud-block-overlay button:active {
    transform: scale(0.98);
}


/* Style for the warning overlay */
#al-hudud-intervention {
    position: fixed;
    top: 20px;
    right: 20px;
    width: 350px;
    padding: 20px;
    background-color: #343a40; /* Dark Gray card background */
    color: #f8f9fa;    /* Light text */
    border: 1px solid #495057; /* Lighter gray border */
    border-left: 5px solid #9b59b6; /* Purple accent border */
    border-radius: 10px;
    z-index: 9999;
    box-shadow: 0 5px 15px rgba(0,0,0,0.25);
    font-family: 'Roboto', sans-serif;
    font-size: 0.95em;
    line-height: 1.5;
    opacity: 0.98;
    animation: slideInRight 0.5s ease-out;
}

@keyframes slideInRight {
    from { right: -400px; opacity: 0; }
    to { right: 20px; opacity: 0.98; }
}


#al-hudud-intervention .header {
    font-weight: bold;
    margin-bottom: 8px;
    display: flex;
    align-items: center;
    color: #c39bd3; /* Light Purple heading */
}

#al-hudud-intervention .header svg {
    margin-right: 8px;
    fill: #c39bd3; /* Light purple for SVG icon */
}

#al-hudud-intervention p {
    margin: 0 0 12px 0;
    color: #f8f9fa; /* Light text */
}

#al-hudud-intervention .advice {
    margin: 0 0 12px 0;
    font-style: italic;
    color: #b3b3cc; /* Muted purple/gray */
}

#al-hudud-intervention .dismiss-button {
    text-align: right;
}
#al-hudud-intervention button {
    background: none;
    border: none;
    color: #c39bd3; /* Light Purple for dismiss button */
    text-decoration: underline;
    cursor: pointer;
    font-size: 0.9em;
    padding: 0;
    transition: color 0.3s ease;
}
#al-hudud-intervention button:hover {
    color: #9b59b6; /* Purple on hover */
}


/* Style for temporary notifications */
.al-hudud-notification {
    position: fixed;
    top: 15px;
    right: 15px;
    width: 300px;
    padding: 12px;
    background-color: #343a40; /* Dark Gray card background */
    color: #f8f9fa; /* Light text */
    border: 1px solid #495057; /* Lighter gray border */
    border-left: 5px solid #3498db; /* Blue accent for info notifications */
    border-radius: 8px;
    z-index: 10001;
    box-shadow: 0 4px 8px rgba(0,0,0,0.25);
    font-family: 'Roboto', sans-serif;
    font-size: 0.9em;
    opacity: 0.98;
    cursor: pointer;
    transition: opacity 0.3s ease, transform 0.3s ease;
}
.al-hudud-notification:hover {
    opacity: 1;
    transform: translateY(-2px);
}

/* Style for the initial analysis blur overlay */
#al-hudud-initial-analysis-blur-overlay {
    position: fixed;
    top: 0; left: 0; right: 0; bottom: 0;
    backdrop-filter: blur(5px); /* Less intense blur */
    -webkit-backdrop-filter: blur(5px);
    z-index: 9997; /* High, but below other critical overlays */
    pointer-events: none;
    display: flex; /* For centering text if added */
    justify-content: center;
    align-items: flex-end; /* Position text at the bottom */
    transition: opacity 0.3s ease; /* For smooth fade-out */
    opacity: 1; /* Start visible */
}
#al-hudud-initial-analysis-blur-overlay .analysis-text {
    padding: 10px 20px;
    background-color: rgba(0, 0, 0, 0.5);
    color: white;
    font-family: 'Roboto', sans-serif;
    font-size: 0.9em;
    border-radius: 5px;
    margin-bottom: 30px; /* Space from bottom */
}
`;

// Append the style element to the head immediately
(document.head || document.documentElement).appendChild(style);

// --- Overlay Management Functions ---

// Remove all specific overlays
function removeExistingOverlays() {
    document.getElementById('al-hudud-scanning-overlay')?.remove();
    document.getElementById('al-hudud-block-overlay')?.remove();
    document.getElementById('al-hudud-intervention')?.remove();
    document.getElementById('al-hudud-loading-overlay')?.remove(); // Also remove loading overlay
    removeInitialAnalysisBlur(); // Also remove initial analysis blur
     // Note: Notifications have their own auto-remove/click-remove logic
}

// --- Initial Analysis Blur Overlay Functions ---
function showInitialAnalysisBlur() {
    if (document.getElementById('al-hudud-initial-analysis-blur-overlay')) {
        return; // Already showing
    }
    const initialBlurOverlay = document.createElement('div');
    initialBlurOverlay.id = 'al-hudud-initial-analysis-blur-overlay';
    // Optional: Add text if desired, styled by the CSS above
    // initialBlurOverlay.innerHTML = '<div class="analysis-text">Analyzing content...</div>';

    (document.body || document.documentElement).appendChild(initialBlurOverlay);
    // console.info("Content Script: Showing initial analysis blur."); // Changed to info

    setTimeout(() => {
        removeInitialAnalysisBlur();
    }, 1200); // Reduced from 1500ms to 1200ms for faster user experience
}

function removeInitialAnalysisBlur() {
    const initialBlurOverlay = document.getElementById('al-hudud-initial-analysis-blur-overlay');
    if (initialBlurOverlay) {
        initialBlurOverlay.style.opacity = '0';
        initialBlurOverlay.addEventListener('transitionend', () => {
            initialBlurOverlay.remove();
            // console.info("Content Script: Initial analysis blur removed."); // Changed to info
        }, { once: true });
        // Fallback removal
        setTimeout(() => {
            if (initialBlurOverlay && initialBlurOverlay.parentElement) {
                initialBlurOverlay.remove();
            }
        }, 350);
    }
}


// --- Loading Overlay ---
// Removed the blue "security layer" overlay completely
function showLoadingOverlay(duration = 1200) { // Reduced from 3000ms to 1200ms
    // Remove any existing loading overlay first
    document.getElementById('al-hudud-loading-overlay')?.remove();

    // No longer creating the blue security layer overlay
    // Instead, we'll just use the blur overlay which is applied separately
}


// Apply the blur effect overlay (Core logic for creating the blur div)
function _createAndApplyBlurOverlay() {
    let blurOverlay = document.getElementById('al-hudud-blur-overlay');
    if (!blurOverlay) {
        blurOverlay = document.createElement('div');
        blurOverlay.id = 'al-hudud-blur-overlay';
        // Styles are in the injected CSS (backdrop-filter, z-index, etc.)
        // Make it initially transparent for fade-in if desired, or rely on CSS transition
        blurOverlay.style.opacity = '0'; // Start transparent
        document.documentElement.appendChild(blurOverlay);
        // Trigger reflow to ensure transition applies
        void blurOverlay.offsetWidth;
        blurOverlay.style.opacity = '1'; // Fade in
        // console.info("Content Script: Applied blur overlay."); // Changed to info
    } else {
        blurOverlay.style.opacity = '1'; // Ensure it's visible if already exists
    }
}

// Remove the blur effect overlay
function removeBlurOverlay() {
     const blurOverlay = document.getElementById('al-hudud-blur-overlay');
    if (blurOverlay) {
        blurOverlay.style.opacity = '0'; // Fade out
        // Optional: Add fade out transition before removing for backdrop-filter if it was animated
        // For opacity, the CSS transition on #al-hudud-blur-overlay might need to be opacity based
        // For now, direct removal after opacity transition.
        // The existing CSS has: transition: backdrop-filter 0.3s ease;
        // To make opacity transition work, add to CSS: transition: opacity 0.3s ease, backdrop-filter 0.3s ease;
        // For simplicity, we'll rely on opacity for fade-out and then remove.
         blurOverlay.addEventListener('transitionend', () => {
             if (blurOverlay) blurOverlay.remove();
             // console.info("Content Script: Blur overlay removed after fade out."); // Changed to info
         }, { once: true });
        // Fallback removal if transitionend doesn't fire (e.g., element detached)
        setTimeout(() => {
            if (blurOverlay && blurOverlay.parentElement) {
                blurOverlay.remove();
            }
        }, 350); // Slightly longer than transition
    }
}

// --- Function to check extension status and then apply blur ---
function checkExtensionStatusAndApplyBlur() {
    // console.info("Content Script: Checking extension status before applying blur..."); // Changed to info
    if (browser && browser.runtime && browser.runtime.sendMessage) {
        browser.runtime.sendMessage({ action: "getExtensionStatus" })
            .then(response => {
                if (browser.runtime.lastError) {
                    console.warn("Content Script: Error checking extension status (lastError):", browser.runtime.lastError.message);
                    removeBlurOverlay(); // Cleanup
                    removeExistingOverlays();
                    return;
                }

                if (response && response.isEnabled && response.isServiceWorkerActive) {
                    // console.info("Content Script: Extension is enabled and service worker active. Proceeding with blur."); // Changed to info
                    // No longer showing the blue security layer
                    _createAndApplyBlurOverlay(); // Apply the blur directly
                } else {
                    console.warn("Content Script: Extension disabled or service worker inactive. Aborting blur.");
                    removeBlurOverlay();
                    removeExistingOverlays(); // Ensure all overlays are gone
                }
            })
            .catch(error => {
                console.warn("Content Script: Failed to get extension status or service worker inactive:", error.message);
                removeBlurOverlay(); // Cleanup
                removeExistingOverlays();
            });
    } else {
        console.warn("Content Script: Cannot check extension status, runtime API not available. Aborting blur.");
        removeBlurOverlay();
        removeExistingOverlays();
    }
}


// Show the initial "Scanning..." overlay
function showScanningOverlay() {
     // Only show if not already blocking or redirecting (though service worker should prevent this)
     // Also check if document.body exists or wait for it
     if (!document.getElementById('al-hudud-block-overlay') && !document.getElementById('al-hudud-scanning-overlay')) {
        const scanningOverlay = document.createElement('div');
        scanningOverlay.id = 'al-hudud-scanning-overlay';
        scanningOverlay.innerHTML = `
            <div class="spinner"></div>
            <div>Scanning content...</div>
        `;
        // Append when body is available or to documentElement if not
        if (document.body) {
            document.body.appendChild(scanningOverlay);
        } else {
            document.documentElement.appendChild(scanningOverlay);
        }

         // console.info("Content Script: Showing scanning overlay."); // Changed to info
     }
}

function hideScanningOverlay() {
    const scanningOverlay = document.getElementById('al-hudud-scanning-overlay');
    if (scanningOverlay) {
        scanningOverlay.style.opacity = '0';
        scanningOverlay.addEventListener('transitionend', () => {
            if (scanningOverlay) scanningOverlay.remove();
        }, { once: true });
        // console.info("Content Script: Hiding scanning overlay."); // Changed to info
    }
}


// --- Function to show temporary notifications (e.g., for errors from SW) ---
function showNotification(message) {
    // Prevent showing undefined or empty messages
    if (!message || message === 'undefined' || message === undefined) return;

    // Filter out raw server errors and replace with friendly message
    if (typeof message === 'string' && (message.toLowerCase().includes('error') || message.toLowerCase().includes('server'))) {
        message = 'Something went wrong. Please try again later. If the issue persists, contact support. JazakAllah khair!';
    }

    // Avoid showing too many notifications at once
    if (document.querySelectorAll('.al-hudud-notification').length >= 3) {
        return;
    }

    const notificationDiv = document.createElement('div');
    notificationDiv.className = 'al-hudud-notification';
    notificationDiv.innerHTML = `<strong>Al-Hudud Companion:</strong> ${message}`;
    (document.body || document.documentElement).appendChild(notificationDiv);

    notificationDiv.addEventListener('click', () => {
        notificationDiv.style.opacity = '0';
        notificationDiv.addEventListener('transitionend', () => {
            if (notificationDiv) notificationDiv.remove();
        }, { once: true });
    });

    setTimeout(() => {
        if(notificationDiv && notificationDiv.style && notificationDiv.parentNode) {
            notificationDiv.style.opacity = '0';
            notificationDiv.addEventListener('transitionend', () => {
                if (notificationDiv) notificationDiv.remove();
            }, { once: true });
        }
    }, 6000);
}


// Function to initiate analysis AFTER a small delay to let DOM build a bit
// But crucially, this is called from document_start, meaning it runs early.
function initiateAnalysis() {
    // Crucial check: Only run if this is the main frame and analysis hasn't started for this load
    // The Service Worker is primarily responsible for filtering, so analysis is usually
    // only needed once per main page load to classify content *after* the service worker
    // has allowed the initial request through (or if the SW is disabled for this page).
    if (window.self !== window.top || hasInitiatedAnalysis) {
        // console.info("Content Script: Not initiating analysis in iframe or already initiated for main frame."); // Changed to info
        return;
    }

    hasInitiatedAnalysis = true; // Set flag

    // Send message to SW to check status BEFORE showing initial blur
    if (browser && browser.runtime && browser.runtime.sendMessage) {
        browser.runtime.sendMessage({ action: "getExtensionStatus" })
            .then(response => {
                if (browser.runtime.lastError) {
                    // Don't show initial blur if SW is not responsive
                    return;
                }
                // Only show initial blur if explicitly enabled (default OFF)
                browser.storage.sync.get(['initialBlurDisabled'], (settings) => {
                    if (browser.runtime.lastError) {
                        // Don't show initial blur on error
                        return;
                    }
                    if (settings.initialBlurDisabled !== false) {
                        // Initial blur is OFF by default
                        return;
                    }
                    showInitialAnalysisBlur();
                });
            })
            .catch(e => {
                // Don't show initial blur on error
            });
    }

    // Use a small delay even at document_start to allow minimal parsing/rendering
    // This helps in cases where document_start is *very* early before any DOM is ready.
    // However, the main DOM content will likely be ready later (DOMContentLoaded/load).
    // We will primarily analyze the *initial* content available early.
    setTimeout(() => {
        // console.info("Content Script: Starting content extraction..."); // Changed to info

        // --- Extract Content ---
        // Extract text from body or documentElement if body isn't ready
        // Using textContent directly on documentElement is fastest early on.
        const bodyOrDoc = document.body || document.documentElement;
        let textContent = '';
        if (bodyOrDoc) {
             // Create a temporary clone to remove scripts/styles before extracting text
             // This can still be racey at document_start, but better than nothing.
            const tempClone = bodyOrDoc.cloneNode(true);
             // Remove script and style elements from the clone before extracting text
            tempClone.querySelectorAll('script, style, noscript').forEach(el => el.remove());
            // Also remove elements that might skew results or are irrelevant for text analysis
            tempClone.querySelectorAll('svg, iframe, canvas, audio, video').forEach(el => el.remove());
            textContent = tempClone.innerText || '';
             // Clean up the temporary clone
            tempClone.remove();
        }

        // Limit text content to a reasonable size for the AI API
        const limitedTextContent = textContent.substring(0, 6000); // Increased limit slightly

        // --- Extract Image URLs (Improved for document_start) ---
        const imageUrls = [];
        // Select images from the current document.
        // At document_start, img elements might exist but not be fully loaded or measured.
        // Iterate through the NodeList safely
        const images = document.querySelectorAll('img');
        for (let i = 0; i < images.length; i++) {
            if (imageUrls.length >= 10) {
                 // Stop processing images once we have 10 valid URLs
                 // console.info(`Content Script: Reached image URL limit (${imageUrls.length}), stopping collection.`); // Changed to info
                 break;
            }

            const img = images[i];
            let url = null;

            try {
                // Access img.src, which should resolve to the absolute URL by this point,
                // but handle potential errors or invalid states gracefully.
                if (img.src && typeof img.src === 'string' && img.src !== window.location.href) {
                    // Add an extra check: ignore if the src is the same as the current page URL (can happen weirdly)
                     url = img.src;
                }
            } catch (e) {
                // Catch potential errors when accessing img.src (unlikely but defensive)
                console.warn("Content Script: Error accessing img.src for an element:", e);
                continue; // Skip this element
            }


            // Validate the collected URL more strictly
            if (url) {
                try {
                    // Attempt to parse the URL to validate it and ensure it's absolute HTTP(S)
                    const urlObject = new URL(url); // This will throw if URL is malformed

                    // Check if it's http or https protocol
                    if (urlObject.protocol === 'http:' || urlObject.protocol === 'https:') {
                        // Optional: Add checks for common tiny image patterns if needed
                        // e.g., based on filename or URL structure, though unreliable early.

                        // Add the valid absolute URL
                         imageUrls.push(url);
                         // console.log("Content Script: Collected image URL:", url); // Verbose logging for debugging
                    } else {
                        // console.info(`Content Script: Skipping image URL (unsupported protocol): ${url}`); // Changed to info
                    }
                } catch (e) {
                    // Catch errors thrown by new URL() if the URL string is malformed
                    // console.info(`Content Script: Skipping malformed image URL: ${url}`, e); // Changed to info
                }
            } else {
                // console.info("Content Script: Skipping image element with no valid src."); // Changed to info
            }
        }

        // console.info(`Content Script: Extracted text (first 100 chars): "${limitedTextContent.substring(0, 100)}..."`); // Changed to info
        // console.info(`Content Script: Found ${imageUrls.length} potential image URLs after validation.`); // Changed to info


        // --- Send Content to Service Worker for Analysis ---
        // Send immediately after extraction, even if DOMContentLoaded hasn't fired.
        // Add check for browser.runtime availability
        if (browser && browser.runtime && browser.runtime.sendMessage) {
            browser.runtime.sendMessage({
                action: "analyzeContent",
                data: {
                    textContent: limitedTextContent,
                    imageUrls: imageUrls, // Send the potentially improved array
                    url: window.location.href // Include the page URL
                }
            })
            // --- UPDATED CATCH BLOCK (Same as previous fix) ---
            .catch(e => {
                // Check if the error message specifically indicates the message channel closed
                if (e.message && e.message.includes("message channel closed")) {
                    // This is expected if the user navigates away before analysis completes.
                    // Log it quietly, as it's not a critical error for the user.
                    // console.info("Content Script: Message channel closed before response received (likely due to user navigation)."); // Changed to info, kept for specific debug
                    hideScanningOverlay(); // Still hide the scanning overlay
                    removeBlurOverlay(); // Also remove blur if analysis fails or is interrupted
                } else {
                    // This is a different, possibly genuine error during sending or SW processing.
                    console.error("Content Script: Error sending message to service worker:", e);
                     // Only show notification for main frame on genuine errors
                     if (window.self === window.top) {
                        showNotification("Failed to send content for analysis. Check extension settings/permissions."); // Notify user if SW fails
                        hideScanningOverlay(); // Hide scanning overlay on error
                        removeBlurOverlay(); // Also remove blur on genuine error
                     }
                }
            });
        } else {
             console.error("Content Script: browser.runtime or sendMessage not available for analysis message.");
              // Only show notification for main frame if API not available early
             if (window.self === window.top) {
                 showNotification("Extension communication failed early. Try reloading or check for updates.");
                 hideScanningOverlay();
                 removeBlurOverlay(); // Also remove blur if communication fails early
             }
        }

    }, 100); // Minimal delay (100ms) to let *some* initial DOM structure form at document_start
}


// --- Listen for Actions from Service Worker ---
browser.runtime.onMessage.addListener((request, sender, sendResponse) => {
    // Log messages only if from the same tab and frame
    // if (sender.tab && sender.tab.id === browser.runtime.id) {
    //    if (request.action) console.info(`Content Script: Received action '${request.action}' from service worker. Blur: ${request.blur || false}`); // Changed to info
    // }


    // Clean up previous state immediately before applying new effects
    // Note: Overlays might already be present from a previous check on the same page.
    removeInitialAnalysisBlur(); // Remove initial blur as final decision is here
    removeExistingOverlays(); // Removes other general overlays
    // Blur is also removed by removeExistingOverlays if it includes removeBlurOverlay, or explicitly:
    removeBlurOverlay();
    hideScanningOverlay(); // Ensure scanning overlay is always hidden after SW responds


    // Apply blur FIRST if requested, *before* other actions
    if (request.blur) {
        // applyBlurOverlay(); // Old direct call
        checkExtensionStatusAndApplyBlur(); // New call that includes status check and loading overlay
    }

    // Execute the requested action
    if (request.action === "show_block_overlay") {
        // This action is used when NOT in strict mode, but AI suggests blocking
        showBlockOverlay(request.reason || "Inappropriate content detected.", request.advice);
    } else if (request.action === "warn") {
        // This action is used when NOT in strict mode, and AI suggests warning
        showIntervention(request.reason || "Potentially inappropriate content detected.", request.advice);
    } else if (request.action === "notify_error") { // Changed from "notify" to be specific for errors
         showNotification(request.message); // Assuming showNotification is for general messages/errors
    } else if (request.action === "none") {
         // console.info("Content Script: No action required by SW."); // Changed to info
         // Overlays should already be removed by cleanup calls above
    }
    // Note: The 'redirect' action is handled directly by the service worker (chrome.tabs.update)
    // and doesn't result in a message *to* this content script on the original page.
});

// --- Action Implementation Functions ---

// This function shows the full-page block screen but *does not redirect*
// It's used when strict mode is OFF but the content is severe.
function showBlockOverlay(reason = "Inappropriate content detected.", advice = "") {
    // console.info("Content Script: Executing SHOW_BLOCK_OVERLAY action."); // Changed to info

    // Remove scanning overlay if it's still there (redundant but safe)
    hideScanningOverlay();

    // Create and append the block overlay
    const blockOverlay = document.createElement('div');
    blockOverlay.id = 'al-hudud-block-overlay';
     // Styles are in injected CSS

     blockOverlay.innerHTML = `
        <div class="content-box">
            <h2>Content Blocked</h2>
            <p>${reason}</p>
            ${advice ? `<p class="advice">Reminder: ${advice}</p>` : ''}
            <p style="margin-top: 30px; font-size: 1em; color: #616161;">This content was identified as potentially conflicting with Islamic values or being inappropriate/illegal.</p>
            <button id="goBackButton">Go Back</button>
             <div class="branding">Al-Hudud Companion | By Muslims, for Muslims | Powered by Downlabs</div>
        </div>
    `;

    // Append to body or html
     if (document.body) {
         document.body.appendChild(blockOverlay);
     } else {
         document.documentElement.appendChild(blockOverlay);
     }


    // Add event listener to the button *after* it's added to the DOM
    const goBackButton = document.getElementById('goBackButton');
    if (goBackButton) {
        goBackButton.addEventListener('click', () => {
            window.history.back();
        });
    } else {
        console.warn("Content Script: goBackButton not found after overlay added.");
    }

    // Attempt to stop page loading further resources (best effort at document_start/loading state)
    try {
         if (window.stop) { // Check if window.stop is available
            window.stop();
            // console.info("Content Script: Attempted window.stop()."); // Changed to info
         } else {
             // console.info("Content Script: window.stop() not available."); // Changed to info
         }
    } catch (e) {
        console.warn("Content Script: Failed to execute window.stop():", e);
    }
}


// This function shows the warning message box
function showIntervention(reason = "Content requires caution.", advice = "") {
    // console.info("Content Script: Executing WARN action."); // Changed to info

    // Remove scanning overlay
    hideScanningOverlay();

    // Create and append the intervention overlay
    const interventionDiv = document.createElement('div');
    interventionDiv.id = 'al-hudud-intervention';
    // Styles are in injected CSS

    interventionDiv.innerHTML = `
        <div class="header">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-alert-circle"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
            Al-Hudud Says:
        </div>
        <p>${reason}</p>
        ${advice ? `<p class="advice">${advice}</p>` : ''}
        <div class="dismiss-button">
             <button id="hideIntervention">Dismiss</button>
        </div>
    `;

    // Append to body or html
    if (document.body) {
        document.body.appendChild(interventionDiv);
    } else {
        document.documentElement.appendChild(interventionDiv);
    }


    // Add event listener to the button
    const hideInterventionButton = document.getElementById('hideIntervention');
    if (hideInterventionButton) {
        hideInterventionButton.addEventListener('click', (e) => {
            e.preventDefault();
             interventionDiv.style.opacity = '0'; // Start fade out
             interventionDiv.style.transform = 'translateX(400px)'; // Start slide out
             interventionDiv.addEventListener('transitionend', () => {
                if (interventionDiv) interventionDiv.remove(); // Remove after transition
             }, { once: true });
            removeBlurOverlay(); // Remove blur if dismissed
        });
    } else {
        console.warn("Content Script: hideIntervention button not found after overlay added.");
    }
}


// --- Initial Analysis Trigger ---
// Trigger analysis as soon as the script is injected (document_start).
// This ensures that we attempt analysis before significant content loads,
// especially important for fast-loading harmful content.
// The small delay within initiateAnalysis allows minimal DOM setup.
// console.info("Content Script: Triggering initial analysis attempt..."); // Changed to info
initiateAnalysis();


// --- Cleanup and State Management ---
// Use beforeunload to clean up overlays when the user navigates away.
window.addEventListener('beforeunload', () => {
    // console.info("Content Script: beforeunload event. Cleaning up overlays."); // Changed to info
    removeExistingOverlays();
    removeBlurOverlay();
    // The hasInitiatedAnalysis flag is specific to this script's instance
    // on this page load. It will be reset when the script reinjects on the next page.
});

// Listen for messages from the service worker to explicitly remove overlays
// This is useful if the user disables the extension via the popup/options
// while a page is active and showing an overlay.
browser.runtime.onMessage.addListener((request) => {
    if (request.action === 'removeOverlays') { // This listener is separate from the main one above.
        // console.info("Content Script: Received removeOverlays action from SW."); // Changed to info
        removeExistingOverlays();
        removeBlurOverlay();
        hasInitiatedAnalysis = false; // Reset flag to allow re-analysis if enabled later
    }
});

// Send a message to service worker when the content script is injected.
// The service worker can use this to know a new page load is starting
// and potentially manage state or remove old overlays.
// console.info("Content Script: Sending 'contentScriptInjected' message to SW."); // Changed to info
browser.runtime.sendMessage({ action: "contentScriptInjected", url: window.location.href, isMainFrame: window.self === window.top }).catch(e => console.warn("Error sending injected message:", e));

