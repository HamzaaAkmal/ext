// Al-Hudud Companion Performance Optimization Module

/**
 * Performance optimization module for Al-Hudud Companion
 * This module provides utilities to optimize the extension's performance
 */

const PerformanceOptimizer = {
  /**
   * Debounce function to limit how often a function is called
   * @param {Function} func - The function to debounce
   * @param {number} wait - The time to wait in milliseconds
   * @param {boolean} immediate - Whether to call the function immediately
   * @returns {Function} - The debounced function
   */
  debounce: function(func, wait, immediate) {
    let timeout;
    return function() {
      const context = this;
      const args = arguments;
      const later = function() {
        timeout = null;
        if (!immediate) func.apply(context, args);
      };
      const callNow = immediate && !timeout;
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
      if (callNow) func.apply(context, args);
    };
  },

  /**
   * Throttle function to limit how often a function is called
   * @param {Function} func - The function to throttle
   * @param {number} limit - The time limit in milliseconds
   * @returns {Function} - The throttled function
   */
  throttle: function(func, limit) {
    let inThrottle;
    return function() {
      const args = arguments;
      const context = this;
      if (!inThrottle) {
        func.apply(context, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  },

  /**
   * Lazy load resources
   * @param {string} type - The type of resource ('image', 'script', 'style')
   * @param {string} src - The source URL
   * @param {Function} callback - Callback function when resource is loaded
   */
  lazyLoad: function(type, src, callback) {
    if (type === 'image') {
      const img = new Image();
      img.onload = callback;
      img.src = src;
    } else if (type === 'script') {
      const script = document.createElement('script');
      script.onload = callback;
      script.src = src;
      document.head.appendChild(script);
    } else if (type === 'style') {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = src;
      link.onload = callback;
      document.head.appendChild(link);
    }
  },

  /**
   * Measure execution time of a function
   * @param {Function} func - The function to measure
   * @param {Array} args - Arguments to pass to the function
   * @returns {Object} - Result and execution time
   */
  measureExecutionTime: function(func, ...args) {
    const start = performance.now();
    const result = func(...args);
    const end = performance.now();
    return {
      result,
      executionTime: end - start
    };
  },

  /**
   * Cache results of expensive operations
   * @param {Function} func - The function to cache
   * @returns {Function} - The cached function
   */
  memoize: function(func) {
    const cache = {};
    return function(...args) {
      const key = JSON.stringify(args);
      if (cache[key] === undefined) {
        cache[key] = func(...args);
      }
      return cache[key];
    };
  },

  /**
   * Optimize DOM operations by batching them
   * @param {Function} updateFunc - The function that updates the DOM
   * @param {number} wait - Time to wait before applying updates
   * @returns {Function} - The optimized update function
   */
  batchDOMUpdates: function(updateFunc, wait = 100) {
    let queued = false;
    let updates = [];

    return function(update) {
      updates.push(update);

      if (!queued) {
        queued = true;
        setTimeout(() => {
          const batchedUpdates = [...updates];
          updates = [];
          queued = false;
          updateFunc(batchedUpdates);
        }, wait);
      }
    };
  },

  /**
   * Optimize animations by using requestAnimationFrame
   * @param {Function} animateFunc - The animation function
   * @returns {Function} - Start function that begins the animation loop
   */
  optimizeAnimation: function(animateFunc) {
    let animationId;
    let running = false;

    function loop(timestamp) {
      if (!running) return;
      animateFunc(timestamp);
      animationId = requestAnimationFrame(loop);
    }

    return {
      start: function() {
        if (!running) {
          running = true;
          animationId = requestAnimationFrame(loop);
        }
      },
      stop: function() {
        running = false;
        if (animationId) {
          cancelAnimationFrame(animationId);
        }
      }
    };
  },

  /**
   * Reduce layout thrashing by batching read and write operations
   * @returns {Object} - Object with read and write methods
   */
  createDOMBatch: function() {
    let reads = [];
    let writes = [];
    let scheduled = false;

    function runBatch() {
      // Process all reads
      const currentReads = [...reads];
      reads = [];
      currentReads.forEach(fn => fn());

      // Process all writes
      const currentWrites = [...writes];
      writes = [];
      currentWrites.forEach(fn => fn());

      scheduled = false;
    }

    return {
      read: function(fn) {
        reads.push(fn);
        if (!scheduled) {
          scheduled = true;
          requestAnimationFrame(runBatch);
        }
      },
      write: function(fn) {
        writes.push(fn);
        if (!scheduled) {
          scheduled = true;
          requestAnimationFrame(runBatch);
        }
      }
    };
  },

  /**
   * Optimize resource loading
   * @param {Array} resources - Array of resource objects with type and src
   * @param {Function} onComplete - Callback when all resources are loaded
   */
  loadResources: function(resources, onComplete) {
    let loaded = 0;
    const total = resources.length;

    function resourceLoaded() {
      loaded++;
      if (loaded === total && onComplete) {
        onComplete();
      }
    }

    resources.forEach(resource => {
      this.lazyLoad(resource.type, resource.src, resourceLoaded);
    });
  },

  /**
   * Optimize storage operations by batching them
   * @param {Object} storageAPI - The storage API to use (e.g., chrome.storage.sync)
   * @returns {Object} - Optimized storage methods
   */
  optimizeStorage: function(storageAPI) {
    let pendingGets = {};
    let pendingSets = {};
    let timeout = null;

    function processBatch() {
      // Process gets
      const currentGets = { ...pendingGets };
      pendingGets = {};

      if (Object.keys(currentGets).length > 0) {
        const keys = Object.keys(currentGets);
        storageAPI.get(keys, results => {
          keys.forEach(key => {
            if (currentGets[key]) {
              currentGets[key](results[key]);
            }
          });
        });
      }

      // Process sets
      const currentSets = { ...pendingSets };
      pendingSets = {};

      if (Object.keys(currentSets).length > 0) {
        storageAPI.set(currentSets, () => {
          // Handle any callbacks if needed
        });
      }

      timeout = null;
    }

    return {
      get: function(key, callback) {
        pendingGets[key] = callback;
        if (!timeout) {
          timeout = setTimeout(processBatch, 50);
        }
      },
      set: function(key, value) {
        pendingSets[key] = value;
        if (!timeout) {
          timeout = setTimeout(processBatch, 50);
        }
      }
    };
  },

  /**
   * Measure and log performance metrics
   * @param {string} label - Label for the measurement
   * @returns {Object} - Methods to start and end measurement
   */
  measurePerformance: function(label) {
    return {
      start: function() {
        performance.mark(`${label}-start`);
      },
      end: function() {
        performance.mark(`${label}-end`);
        performance.measure(label, `${label}-start`, `${label}-end`);
        const measurements = performance.getEntriesByName(label);
        const duration = measurements[0].duration;
        console.log(`${label}: ${duration.toFixed(2)}ms`);
        return duration;
      }
    };
  }
};

// Export the module
if (typeof module !== 'undefined' && module.exports) {
  module.exports = PerformanceOptimizer;
}

