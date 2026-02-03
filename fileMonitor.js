// File monitoring functionality

class FileMonitor {
  constructor() {
    this.fileHandle = null;
    this.isMonitoring = false;
    this.lastSize = 0;
    this.pollInterval = null;
    this.onNewLine = null;
  }

  /**
   * Request user to select a log file
   * @returns {Promise<boolean>} - Success status
   */
  async selectFile() {
    try {
      const [handle] = await window.showOpenFilePicker({
        types: [
          {
            description: 'EverQuest Log Files',
            accept: {
              'text/plain': ['.txt']
            }
          }
        ],
        multiple: false
      });

      this.fileHandle = handle;
      await this.initializeFile();
      return true;
    } catch (err) {
      if (err.name !== 'AbortError') {
        console.error('Error selecting file:', err);
      }
      return false;
    }
  }

  /**
   * Initialize file reading and get initial size
   */
  async initializeFile() {
    if (!this.fileHandle) return;

    try {
      const file = await this.fileHandle.getFile();
      this.lastSize = file.size;
      console.log(`File initialized: ${file.name}, size: ${file.size}`);
    } catch (err) {
      console.error('Error initializing file:', err);
    }
  }

  /**
   * Start monitoring the file for changes
   * @param {Function} callback - Called with new lines
   */
  startMonitoring(callback) {
    if (this.isMonitoring) return;

    this.onNewLine = callback;
    this.isMonitoring = true;

    // Poll every 500ms for changes
    this.pollInterval = setInterval(() => this.checkForChanges(), 500);

    console.log('Started monitoring file');
  }

  /**
   * Stop monitoring the file
   */
  stopMonitoring() {
    if (!this.isMonitoring) return;

    clearInterval(this.pollInterval);
    this.pollInterval = null;
    this.isMonitoring = false;

    console.log('Stopped monitoring file');
  }

  /**
   * Check if file has grown and read new content
   */
  async checkForChanges() {
    if (!this.fileHandle) return;

    try {
      const file = await this.fileHandle.getFile();

      if (file.size > this.lastSize) {
        // File has grown, read new content
        const newContent = await this.readNewContent(file);
        this.lastSize = file.size;

        if (newContent && this.onNewLine) {
          // Split by lines and process each
          const lines = newContent.split('\n').filter(line => line.trim());
          lines.forEach(line => this.onNewLine(line));
        }
      } else if (file.size < this.lastSize) {
        // File was truncated/reset - reinitialize
        console.log('File was reset, reinitializing...');
        this.lastSize = file.size;
      }
    } catch (err) {
      console.error('Error checking file changes:', err);
    }
  }

  /**
   * Read only the new content from the file
   * @param {File} file - The file object
   * @returns {Promise<string>} - New content
   */
  async readNewContent(file) {
    try {
      const blob = file.slice(this.lastSize);
      return await blob.text();
    } catch (err) {
      console.error('Error reading new content:', err);
      return '';
    }
  }

  /**
   * Get the file name
   * @returns {string|null}
   */
  getFileName() {
    return this.fileHandle ? this.fileHandle.name : null;
  }

  /**
   * Check if file is selected
   * @returns {boolean}
   */
  hasFile() {
    return this.fileHandle !== null;
  }
}

// Create singleton instance
const fileMonitor = new FileMonitor();
