# EverQuest Raid Manager - Project Plan

## Project Overview
A web application that monitors an EverQuest log file and automatically manages raid invites by detecting player requests and generating clipboard-ready commands.

## Core Features
- Monitor `<playername>_eqlog.txt` using File System Observer API
- Parse log messages for raid invite requests
- Detect `/who all guild LFG` command output
- Automatically copy raid commands to clipboard
- Display real-time log activity and actions taken

## Technology Stack
- HTML5
- CSS3 (for UI styling)
- Vanilla JavaScript (ES6+)
- File System Access API (for file selection)
- File System Observer API (for monitoring changes)
- Clipboard API (for auto-copying commands)

## Development Steps

### Phase 1: Project Setup
- [ ] Create project directory structure
- [ ] Create `index.html` with basic layout
- [ ] Create `styles.css` for UI styling
- [ ] Create `app.js` for main application logic
- [ ] Set up basic UI components (file selector, status display, log viewer)

### Phase 2: File System Integration
- [ ] Implement File System Access API to select log file
- [ ] Store file handle for persistent access
- [ ] Implement file reading functionality
- [ ] Add error handling for file access permissions

### Phase 3: File Monitoring
- [ ] Implement File System Observer API to watch log file changes
- [ ] Set up polling fallback for browsers without Observer API
- [ ] Track last read position in file
- [ ] Read only new lines when file changes
- [ ] Handle file rotation/reset scenarios

### Phase 4: Log Parsing Engine
- [ ] Create log line parser (extract timestamp, player name, message type)
- [ ] Implement regex patterns for different message types:
  - Player tells: `Playername tells you, 'message'`
  - Guild chat: `Playername says to the guild, 'message'`
  - Raid chat: `Playername says to the raid, 'message'`
  - `/who` command output
- [ ] Create message classifier to categorize log entries

### Phase 5: Pattern Detection & Command Generation
- [ ] Detect raid invite requests in tells (e.g., "ri pls", "raid invite", "inv")
- [ ] Generate `#raidinvite <playername>` command
- [ ] Parse `/who all guild LFG` output to extract player names
- [ ] Create queue system for multiple invites from /who results
- [ ] Implement configurable patterns/keywords via settings

### Phase 6: Clipboard Integration
- [ ] Implement Clipboard API for auto-copying commands
- [ ] Add visual feedback when command is copied
- [ ] Create manual copy button as fallback
- [ ] Handle clipboard permissions

### Phase 7: User Interface
- [ ] Create file selection interface
- [ ] Build real-time log viewer (last N lines)
- [ ] Display pending actions/invite queue
- [ ] Show statistics (invites sent, tells received, etc.)
- [ ] Add settings panel for customization
- [ ] Implement start/stop monitoring controls

### Phase 8: Advanced Features
- [ ] Add keyword filtering (configurable invite request phrases)
- [ ] Implement cooldown/throttling to prevent spam
- [ ] Create whitelist/blacklist for auto-invites
- [ ] Add sound notifications for new requests
- [ ] Implement invite history log
- [ ] Add export/import settings functionality

### Phase 9: Error Handling & Edge Cases
- [ ] Handle file access errors gracefully
- [ ] Manage browser compatibility issues
- [ ] Add validation for parsed player names
- [ ] Handle malformed log entries
- [ ] Implement reconnection logic if file access is lost

### Phase 10: Testing & Polish
- [ ] Test with actual EverQuest log files
- [ ] Verify all message patterns work correctly
- [ ] Test clipboard functionality across browsers
- [ ] Optimize performance for large log files
- [ ] Add user documentation/help section
- [ ] Create README with setup instructions

## File Structure
```
pqraidmaster/
├── index.html          # Main HTML file
├── styles.css          # Styling
├── app.js              # Main application logic
├── logParser.js        # Log parsing utilities
├── fileMonitor.js      # File system monitoring
├── clipboardManager.js # Clipboard operations
├── config.js           # Configuration and patterns
└── README.md           # User documentation
```

## Log Message Patterns to Support

### Tell Messages
```
[Mon Jan 01 12:00:00 2026] Soandso tells you, 'ri pls'
[Mon Jan 01 12:00:00 2026] Soandso tells you, 'raid invite please'
[Mon Jan 01 12:00:00 2026] Soandso tells you, 'inv'
```
**Action:** Copy `#raidinvite Soandso` to clipboard

### /who Command Output
```
[Mon Jan 01 12:00:00 2026] Players on EverQuest:
[Mon Jan 01 12:00:00 2026] [60 Warrior] Tanker (Half Elf) <MyGuild> LFG
[Mon Jan 01 12:00:00 2026] [60 Cleric] Healer (High Elf) <MyGuild> LFG
[Mon Jan 01 12:00:00 2026] There are 2 players in EverQuest.
```
**Action:** Queue invites for Tanker and Healer, copy one at a time

### Guild Messages
```
[Mon Jan 01 12:00:00 2026] Soandso says to the guild, 'anyone need raid invite?'
```
**Action:** Optionally detect and log (future feature)

## Browser Compatibility Notes
- File System Access API: Chrome 86+, Edge 86+
- File System Observer API: Limited support (may need polyfill/fallback)
- Clipboard API: Most modern browsers
- Consider showing compatibility warning on unsupported browsers

## Security & Privacy Considerations
- All processing happens locally in browser
- No data sent to external servers
- File access requires explicit user permission
- Store file handle in sessionStorage (not persistent across browser restarts)

## Future Enhancements
- Multiple log file monitoring (for multi-boxing)
- Discord webhook integration for notifications
- DKP/loot tracking from logs
- Raid composition analyzer
- Auto-responses to common tells
- Mobile companion app

## Success Criteria
- ✅ Successfully monitors EverQuest log file in real-time
- ✅ Correctly parses tell messages requesting invites
- ✅ Automatically copies invite commands to clipboard
- ✅ Handles /who output and queues multiple invites
- ✅ Provides clear UI feedback on all actions
- ✅ Works reliably during extended raid sessions
