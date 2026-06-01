# 📊 Personal Productivity Tracker - Chrome Extension

A comprehensive Chrome extension built with React to track your browsing activity, set daily productivity goals, and visualize your productivity trends over time.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## 🚀 Quick Start

### Installation
1. `npm install`
2. `npm run build`
3. Go to `chrome://extensions/`, enable Developer mode
4. Click "Load unpacked" and select the `dist/` folder
5. Done! Click the extension icon to start

## 📖 How to Use

### Today Tab
- View real-time browsing activity
- See total time and top websites
- Auto-updates every 5 seconds

### Goals Tab
- Set daily productive hours (default: 8)
- Configure break intervals (default: 60 min)

### Trends Tab
- View 7, 30, or 90-day productivity trends
- See average and peak day statistics

## 🛠️ Tech Stack
- React 19, Vite, Chrome APIs
- Chrome Storage API for local data persistence
- Manifest V3

## 🔐 Privacy
- 100% local storage - no cloud sync
- No external servers
- No tracking or ads

## 📝 Development
```bash
npm run dev    # Dev mode with hot reload
npm run build  # Production build
npm run lint   # Code quality check
```

## 📊 API Reference
```javascript
import { getTodayVisits, getDailyGoals, recordSiteVisit, getHistoricalData } from '../utils/storage.js'
```

## 🐛 Troubleshooting
- Check service worker at chrome://extensions/
- Verify Developer mode is enabled
- Reload extension if needed

## 📈 Future Features
- Break reminders, website blocking, dark mode, export data, pomodoro timer

## 📄 License
MIT License - Open source
