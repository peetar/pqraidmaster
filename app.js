// Main application logic

class RaidMasterApp {
  constructor() {
    this.inviteQueue = [];
    this.logLines = [];
    this.isSimulatorMode = false;
    this.isVisible = !document.hidden;

    this.initializeUI();
    this.checkBrowserSupport();
    this.monitorVisibility();
  }

  /**
   * Initialize UI and event listeners
   */
  initializeUI() {
    // File selection button
    document.getElementById('selectFileBtn').addEventListener('click', () => {
      this.startFileMode();
    });

    // Simulator button
    document.getElementById('simulatorBtn').addEventListener('click', () => {
      this.startSimulatorMode();
    });

    // Copy button
    document.getElementById('copyBtn').addEventListener('click', () => {
      const command = document.getElementById('currentCommand').textContent;
      clipboardManager.copy(command);
      this.showNotification('Copied to clipboard!');
    });

    this.updateUI();
  }

  /**
   * Check browser support for required APIs
   */
  checkBrowserSupport() {
    if (!clipboardManager.isAvailable()) {
      console.warn('Clipboard API not available');
      this.showNotification('⚠️ Clipboard API not supported', 'warning');
    }

    if (!window.showOpenFilePicker) {
      console.warn('File System Access API not available');
      document.getElementById('selectFileBtn').disabled = true;
      document.getElementById('selectFileBtn').textContent = 'Not Supported';
    }
  }

  /**
   * Monitor page visibility for clipboard warnings
   */
  monitorVisibility() {
    document.addEventListener('visibilitychange', () => {
      this.isVisible = !document.hidden;
      
      if (document.hidden) {
        console.warn('Page is now hidden - clipboard may not work!');
      } else {
        console.log('Page is now visible - clipboard should work');
      }
    });
  }

  /**
   * Start file monitoring mode
   */
  async startFileMode() {
    this.isSimulatorMode = false;
    simulator.deactivate();

    const success = await fileMonitor.selectFile();

    if (success) {
      document.getElementById('fileInfo').classList.remove('hidden');
      document.getElementById('fileName').textContent = fileMonitor.getFileName();
      document.getElementById('simulatorControls').classList.add('hidden');

      fileMonitor.startMonitoring((line) => this.processLogLine(line));
      this.updateMonitoringStatus('Active');
      this.showNotification('✅ Monitoring started');
    }
  }

  /**
   * Start simulator mode
   */
  startSimulatorMode() {
    this.isSimulatorMode = true;
    fileMonitor.stopMonitoring();

    document.getElementById('fileInfo').classList.remove('hidden');
    document.getElementById('fileName').textContent = '🎮 Simulator Mode';
    document.getElementById('simulatorControls').classList.remove('hidden');

    simulator.activate((line) => this.processLogLine(line));
    this.updateMonitoringStatus('Simulator');
    this.showNotification('🎮 Simulator mode activated');
  }

  /**
   * Process a new log line
   * @param {string} line - Raw log line
   */
  processLogLine(line) {
    // Add to log viewer
    this.addLogLine(line);

    // Parse the line
    const parsed = logParser.parseLine(line);

    if (!parsed) return;

    // Handle different line types
    switch (parsed.type) {
      case 'tell':
        this.handleTell(parsed);
        break;

      case 'who_end':
        this.handleWhoResults(parsed);
        break;

      case 'who_player':
        // Individual who players are collected by parser
        break;

      case 'guild':
        this.handleGuildMessage(parsed);
        break;

      case 'raid':
        // Just log these for now
        break;

      default:
        // Unknown type, just logged
        break;
    }
  }

  /**
   * Handle a tell message
   * @param {Object} parsed - Parsed tell data
   */
  handleTell(parsed) {
    const inviteType = logParser.getInviteRequestType(parsed.message);
    if (inviteType) {
      const command = logParser.generateInviteCommand(parsed.from, inviteType.type);
      this.executeCommand(command);
      this.highlightLastLogLine();
    }
  }

  /**
   * Handle a guild chat message
   * @param {Object} parsed - Parsed guild data
   */
  handleGuildMessage(parsed) {
    const inviteType = logParser.getInviteRequestType(parsed.message);
    if (inviteType) {
      const command = logParser.generateInviteCommand(parsed.from, inviteType.type);
      this.executeCommand(command);
      this.highlightLastLogLine();
    }
  }

  /**
   * Handle /who command results
   * @param {Object} parsed - Parsed who data
   */
  handleWhoResults(parsed) {
    if (parsed.players && parsed.players.length > 0) {
      this.addToQueue(parsed.players);
      this.showNotification(`Added ${parsed.players.length} players to invite queue`);
      this.highlightLastLogLine();
    }
  }

  /**
   * Execute a command (copy to clipboard and display)
   * @param {string} command - The command to execute
   */
  async executeCommand(command) {
    const success = await clipboardManager.copy(command);

    if (success) {
      this.displayCurrentCommand(command);
      this.updateStats();
    } else {
      // Still display the command even if copy failed
      this.displayCurrentCommand(command);
      this.showNotification('⚠️ Auto-copy may have failed - click "Copy Again" button', 'warning');
    }
  }

  /**
   * Add players to the invite queue
   * @param {Array<string>} players - Player names
   */
  addToQueue(players) {
    players.forEach(player => {
      if (!this.inviteQueue.includes(player)) {
        this.inviteQueue.push(player);
      }
    });

    this.updateQueue();

    // Auto-copy first invite if queue was empty
    if (this.inviteQueue.length > 0) {
      this.processNextInvite();
    }
  }

  /**
   * Process the next invite in queue
   */
  processNextInvite() {
    if (this.inviteQueue.length === 0) return;

    const playerName = this.inviteQueue[0];
    const command = logParser.generateInviteCommand(playerName);
    this.executeCommand(command);
  }

  /**
   * Remove a player from the queue and process next
   * @param {number} index - Index to remove
   */
  removeFromQueue(index) {
    this.inviteQueue.splice(index, 1);
    this.updateQueue();

    if (this.inviteQueue.length > 0) {
      this.processNextInvite();
    } else {
      document.getElementById('commandDisplay').classList.add('hidden');
    }
  }

  /**
   * Update the queue display
   */
  updateQueue() {
    const queueEl = document.getElementById('inviteQueue');

    if (this.inviteQueue.length === 0) {
      queueEl.innerHTML = '<p class="empty-state">No pending invites</p>';
    } else {
      queueEl.innerHTML = this.inviteQueue
        .map((player, index) =>
          `<div class="queue-item">
            <span class="player-name">${player}</span>
            <button class="remove-btn" onclick="app.removeFromQueue(${index})">Done</button>
          </div>`
        )
        .join('');
    }

    document.getElementById('queueCount').textContent = this.inviteQueue.length;
  }

  /**
   * Display current command
   * @param {string} command - The command to display
   */
  displayCurrentCommand(command) {
    document.getElementById('currentCommand').textContent = command;
    document.getElementById('commandDisplay').classList.remove('hidden');
  }

  /**
   * Add a line to the log viewer
   * @param {string} line - Log line to add
   */
  addLogLine(line) {
    this.logLines.push(line);

    // Keep only recent lines
    if (this.logLines.length > CONFIG.maxLogLines) {
      this.logLines.shift();
    }

    this.updateLogViewer();
  }

  /**
   * Highlight the last log line
   */
  highlightLastLogLine() {
    const logContent = document.getElementById('logContent');
    const lastLine = logContent.lastElementChild;

    if (lastLine && lastLine.classList.contains('log-line')) {
      lastLine.classList.add('highlight');
    }
  }

  /**
   * Update the log viewer display
   */
  updateLogViewer() {
    const logContent = document.getElementById('logContent');

    if (this.logLines.length === 0) {
      logContent.innerHTML = '<p class="empty-state">Waiting for log data...</p>';
    } else {
      logContent.innerHTML = this.logLines
        .map(line => `<div class="log-line">${this.escapeHtml(line)}</div>`)
        .join('');

      // Auto-scroll to bottom
      logContent.scrollTop = logContent.scrollHeight;
    }
  }

  /**
   * Update monitoring status display
   * @param {string} status - Status text
   */
  updateMonitoringStatus(status) {
    document.getElementById('monitoringStatus').textContent = status;
  }

  /**
   * Update statistics display
   */
  updateStats() {
    document.getElementById('totalCopied').textContent = clipboardManager.getTotalCopied();
  }

  /**
   * Update all UI elements
   */
  updateUI() {
    this.updateQueue();
    this.updateLogViewer();
    this.updateStats();
  }

  /**
   * Show a temporary notification
   * @param {string} message - Notification message
   * @param {string} type - Notification type (info, success, warning, error)
   */
  showNotification(message, type = 'info') {
    console.log(`[${type.toUpperCase()}] ${message}`);
    // Could add a toast notification system here
  }

  /**
   * Escape HTML to prevent XSS
   * @param {string} text - Text to escape
   * @returns {string}
   */
  escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
}

// Initialize app when DOM is ready
let app;
document.addEventListener('DOMContentLoaded', () => {
  app = new RaidMasterApp();
});
