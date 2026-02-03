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
      
      // Play sound notification if enabled
      if (CONFIG.soundNotifications) {
        this.playNotificationSound();
      }
      
      return true;
    } catch (err) {
      console.error('Failed to copy to clipboard:', err);
      
      // Check if it's a visibility issue
      if (document.hidden) {
        console.warn('Page is hidden - clipboard write may have failed');
      }
      
      return false;
    }
  }

  /**
   * Play a notification sound
   */
  playNotificationSound() {
    try {
      // Create a simple beep using Web Audio API
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      oscillator.frequency.value = 800; // Frequency in Hz
      oscillator.type = 'sine';
      
      gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
      
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.1);
    } catch (err) {
      console.error('Failed to play notification sound:', err);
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
