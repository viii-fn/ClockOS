# 🕐 Modern Clock Web Application

A feature-rich, responsive clock application built with React that includes a digital clock, timer, stopwatch, and an innovative widget mode. Perfect for desktop and mobile use with PWA support.

![Clock App](https://img.shields.io/badge/React-18-blue) ![PWA](https://img.shields.io/badge/PWA-Ready-green) ![License](https://img.shields.io/badge/License-MIT-yellow)

## ✨ Features

### Core Functionality
- **Real-time Digital Clock** - Displays current time with date, updates every second
- **Timer** - Set custom hours, minutes, and seconds with start/pause/reset controls
- **Stopwatch** - Precision timing with lap recording (displays to 1/100th second)
- **Widget Mode** - Compact, floating window that can be dragged and resized

### Customization
- **Dark/Light Mode** - Toggle between themes
- **Custom Colors** - Full RGB control for:
  - Clock text color
  - Background color
  - Accent/UI elements
- **Persistent Settings** - All preferences saved to localStorage

### UX/UI Features
- **Responsive Design** - Works seamlessly on desktop and mobile
- **Smooth Animations** - Polished transitions between views
- **Keyboard Accessible** - Full keyboard navigation support
- **Screen Reader Friendly** - ARIA labels and live regions
- **PWA Support** - Install as desktop or mobile app

### Widget Mode Capabilities
- **Draggable** - Click and drag to reposition anywhere on screen
- **Resizable** - Drag bottom-right corner to resize (min: 300x200px)
- **Minimal UI** - Compact controls without sacrificing functionality
- **Persistent Position** - Remembers location and size between sessions

## 🚀 Quick Start

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- A local web server (see options below)

### Installation

1. **Clone or download the files**
   ```bash
   # Clone this repository or download the files
   cd clock-app
   ```

2. **File structure**
   ```
   clock-app/
   ├── index.html           # Main HTML entry point
   ├── clock-app.jsx        # React component with all functionality
   ├── manifest.json        # PWA manifest
   ├── service-worker.js    # Service worker for offline support
   └── README.md           # This file
   ```

### Running Locally

**Option 1: Python (Recommended)**
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

**Option 2: Node.js**
```bash
# Install http-server globally
npm install -g http-server

# Run server
http-server -p 8000
```

**Option 3: VS Code Live Server**
- Install "Live Server" extension
- Right-click `index.html` → "Open with Live Server"

**Option 4: PHP**
```bash
php -S localhost:8000
```

3. **Open in browser**
   ```
   http://localhost:8000
   ```

## 📱 PWA Installation

### Desktop (Chrome/Edge)
1. Open the app in your browser
2. Look for the install icon in the address bar (⊕)
3. Click "Install" to add to your desktop

### Mobile (iOS)
1. Open in Safari
2. Tap the Share button
3. Select "Add to Home Screen"

### Mobile (Android)
1. Open in Chrome
2. Tap the menu (⋮)
3. Select "Add to Home Screen"

## 🎯 Usage Guide

### Clock View
- Displays current time in 24-hour format (HH:MM:SS)
- Shows full date below the time
- Updates automatically every second

### Timer
1. **Set Duration**: Enter hours, minutes, and seconds
2. **Start**: Click "Start Timer" to begin countdown
3. **Pause/Resume**: Pause and resume as needed
4. **Reset**: Clear the timer and start over
5. **Notification**: Audio beep plays when timer completes

### Stopwatch
1. **Start**: Click "Start" to begin timing
2. **Lap**: Record lap times while running
3. **Pause**: Pause the stopwatch
4. **Resume**: Continue from where you paused
5. **Reset**: Clear all times and laps
6. **View Laps**: Scroll through recorded lap times

### Widget Mode
1. **Enter Widget Mode**: Click the minimize icon (□) in the header
2. **Move Widget**: Click and drag anywhere on the widget header
3. **Resize Widget**: Drag the bottom-right corner
4. **Switch Views**: Use the icons in the widget header
5. **Exit Widget Mode**: Click the maximize icon (⊡)

### Customization
1. Click the Settings icon (⚙)
2. **Theme**: Toggle dark/light mode
3. **Colors**: Adjust RGB sliders for each color element
4. **Preview**: See changes in real-time
5. **Reset**: Return to default colors

## ⌨️ Keyboard Shortcuts

- `Tab` / `Shift+Tab` - Navigate between controls
- `Enter` / `Space` - Activate buttons
- `Escape` - Close settings (when implemented)

## 🎨 Customization Examples

### Neon Theme
- Clock Text: RGB(0, 255, 255) - Cyan
- Background: RGB(10, 10, 30) - Dark Navy
- Accent: RGB(255, 0, 255) - Magenta

### Sunset Theme
- Clock Text: RGB(255, 200, 100) - Warm Orange
- Background: RGB(50, 30, 60) - Deep Purple
- Accent: RGB(255, 100, 100) - Coral

### Forest Theme
- Clock Text: RGB(200, 255, 200) - Light Green
- Background: RGB(20, 40, 20) - Dark Forest
- Accent: RGB(100, 200, 100) - Medium Green

## 🛠️ Technical Details

### Built With
- **React 18** - UI framework with hooks
- **Tailwind CSS** - Utility-first styling
- **Lucide Icons** - Beautiful, consistent icons
- **Web Audio API** - Timer notification sounds
- **localStorage API** - Persistent settings
- **Service Workers** - PWA offline support

### Browser Support
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Opera 76+

### Performance
- Minimal bundle size (no build step required)
- Efficient re-renders using React hooks
- Hardware-accelerated animations
- Lazy-loaded resources

## 📦 Component Structure

```jsx
ClockApp (Main Component)
├── State Management
│   ├── Theme (dark/light)
│   ├── Colors (RGB values)
│   ├── Widget (mode, size, position)
│   ├── Active View (clock/timer/stopwatch)
│   └── Feature States (timer/stopwatch data)
├── Clock View
│   └── Real-time display
├── Timer View
│   ├── Input controls
│   └── Countdown display
├── Stopwatch View
│   ├── Time display
│   └── Lap list
└── Settings View
    ├── Theme toggle
    └── Color pickers (RGB sliders)
```

## 🔧 Customization Guide

### Adding New Features

**Add a New View:**
```jsx
// In the navigation array
{ id: 'myview', icon: MyIcon, label: 'My View' }

// In renderContent()
case 'myview':
  return <div>My custom view</div>;
```

**Add Keyboard Shortcuts:**
```jsx
// In the keyboard event listener
if (e.ctrlKey && e.key === 'k') {
  // Your custom shortcut
}
```

### Styling Modifications

The app uses inline styles for dynamic colors and Tailwind classes for layout. To modify:

1. **Change Default Colors**: Edit the `colors` initial state
2. **Adjust Widget Sizing**: Modify min/max constraints in resize logic
3. **Update Animations**: Edit CSS keyframes in `index.html`

## 🐛 Troubleshooting

### App Won't Load
- Ensure you're running a local server (not just opening the HTML file)
- Check browser console for errors
- Verify all files are in the same directory

### Widget Mode Issues
- **Won't Move**: Make sure you're clicking the header, not content area
- **Won't Resize**: Drag from the bottom-right corner only
- **Position Lost**: Check localStorage isn't disabled

### Timer/Stopwatch Not Working
- Check browser console for errors
- Ensure JavaScript is enabled
- Try resetting the app (clear localStorage)

### PWA Won't Install
- Must be served over HTTPS (or localhost)
- Check manifest.json is loading correctly
- Ensure service worker registered successfully

## 🎓 Learning Resources

This project demonstrates:
- React Hooks (useState, useEffect, useRef, useCallback)
- Event handling (mouse, keyboard)
- localStorage API
- Web Audio API
- PWA concepts
- Responsive design
- Accessibility (ARIA labels)

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🤝 Contributing

Suggestions and improvements welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests
- Improve documentation

## 🎉 Future Enhancements

Potential features to add:
- [ ] Multiple timers
- [ ] Alarm functionality
- [ ] World clock (multiple time zones)
- [ ] Pomodoro timer mode
- [ ] Export lap times to CSV
- [ ] Sound customization
- [ ] Desktop notifications
- [ ] Themes gallery
- [ ] Keyboard shortcut customization
- [ ] Import/export settings

## 📞 Support

For issues or questions:
1. Check the troubleshooting section
2. Review the browser console for errors
3. Ensure you're using a supported browser version

---

**Built with ❤️ using React**

Enjoy your new clock application!
