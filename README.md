# EverQuest Raid Master

**Version:** 0.1.0

A web-based tool for EverQuest raid leaders to automatically manage raid invites by monitoring local log files.

## Features

- 🔍 Real-time monitoring of EverQuest log files using File System Observer API
- 💬 Automatic detection of raid invite requests from player tells
- 📋 Auto-copy raid commands to clipboard
- 👥 Batch invite processing from `/who all guild LFG` output
- 🎮 Clean, intuitive interface for raid management

## How It Works

The app monitors your `<playername>_eqlog.txt` file and:

1. **Detects tell requests** - When players send tells like "ri pls" or "raid invite", automatically copies `#raidinvite <playername>` to your clipboard
2. **Processes /who output** - Parses `/who all guild LFG` results and queues invite commands
3. **One-click invites** - Simply paste into EverQuest to send invites

## Requirements

- Modern web browser (Chrome 86+, Edge 86+)
- File System Access API support
- EverQuest log file location

## Usage

1. Open the application in your browser
2. Click "Select Log File" and choose your EverQuest log file
3. Grant file access permissions
4. Start monitoring - the app will automatically detect invite requests
5. Paste generated commands into EverQuest when ready

## Development

This is a static web application built with vanilla JavaScript. No build process required.

```bash
# Serve locally (any simple HTTP server works)
python -m http.server 8000
# or
npx serve
```

Then open http://localhost:8000

## Deployment

Deployed on Vercel for easy access and updates.

## Privacy & Security

- All processing happens locally in your browser
- No data is sent to external servers
- File access requires explicit user permission
- No tracking or analytics

## Version History

### 0.1.0 - Initial Release
- Basic file monitoring
- Tell message parsing
- Clipboard integration
- /who command processing

## License

MIT

## Contributing

Issues and pull requests welcome!
