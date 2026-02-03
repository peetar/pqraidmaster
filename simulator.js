// Log simulator for testing without a real log file

class LogSimulator {
  constructor() {
    this.isActive = false;
    this.onNewLine = null;
  }

  /**
   * Activate simulator mode
   * @param {Function} callback - Called with simulated log lines
   */
  activate(callback) {
    this.isActive = true;
    this.onNewLine = callback;
    console.log('Simulator activated');

    // Send welcome message
    this.sendLogLine('Welcome to simulator mode! Use the buttons to generate test log entries.');
  }

  /**
   * Deactivate simulator mode
   */
  deactivate() {
    this.isActive = false;
    this.onNewLine = null;
    console.log('Simulator deactivated');
  }

  /**
   * Generate current timestamp in EQ log format
   * @returns {string}
   */
  getTimestamp() {
    const now = new Date();
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

    const day = days[now.getDay()];
    const month = months[now.getMonth()];
    const date = now.getDate().toString().padStart(2, '0');
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const seconds = now.getSeconds().toString().padStart(2, '0');
    const year = now.getFullYear();

    return `${day} ${month} ${date} ${hours}:${minutes}:${seconds} ${year}`;
  }

  /**
   * Send a simulated log line
   * @param {string} line - Log line to send
   */
  sendLogLine(line) {
    if (!this.isActive || !this.onNewLine) return;

    const timestamp = this.getTimestamp();
    const formattedLine = line.startsWith('[') ? line : `[${timestamp}] ${line}`;
    this.onNewLine(formattedLine);
  }

  /**
   * Simulate a tell message
   * @param {string} playerName - Name of the player
   * @param {string} message - Message content
   */
  sendTell(playerName, message) {
    this.sendLogLine(`${playerName} tells you, '${message}'`);
  }

  /**
   * Simulate guild chat
   * @param {string} playerName - Name of the player
   * @param {string} message - Message content
   */
  sendGuildChat(playerName, message) {
    this.sendLogLine(`${playerName} says to the guild, '${message}'`);
  }

  /**
   * Simulate raid chat
   * @param {string} playerName - Name of the player
   * @param {string} message - Message content
   */
  sendRaidChat(playerName, message) {
    this.sendLogLine(`${playerName} says to the raid, '${message}'`);
  }

  /**
   * Simulate a group invite request
   * @param {string} playerName - Name of the player
   */
  sendGroupInviteRequest(playerName) {
    this.sendTell(playerName, 'inv pls');
  }

  /**
   * Simulate /who command results
   */
  sendWhoResults() {
    const players = [
      { name: 'Tankadin', level: 60, class: 'Warrior' },
      { name: 'Healzalot', level: 60, class: 'Cleric' },
      { name: 'Wizzy', level: 60, class: 'Wizard' },
      { name: 'Rogueone', level: 59, class: 'Rogue' }
    ];

    this.sendLogLine('Players on EverQuest:');

    players.forEach(player => {
      this.sendLogLine(
        `[${player.level} ${player.class}] ${player.name} (Human) <YourGuild> LFG`
      );
    });

    this.sendLogLine(`There are ${players.length} players in EverQuest.`);
  }

  /**
   * Check if simulator is active
   * @returns {boolean}
   */
  isSimulatorActive() {
    return this.isActive;
  }
}

// Create singleton instance
const simulator = new LogSimulator();
