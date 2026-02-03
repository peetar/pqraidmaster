// Clipboard management

class ClipboardManager {
  constructor() {
    this.lastCopyTime = 0;
    this.totalCopied = 0;
  }

  /**
   * Copy text to clipboard with throttling
   * @param {string} text - Text to copy
   * @returns {Promise<boolean>} - Success status
   */
  async copy(text) {
    const now = Date.now();

    // Throttle to prevent spam
    if (now - this.lastCopyTime < CONFIG.copyThrottle) {
      console.log('Copy throttled');
      return false;
    }

    try {
      await navigator.clipboard.writeText(text);
      this.lastCopyTime = now;
      this.totalCopied++;
      console.log(`Copied to clipboard: ${text}`);
      return true;
    } catch (err) {
      console.error('Failed to copy to clipboard:', err);
      return false;
    }
  }

  /**
   * Check if Clipboard API is available
   * @returns {boolean}
   */
  isAvailable() {
    return navigator.clipboard && navigator.clipboard.writeText;
  }

  /**
   * Get total number of successful copies
   * @returns {number}
   */
  getTotalCopied() {
    return this.totalCopied;
  }
}

// Create singleton instance
const clipboardManager = new ClipboardManager();
