// Al-Hudud Companion AI Filtering Module
// This module provides content filtering capabilities using keyword-based and optional AI-based approaches

/**
 * AI Filter Module for Al-Hudud Companion
 * 
 * This module provides content filtering capabilities:
 * 1. Basic keyword-based filtering (always available)
 * 2. Optional TensorFlow.js-based filtering (if enabled)
 * 
 * The module is designed to be lightweight but effective, with the option
 * to use more advanced AI techniques when available.
 */

// Configuration object that can be updated via settings
const AIFilterConfig = {
  // Whether to use the advanced AI filtering (TensorFlow.js)
  useAdvancedAI: false,
  
  // Sensitivity level (0-100, where 100 is most sensitive)
  sensitivityLevel: 70,
  
  // Whether to analyze images (may require more resources)
  analyzeImages: true,
  
  // Whether to use strict mode (block more aggressively)
  strictMode: false,
  
  // Maximum text length to analyze (to limit resource usage)
  maxTextLength: 10000,
  
  // Language-specific settings
  languageSettings: {
    en: { enabled: true },
    ar: { enabled: true },
    ur: { enabled: true }
  }
};

// Basic keyword lists for different categories
// These are simplified examples; a real implementation would have more comprehensive lists
const KeywordLists = {
  // English keywords
  en: {
    adult: [
      "pornography", "xxx", "adult content", "explicit", "nude", "naked",
      "sex", "sexual", "porn", "adult video", "adult film", "adult movie",
      "erotic", "obscene", "lewd", "indecent", "inappropriate"
    ],
    violence: [
      "gore", "violent", "blood", "killing", "murder", "torture", "brutality",
      "graphic violence", "extreme violence", "sadistic", "cruel"
    ],
    gambling: [
      "casino", "bet", "betting", "gamble", "gambling", "lottery", "poker",
      "roulette", "slot machine", "blackjack", "sports betting", "wagering"
    ],
    drugs: [
      "drugs", "cocaine", "heroin", "marijuana", "cannabis", "meth", "drug abuse",
      "drug dealing", "illegal drugs", "narcotics", "substance abuse"
    ],
    hate: [
      "hate speech", "racism", "racist", "bigotry", "discrimination", "prejudice",
      "xenophobia", "homophobia", "antisemitism", "islamophobia"
    ]
  },
  
  // Arabic keywords
  ar: {
    adult: [
      "إباحية", "محتوى للبالغين", "صريح", "عاري", "جنس", "جنسي", "بورنو",
      "فيلم للبالغين", "مثير", "فاحش", "غير لائق"
    ],
    violence: [
      "دموي", "عنيف", "دم", "قتل", "جريمة قتل", "تعذيب", "وحشية",
      "عنف مصور", "عنف شديد", "سادي", "قاسي"
    ],
    gambling: [
      "كازينو", "رهان", "مراهنة", "قمار", "يانصيب", "بوكر",
      "روليت", "ماكينة القمار", "بلاك جاك", "مراهنات رياضية"
    ],
    drugs: [
      "مخدرات", "كوكايين", "هيروين", "ماريجوانا", "حشيش", "ميث", "تعاطي المخدرات",
      "تجارة المخدرات", "مخدرات غير قانونية", "مواد مخدرة", "إدمان"
    ],
    hate: [
      "خطاب الكراهية", "عنصرية", "عنصري", "تعصب", "تمييز", "تحيز",
      "كراهية الأجانب", "رهاب المثلية", "معاداة السامية", "الإسلاموفوبيا"
    ]
  },
  
  // Urdu keywords
  ur: {
    adult: [
      "فحش", "بالغوں کے لیے مواد", "واضح", "ننگا", "جنس", "جنسی", "پورن",
      "بالغوں کی فلم", "شہوانی", "فحش", "نامناسب"
    ],
    violence: [
      "خونی", "تشدد", "خون", "قتل", "قتل", "تشدد", "بربریت",
      "تصویری تشدد", "انتہائی تشدد", "ظالمانہ", "ظالم"
    ],
    gambling: [
      "کیسینو", "شرط", "شرط لگانا", "جوا", "لاٹری", "پوکر",
      "رولیٹ", "سلاٹ مشین", "بلیک جیک", "کھیلوں پر شرط"
    ],
    drugs: [
      "منشیات", "کوکین", "ہیروئن", "ماری جوانا", "بھنگ", "میتھ", "منشیات کا استعمال",
      "منشیات کی تجارت", "غیر قانونی منشیات", "منشیات", "لت"
    ],
    hate: [
      "نفرت انگیز تقریر", "نسل پرستی", "نسل پرست", "تعصب", "امتیاز", "تعصب",
      "غیر ملکیوں سے نفرت", "ہم جنس پرستی سے نفرت", "یہودی دشمنی", "اسلاموفوبیا"
    ]
  }
};

/**
 * Basic keyword-based content analysis
 * @param {string} text - The text content to analyze
 * @param {string} language - The language code (en, ar, ur)
 * @returns {Object} Analysis result with categories and confidence scores
 */
function analyzeContentWithKeywords(text, language = 'en') {
  // Default to English if language not supported
  const lang = KeywordLists[language] ? language : 'en';
  const keywords = KeywordLists[lang];
  
  // Normalize text for analysis (lowercase, remove extra spaces)
  const normalizedText = text.toLowerCase().replace(/\s+/g, ' ');
  
  // Initialize results object
  const results = {
    categories: {
      adult: 0,
      violence: 0,
      gambling: 0,
      drugs: 0,
      hate: 0
    },
    overallScore: 0,
    flaggedKeywords: []
  };
  
  // Check each category
  for (const category in keywords) {
    let categoryScore = 0;
    const categoryKeywords = keywords[category];
    
    // Count keyword matches
    for (const keyword of categoryKeywords) {
      // Use word boundary check for more accurate matching
      const regex = new RegExp(`\\b${keyword}\\b`, 'gi');
      const matches = (normalizedText.match(regex) || []).length;
      
      if (matches > 0) {
        // Calculate score based on number of matches and sensitivity
        const keywordScore = Math.min(matches * (AIFilterConfig.sensitivityLevel / 50), 100);
        categoryScore = Math.max(categoryScore, keywordScore);
        
        // Add to flagged keywords
        results.flaggedKeywords.push({
          keyword: keyword,
          category: category,
          matches: matches
        });
      }
    }
    
    // Update category score
    results.categories[category] = categoryScore;
  }
  
  // Calculate overall score (maximum of all categories)
  results.overallScore = Math.max(
    results.categories.adult,
    results.categories.violence,
    results.categories.gambling,
    results.categories.drugs,
    results.categories.hate
  );
  
  return results;
}

/**
 * Advanced AI-based content analysis using TensorFlow.js
 * This is a placeholder for the actual implementation
 * @param {string} text - The text content to analyze
 * @param {Array} imageUrls - Optional array of image URLs to analyze
 * @returns {Promise<Object>} Analysis result with categories and confidence scores
 */
async function analyzeContentWithAI(text, imageUrls = []) {
  // This would be implemented with actual TensorFlow.js code
  // For now, we'll return a simulated result
  
  // First get the keyword-based results
  const keywordResults = analyzeContentWithKeywords(text);
  
  // Simulate AI enhancement (in a real implementation, this would use TensorFlow.js)
  const enhancedResults = {
    categories: { ...keywordResults.categories },
    overallScore: keywordResults.overallScore,
    flaggedKeywords: [...keywordResults.flaggedKeywords],
    aiConfidence: 0.85, // Simulated AI confidence score
    imageAnalysisResults: []
  };
  
  // Simulate image analysis if enabled
  if (AIFilterConfig.analyzeImages && imageUrls.length > 0) {
    for (const imageUrl of imageUrls) {
      // In a real implementation, this would use TensorFlow.js image classification
      enhancedResults.imageAnalysisResults.push({
        url: imageUrl,
        safeScore: Math.random() * 100, // Simulated safety score
        categories: {
          adult: Math.random() * 30,
          violence: Math.random() * 20,
          // Other categories...
        }
      });
    }
    
    // Update overall score based on image analysis
    if (enhancedResults.imageAnalysisResults.length > 0) {
      const maxImageScore = Math.max(
        ...enhancedResults.imageAnalysisResults.map(result => 100 - result.safeScore)
      );
      enhancedResults.overallScore = Math.max(enhancedResults.overallScore, maxImageScore);
    }
  }
  
  return enhancedResults;
}

/**
 * Main content analysis function that decides which method to use
 * @param {string} text - The text content to analyze
 * @param {Array} imageUrls - Optional array of image URLs to analyze
 * @param {string} language - The language code (en, ar, ur)
 * @returns {Promise<Object>} Analysis result with recommendation
 */
async function analyzeContent(text, imageUrls = [], language = 'en') {
  // Limit text length to avoid performance issues
  const limitedText = text.substring(0, AIFilterConfig.maxTextLength);
  
  let analysisResults;
  
  // Choose analysis method based on configuration
  if (AIFilterConfig.useAdvancedAI) {
    try {
      analysisResults = await analyzeContentWithAI(limitedText, imageUrls);
    } catch (error) {
      console.error("AI analysis failed, falling back to keyword analysis:", error);
      analysisResults = analyzeContentWithKeywords(limitedText, language);
    }
  } else {
    analysisResults = analyzeContentWithKeywords(limitedText, language);
  }
  
  // Determine action based on analysis results
  let action = 'none';
  let reason = '';
  let advice = '';
  
  // Decision logic based on scores and configuration
  if (analysisResults.overallScore >= 80) {
    action = 'block';
    reason = 'This content contains inappropriate material that conflicts with Islamic values.';
    advice = 'Remember to protect your eyes and heart from harmful content.';
  } else if (analysisResults.overallScore >= 50) {
    action = AIFilterConfig.strictMode ? 'block' : 'warn';
    reason = 'This content may contain inappropriate material.';
    advice = 'Proceed with caution and remember to guard your gaze.';
  } else if (analysisResults.overallScore >= 30) {
    action = AIFilterConfig.strictMode ? 'warn' : 'none';
    reason = 'This content may require caution.';
    advice = 'Be mindful of what you consume online.';
  }
  
  // Return final recommendation
  return {
    action: action,
    reason: reason,
    advice: advice,
    score: analysisResults.overallScore,
    categories: analysisResults.categories,
    flaggedKeywords: analysisResults.flaggedKeywords,
    language: language,
    useAdvancedAI: AIFilterConfig.useAdvancedAI,
    imageResults: analysisResults.imageAnalysisResults || []
  };
}

/**
 * Update AI filter configuration
 * @param {Object} newConfig - New configuration options
 */
function updateAIFilterConfig(newConfig) {
  // Update only the properties that are provided
  for (const key in newConfig) {
    if (AIFilterConfig.hasOwnProperty(key)) {
      AIFilterConfig[key] = newConfig[key];
    }
  }
  
  console.info("AI Filter configuration updated:", AIFilterConfig);
}

/**
 * Load TensorFlow.js and required models
 * This is a placeholder for the actual implementation
 * @returns {Promise<boolean>} Whether the loading was successful
 */
async function loadAIModels() {
  // This would be implemented with actual TensorFlow.js code
  // For now, we'll simulate loading
  return new Promise((resolve) => {
    console.info("Simulating AI model loading...");
    setTimeout(() => {
      console.info("AI models loaded successfully (simulated)");
      resolve(true);
    }, 1000);
  });
}

// Export the module functions
const AIFilter = {
  analyzeContent,
  updateAIFilterConfig,
  loadAIModels,
  getConfig: () => ({ ...AIFilterConfig }) // Return a copy of the config
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = AIFilter;
}

