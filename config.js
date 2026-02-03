// Configuration and patterns for log parsing

const CONFIG = {
  // Keywords that indicate a raid invite request (case insensitive)
  // Matches: #raidinvite, #ri, raidinvite, ri (with optional please/pls)
  raidInviteKeywords: [
    '#raidinvite please',
    '#raidinvite pls',
    '#ri please',
    '#ri pls',
    'raidinvite please',
    'raidinvite pls',
    'ri please',
    'ri pls',
    '#raidinvite',
    '#ri',
    'raidinvite',
    'ri'
  ],

  // Keywords that indicate a group invite request (case insensitive)
  // Matches: #invite, #inv, invite, inv (with optional please/pls)
  groupInviteKeywords: [
    '#invite please',
    '#invite pls',
    '#inv please',
    '#inv pls',
    'invite please',
    'invite pls',
    'inv please',
    'inv pls',
    '#invite',
    '#inv',
    'invite',
    'inv'
  ],

  // Maximum number of log lines to display
  maxLogLines: 50,

  // Minimum time between auto-copies (milliseconds) to prevent spam
  copyThrottle: 500,

  // Log patterns (regex)
  patterns: {
    // [Mon Jan 01 12:00:00 2026] Playername tells you, 'message'
    tell: /^\[([^\]]+)\] ([A-Za-z]+) tells you, '(.+)'$/,

    // [Mon Jan 01 12:00:00 2026] Playername says to the guild, 'message'
    guild: /^\[([^\]]+)\] ([A-Za-z]+) says to the guild, '(.+)'$/,

    // [Mon Jan 01 12:00:00 2026] Playername says to the raid, 'message'
    raid: /^\[([^\]]+)\] ([A-Za-z]+) says to the raid, '(.+)'$/,

    // [Mon Jan 01 12:00:00 2026] [60 Warrior] Tankname (Half Elf) <Guild> LFG
    whoPlayer: /^\[([^\]]+)\] \[(\d+) ([^\]]+)\] ([A-Za-z]+) \([^)]+\)(?: <[^>]+>)? LFG/,

    // [Mon Jan 01 12:00:00 2026] Players on EverQuest:
    whoStart: /^\[([^\]]+)\] Players on EverQuest:/,

    // [Mon Jan 01 12:00:00 2026] There are X players in EverQuest.
    whoEnd: /^\[([^\]]+)\] There (?:is|are) \d+ (?:player|players)/
  }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = CONFIG;
}
