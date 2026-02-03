# Development Workflow (Multi-Machine Setup)

## Switching Between Computers

### Before starting work:
```bash
git pull origin main
```

### After completing work:
```bash
git add .
git commit -m "Descriptive message"
git push origin main
```

## Important Notes

- **File System Access**: Each machine will need to grant file access permissions separately
- **Log File Paths**: The app stores file handles in sessionStorage (browser-specific, won't sync)
- **Testing**: Each computer may have different EQ log file locations - test accordingly

## Quick Setup on New Machine

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/pqraidmaster.git
   cd pqraidmaster
   ```

2. Open `index.html` in browser or run:
   ```bash
   python -m http.server 8000
   ```

3. Select your local EQ log file when prompted

That's it! No dependencies to install.
