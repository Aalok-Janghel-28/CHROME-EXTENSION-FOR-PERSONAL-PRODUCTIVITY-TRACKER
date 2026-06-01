# 🚀 Quick Start Guide

## Personal Productivity Tracker - Chrome Extension

---

## ⚡ 3-Minute Setup

### Step 1: Build (1 minute)
```bash
npm install
npm run build
```

### Step 2: Load (1 minute)
1. Open `chrome://extensions/`
2. Toggle "Developer mode" (top-right)
3. Click "Load unpacked"
4. Select `dist/` folder
5. ✅ Done!

### Step 3: Use (1 minute)
- Click 📊 icon in toolbar
- Set daily goals
- Browse normally - tracking starts automatically!

---

## 📚 Documentation Overview

| Document | Purpose |
|----------|---------|
| **README.md** | Features & overview |
| **INSTALLATION.md** | Detailed setup guide |
| **API_DOCUMENTATION.md** | Developer reference |
| **BUILD_SUMMARY.md** | Architecture details |
| **VERIFICATION_CHECKLIST.md** | Build verification |

---

## 🎯 What You Get

✅ **Real-time Tracking** - Automatic browsing monitoring  
✅ **Activity Dashboard** - See sites and time spent today  
✅ **Goal Setting** - Set daily productivity targets  
✅ **Trend Analysis** - View 7/30/90-day patterns  
✅ **Privacy First** - All data stays local (no cloud)  
✅ **Beautiful UI** - Modern, responsive design  

---

## 📁 Key Files

```
dist/                    → 🚀 Built extension (load this!)
src/
  ├── components/        → React UI components
  ├── background/        → Tab monitoring service
  ├── utils/            → Storage management
  └── styles/           → Styling files
public/
  ├── manifest.json     → Extension config
  └── icons/            → Extension icons
```

---

## 🔧 Common Commands

```bash
npm install     # Install dependencies (one time)
npm run build   # Build extension (create dist/)
npm run dev     # Development mode (with hot reload)
npm run lint    # Check code quality
```

---

## 🎨 Extension Features

### Today Tab
- View browsing activity
- See total time spent
- List of top 10 sites
- Auto-updates every 5 seconds

### Goals Tab
- Set daily productive hours
- Set break interval
- Auto-saves preferences

### Trends Tab
- Choose time range (7/30/90 days)
- View interactive charts
- See average & peak day stats

---

## 🐛 Troubleshooting

**Icon not showing?**
- Check chrome://extensions/
- Pin extension to toolbar

**Not tracking?**
- Reload extension (F5)
- Check service worker at extensions page
- Verify Developer mode is on

**Data not saving?**
- Clear local storage
- Reload extension
- Try again in new tab

---

## 💡 Tips

1. **Set Realistic Goals** - Start with 8 hours/day
2. **Review Weekly** - Check Trends tab
3. **Use Break Intervals** - Default 60 minutes works well
4. **Data Persistence** - Your data is safe locally

---

## 🔐 Privacy

- ✅ 100% Local - All data on your device
- ✅ No Cloud - No external servers
- ✅ No Tracking - Extension doesn't track you
- ✅ No Ads - Completely free

---

## 📊 How It Works

```
You Browse → Service Worker Tracks → Storage Saves → Popup Displays
```

Simple, automatic, private!

---

## 🚀 Ready to Go!

**Build**: `npm run build`  
**Load**: `chrome://extensions/` → Load unpacked → `dist/`  
**Track**: Click the 📊 icon and start!

---

## 📞 Need Help?

1. **Setup Issues** → See `INSTALLATION.md`
2. **API Questions** → See `API_DOCUMENTATION.md`
3. **Architecture** → See `BUILD_SUMMARY.md`
4. **Verification** → See `VERIFICATION_CHECKLIST.md`

---

**Happy Tracking! 📊**

Version: 1.0.0 | Chrome Manifest: V3
