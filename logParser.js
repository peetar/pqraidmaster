// Log parsing utilities

class LogParser {
  constructor() {
    this.inWhoCommand = false;
    this.whoPlayers = [];
  }

  /**
   * Parse a single log line and determine its type and content
   * @param {string} line - Raw log line
   * @returns {Object|null} - Parsed data or null if not recognized
   */
  parseLine(line) {
    if (!line || !line.trim()) {
      return null;
    }

    // Check for /who command start
    if (CONFIG.patterns.whoStart.test(line)) {
      this.inWhoCommand = true;
      this.whoPlayers = [];
      return {
        type: 'who_start',
        raw: line
      };
    }

    // Check for /who command end
    if (CONFIG.patterns.whoEnd.test(line)) {
      this.inWhoCommand = false;
      const players = [...this.whoPlayers];
      this.whoPlayers = [];
      return {
        type: 'who_end',
        raw: line,
        players: players
      };
    }

    // Check for player in /who results
    if (this.inWhoCommand) {
      const whoMatch = line.match(CONFIG.patterns.whoPlayer);
      if (whoMatch) {
        const playerName = whoMatch[4];
        this.whoPlayers.push(playerName);
        return {
          type: 'who_player',
          raw: line,
          timestamp: whoMatch[1],
          level: whoMatch[2],
          class: whoMatch[3],
          name: playerName
        };
      }
    }

    // Check for tell message
    const tellMatch = line.match(CONFIG.patterns.tell);
    if (tellMatch) {
      return {
        type: 'tell',
        raw: line,
        timestamp: tellMatch[1],
        from: tellMatch[2],
        message: tellMatch[3]
      };
    }

    // Check for guild chat
    const guildMatch = line.match(CONFIG.patterns.guild);
    if (guildMatch) {
      return {
        type: 'guild',
        raw: line,
        timestamp: guildMatch[1],
        from: guildMatch[2],
        message: guildMatch[3]
      };
    }

    // Check for raid chat
    const raidMatch = line.match(CONFIG.patterns.raid);
    if (raidMatch) {
      return {
        type: 'raid',
        raw: line,
        timestamp: raidMatch[1],
        from: raidMatch[2],
        message: raidMatch[3]
      };
    }

    // Unknown/unhandled line type
    return {
      type: 'unknown',
      raw: line
    };
  }

  /**
   * Check if a message contains raid invite keywords
   * @param {string} message - The message to check
   * @returns {boolean}
   */
  isInviteRequest(message) {
    const lowerMessage = message.toLowerCase().trim();
    return CONFIG.inviteKeywords.some(keyword =>
      lowerMessage.includes(keyword.toLowerCase())
    );
  }

  /**
   * Generate a raid invite command for a player
   * @param {string} playerName - Name of the player to invite
   * @returns {string}
   */
  generateInviteCommand(playerName) {
    return `#raidinvite ${playerName}`;
  }
}

// Create singleton instance
const logParser = new LogParser();
