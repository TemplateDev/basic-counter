# Basic Counter

A simple, clean counter application built with TypeScript and Vite.

## Features

- **Increment/Decrement**: Click the plus and minus buttons to change the counter value
- **Keyboard Shortcuts**: 
  - `Ctrl+Z` to undo
  - `Ctrl+Shift+Z` or `Ctrl+Y` to redo
- **Local Storage**: Your counter value is automatically saved and persists between sessions
- **Reset Function**: Reset the counter back to zero with confirmation dialog
- **History Tracking**: Maintains undo/redo history (up to 50 actions)

## Tech Stack

- **TypeScript** - Type-safe JavaScript
- **Vite** - Fast development server and build tool
- **Lucide Icons** - Beautiful, consistent icons
- **Hotkeys-js** - Keyboard shortcut handling

## Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

### Development

Start the development server:
```bash
npm run dev
```

Open your browser and navigate to `http://localhost:5173`

### Building

Create a production build:
```bash
npm run build
```

### Preview

Preview the production build:
```bash
npm run preview
```

## Usage

1. Use the **+** button to increment the counter
2. Use the **-** button to decrement the counter (won't go below 0)
3. Use the **reset** button to reset to zero
4. Use keyboard shortcuts for undo/redo operations
5. Your counter value is automatically saved

## License

MIT
