# Port Killer - Windows Port Manager

A simple Node.js TypeScript application for finding and killing processes using specific ports on Windows.

## Features

- 🔍 **Scan Open Ports**: List all currently open ports with process information
- 🔎 **Search by Port**: Find processes using a specific port number
- 🔎 **Search by Process**: Find ports used by a specific process name
- 💀 **Kill by Port**: Terminate processes using specific ports
- 💀 **Kill by PID**: Terminate processes by their Process ID
- 💀 **Bulk Kill**: Kill multiple processes at once
- 🖥️ **Interactive UI**: User-friendly command-line interface

## Prerequisites

- Node.js (v14 or higher)
- Windows operating system
- Administrator privileges (for killing processes)

## Installation

1. Clone or download this repository
2. Navigate to the project directory
3. Install dependencies:

```bash
npm install
```

## Usage

### Development Mode
```bash
npm run dev
```

### Production Mode
```bash
npm run build
npm start
```

### Watch Mode (for development)
```bash
npm run watch
```

## How to Use

1. Run the application with administrator privileges
2. Choose from the main menu options:
   - **List all open ports**: See all currently open ports
   - **Search ports by number**: Find processes using a specific port
   - **Search ports by process name**: Find ports used by a specific process
   - **Kill process by port number**: Terminate the process using a specific port
   - **Kill process by PID**: Terminate a process by its Process ID
   - **Kill multiple processes**: Terminate multiple processes at once
   - **Help**: Display help information
   - **Exit**: Close the application

## ⚠️ Warning

**This tool can forcefully terminate processes, which may cause data loss or system instability. Always ensure you know what processes you're killing before proceeding.**

## Technical Details

- **Language**: TypeScript
- **Runtime**: Node.js
- **Platform**: Windows
- **Dependencies**: 
  - `netstat` for port scanning
  - `readline-sync` for user input
  - `wmic` for process information

## Project Structure

```
port-killer/
├── src/
│   ├── index.ts          # Main application entry point
│   ├── portScanner.ts    # Port scanning functionality
│   ├── portKiller.ts     # Process killing functionality
│   ├── ui.ts            # User interface
│   └── types.ts         # TypeScript type definitions
├── dist/                # Compiled JavaScript (after build)
├── package.json         # Project dependencies and scripts
├── tsconfig.json        # TypeScript configuration
└── README.md           # This file
```

## License

MIT License - feel free to use and modify as needed.

## Contributing

Contributions are welcome! Please feel free to submit issues and pull requests.
