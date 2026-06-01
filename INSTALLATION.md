# Installation & Setup Guide

## Prerequisites

Before you start, make sure you have:
- **Node.js** (version 16 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Google Chrome** or Chromium-based browser
- **Basic familiarity** with command line/terminal

## Step 1: Project Setup

### 1.1 Navigate to Project Directory
Open your terminal/command prompt and navigate to the project folder:
```bash
cd "path/to/Personal_Productivity_Tracker"
```

### 1.2 Install Dependencies
Install all required npm packages:
```bash
npm install
```
This will create a `node_modules` folder with all dependencies.

## Step 2: Build the Extension

Build the extension for production:
```bash
npm run build
```

This creates an optimized `dist/` folder with:
- `manifest.json` - Extension configuration
- `popup.html` & `popup.js` - UI files
- `src/background/service-worker.js` - Background service
- `icons/` - Extension icons
- CSS and utility files

## Step 3: Load Extension in Chrome

### 3.1 Open Extensions Page
1. Open Google Chrome
2. Go to `chrome://extensions/` (copy and paste in address bar)
3. You should see an "Extensions" page

### 3.2 Enable Developer Mode
- Toggle the **"Developer mode"** switch (top-right corner)
- You'll see new buttons appear

### 3.3 Load Unpacked Extension
1. Click **"Load unpacked"** button
2. Navigate to your project's `dist/` folder
3. Select the `dist` folder and click **"Open"** or **"Select Folder"**

### 3.4 Verify Installation
- You should see "Personal Productivity Tracker" listed on the Extensions page
- Look for the extension icon (📊) in your Chrome toolbar
- If not visible, click the puzzle icon in toolbar and pin the extension

## Step 4: Verify It Works

1. Click the extension icon in your toolbar
2. You should see the Productivity Tracker popup (600x700px)
3. Three tabs should be visible: "Today", "Goals", "Trends"
4. The popup should show "Loading..." briefly, then display content

## Development Workflow

### For Development (with hot reload)

1. **Keep the extension loaded** as described above

2. **Start dev server**:
   ```bash
   npm run dev
   ```

3. **Make code changes** - Vite will auto-rebuild

4. **Reload extension** in Chrome:
   - Go to chrome://extensions/
   - Click the reload icon for the extension
   - Your changes appear immediately

### For Production Build

```bash
npm run build
```

Creates optimized production build in `dist/`.

## File Structure Explained

```
dist/                          # Built extension (what Chrome loads)
├── manifest.json              # Configuration
├── popup.html                 # Main popup file
├── popup.js                   # React app (bundled)
├── src/background/
│   └── service-worker.js      # Background task monitoring
├── icons/                     # Extension icons
│   ├── icon-16.svg
│   ├── icon-48.svg
│   └── icon-128.svg
└── assets/                    # CSS and other resources
```

## Common Tasks

### View Service Worker Logs
1. Go to `chrome://extensions/`
2. Find "Personal Productivity Tracker"
3. Click "service-worker.js" under "Service Workers"
4. DevTools console opens showing logs

### Clear Extension Data
1. Open popup
2. (Future: Add reset button)
3. Or manually clear at chrome://extensions/ → Details → Clear data

### Update Extension After Changes

When you modify code:

```bash
# 1. Make changes to source files
# 2. Rebuild
npm run build

# 3. Reload in Chrome
# Go to chrome://extensions/ and click reload button
```

### Check for Errors

Press `F12` while popup is open to see:
- JavaScript errors
- Network activity
- Console messages
- Storage contents (Application tab)

## Troubleshooting

### Extension Icon Not Showing
- Check chrome://extensions/ to verify it's installed
- Icon might be in "More actions" menu (⋯ icon in toolbar)
- Right-click toolbar icon, select "Show in toolbar"

### Popup Won't Open
- Verify extension is enabled (toggle at chrome://extensions/)
- Check "Details" to see any errors
- Click reload button on extensions page
- Clear browser cache (Ctrl+Shift+Delete)

### Service Worker Not Running
- Go to chrome://extensions/
- Click "Details" for the extension
- Scroll to "Service Workers" section
- Click the service worker link to open DevTools
- Check for red error messages

### Data Not Saving
- Check Storage limit (usually 10MB)
- Open DevTools (F12) → Application → Local Storage
- Look for extension entries
- Try clearing and reloading

### Popup Content Blank
- Reload extension
- Check console for JavaScript errors (F12)
- Verify `popup.html` exists in dist/ folder
- Clear browser cache

## Browser Compatibility

| Browser | Support | Notes |
|---------|---------|-------|
| Chrome | ✅ Full | Manifest V3 native support |
| Edge | ✅ Full | Also supports Manifest V3 |
| Brave | ✅ Full | Chromium-based |
| Opera | ✅ Full | Chromium-based |
| Firefox | ⚠️ Partial | Would need Manifest V2 adaptation |

## Performance Tips

1. **Initial Load**: Extension checks storage on startup (~100ms)
2. **Tab Monitoring**: Service worker checks every 5 seconds
3. **Memory**: Typically uses 5-10MB RAM
4. **Storage**: Default limit 10MB per extension (tracks years of data)

## Security Considerations

The extension requires these permissions for tracking:
- `tabs` - Read tab URLs
- `storage` - Save data locally
- `<all_urls>` - Access tab data on all sites

**No data** leaves your device or connects to external servers.

## Next Steps

1. **Set Daily Goals**
   - Click "Goals" tab
   - Set your daily productive hours
   - Set break interval

2. **Monitor Activity**
   - Click "Today" tab
   - Watch real-time updates as you browse

3. **View Trends**
   - Click "Trends" tab
   - Analyze 7/30/90-day patterns
   - Identify productivity patterns

## Getting Help

If you encounter issues:

1. **Check Console** (F12)
   - Look for red error messages
   - Read error details

2. **Check Service Worker**
   - chrome://extensions/ → Service Workers
   - Click service worker link
   - View logs and errors

3. **Common Solutions**
   - Reload extension
   - Clear browser cache
   - Disable other extensions
   - Try incognito mode

## Advanced Development

### Modify Extension Icon
Replace SVG files in `public/icons/`:
- `icon-16.svg` - Toolbar icon
- `icon-48.svg` - Extensions menu
- `icon-128.svg` - Chrome Web Store

### Customize Colors
Edit `src/styles/popup.css` to change:
```css
--primary-color: #6366f1;      /* Main color */
--secondary-color: #ec4899;    /* Accent color */
--text-dark: #111827;          /* Text color */
```

### Add New Features
1. Create component in `src/components/`
2. Add styles in `src/styles/`
3. Update `Dashboard.jsx` to include it
4. Rebuild with `npm run build`

## Useful Resources

- [Chrome Extension Docs](https://developer.chrome.com/docs/extensions/)
- [Chrome Storage API](https://developer.chrome.com/docs/extensions/reference/storage/)
- [Chrome Tabs API](https://developer.chrome.com/docs/extensions/reference/tabs/)
- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vitejs.dev/)

---

**Happy tracking! 📊**
