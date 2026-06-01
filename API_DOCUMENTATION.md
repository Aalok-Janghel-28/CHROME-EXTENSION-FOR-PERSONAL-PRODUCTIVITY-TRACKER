# API Documentation

## Storage Module (`src/utils/storage.js`)

Complete reference for the storage utility functions used throughout the extension.

### Core Functions

#### `getTodayDate()`
Returns today's date as a string in ISO format.

```javascript
const dateStr = getTodayDate()
// Returns: "2025-01-15"
```

**Returns**: `string` - Date in YYYY-MM-DD format

---

#### `getDailyGoals()`
Retrieves user's daily productivity goals.

```javascript
const goals = await getDailyGoals()
// Returns: { dailyHours: 8, breakInterval: 60 }
```

**Returns**: `Promise<object>`
```javascript
{
  dailyHours: number,      // Target hours per day (1-24)
  breakInterval: number    // Break interval in minutes (15-120)
}
```

**Default values**: `{ dailyHours: 8, breakInterval: 60 }`

---

#### `setDailyGoals(goals)`
Saves user's daily productivity goals.

```javascript
await setDailyGoals({
  dailyHours: 10,
  breakInterval: 45
})
```

**Parameters**:
- `goals` (object):
  - `dailyHours` (number): 1-24
  - `breakInterval` (number): 15-120

**Returns**: `Promise<void>`

---

#### `getTodayVisits()`
Gets all site visits for today with time spent on each.

```javascript
const visits = await getTodayVisits()
// Returns: {
//   "github.com": 3600,
//   "stackoverflow.com": 1800,
//   "youtube.com": 900
// }
```

**Returns**: `Promise<object>`
- Keys: domain names (string)
- Values: time in seconds (number)

---

#### `recordSiteVisit(domain, timeSpent)`
Records time spent on a specific domain.

```javascript
await recordSiteVisit("github.com", 300)  // 5 minutes
```

**Parameters**:
- `domain` (string): Website domain (e.g., "github.com")
- `timeSpent` (number): Time in seconds

**Returns**: `Promise<void>`

**Note**: Time is cumulative. Calling twice adds to the total.

---

#### `getDailyStats()`
Gets daily statistics (total time, site count).

```javascript
const stats = await getDailyStats()
// Returns: {
//   totalTime: 5400,
//   siteCount: 2,
//   startTime: 1610668800000
// }
```

**Returns**: `Promise<object>`
```javascript
{
  totalTime: number,      // Total seconds today
  siteCount: number,      // Number of unique sites
  startTime: number       // Timestamp when tracking started
}
```

---

#### `updateDailyStats(stats)`
Updates daily statistics.

```javascript
await updateDailyStats({
  totalTime: 7200,
  siteCount: 5,
  startTime: Date.now()
})
```

**Parameters**:
- `stats` (object): Statistics object to save

**Returns**: `Promise<void>`

---

#### `getHistoricalData(daysBack)`
Retrieves productivity data for previous days.

```javascript
const last30Days = await getHistoricalData(30)
// Returns: [
//   {
//     date: "2024-12-15",
//     visits: { "github.com": 3600, ... },
//     stats: { totalTime: 5400, siteCount: 2 }
//   },
//   ...
// ]
```

**Parameters**:
- `daysBack` (number, default: 30): Number of days to retrieve

**Returns**: `Promise<Array>`
- Array of objects with:
  - `date` (string): YYYY-MM-DD
  - `visits` (object): Site visits for that day
  - `stats` (object): Daily statistics

---

#### `getCurrentSession()`
Gets current active session information.

```javascript
const session = await getCurrentSession()
// Returns: {
//   activeDomain: "github.com",
//   lastUpdated: "2025-01-15T10:30:00Z"
// }
```

**Returns**: `Promise<object>`
```javascript
{
  activeDomain: string|null,  // Current website domain
  lastUpdated: string|null    // ISO timestamp of last update
}
```

---

#### `updateCurrentSession(sessionData)`
Updates current session information.

```javascript
await updateCurrentSession({
  activeDomain: "github.com",
  lastUpdated: new Date().toISOString()
})
```

**Parameters**:
- `sessionData` (object): Session data to save

**Returns**: `Promise<void>`

---

#### `clearAllData()`
Clears all stored extension data.

```javascript
await clearAllData()
```

**⚠️ Warning**: This action cannot be undone!

**Returns**: `Promise<void>`

---

## Data Structures

### Site Visits Object
```javascript
{
  "2025-01-15": {
    "github.com": 3600,           // seconds
    "stackoverflow.com": 1800,
    "youtube.com": 900
  },
  "2025-01-14": {
    "github.com": 5400,
    "mail.google.com": 600
  }
}
```

### Daily Stats Object
```javascript
{
  "2025-01-15": {
    totalTime: 6300,              // total seconds
    siteCount: 3,                 // unique sites
    startTime: 1610668800000      // timestamp
  }
}
```

### Goals Object
```javascript
{
  dailyHours: 8,                  // 1-24
  breakInterval: 60               // 15-120 minutes
}
```

## Chrome APIs Used

### Chrome Tabs API
```javascript
// Monitor tab changes
chrome.tabs.onActivated.addListener((activeInfo) => {
  const tabId = activeInfo.tabId
  const windowId = activeInfo.windowId
})

// Get current active tab
chrome.tabs.query({ active: true }, (tabs) => {
  const currentTab = tabs[0]
  console.log(currentTab.url)  // Full URL
})
```

### Chrome Storage API
```javascript
// Read from storage
chrome.storage.local.get(['key'], (result) => {
  console.log(result.key)
})

// Write to storage
chrome.storage.local.set({ key: value })

// Listen for changes
chrome.storage.onChanged.addListener((changes, areaName) => {
  console.log('Storage changed:', changes)
})
```

## Service Worker API

### Background Monitoring
The service worker handles:
- Tab activation (`onActivated`)
- Tab updates (`onUpdated`)
- Tab removal (`onRemoved`)
- Periodic updates (every 5 seconds)

```javascript
// Listen for messages from popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'getSessionData') {
    sendResponse(sessionData)
  }
})
```

## Component API

### Dashboard Component
```javascript
import Dashboard from '../components/Dashboard'

// Shows three tabs: Today, Goals, Trends
<Dashboard />
```

### SiteTracker Component
```javascript
import SiteTracker from '../components/SiteTracker'

// Displays today's activity
<SiteTracker />
```

### GoalSetter Component
```javascript
import GoalSetter from '../components/GoalSetter'

// Allows setting daily goals
<GoalSetter />
```

### TrendViewer Component
```javascript
import TrendViewer from '../components/TrendViewer'

// Shows productivity trends
<TrendViewer />
```

## Usage Examples

### Complete Workflow Example
```javascript
import * as storage from '../utils/storage.js'

// Get today's data
const todayVisits = await storage.getTodayVisits()
const dailyStats = await storage.getDailyStats()

// Calculate total time
const totalSeconds = Object.values(todayVisits).reduce((a, b) => a + b, 0)
const hours = Math.floor(totalSeconds / 3600)
const minutes = Math.floor((totalSeconds % 3600) / 60)

console.log(`Today: ${hours}h ${minutes}m`)

// Check if goal is met
const goals = await storage.getDailyGoals()
const goalSeconds = goals.dailyHours * 3600
const goalMet = totalSeconds >= goalSeconds
```

### Track New Site
```javascript
const domain = new URL(tabUrl).hostname
const timeSpent = 300 // 5 minutes

await storage.recordSiteVisit(domain, timeSpent)
```

### Generate Weekly Report
```javascript
const weekData = await storage.getHistoricalData(7)

weekData.forEach(day => {
  console.log(`${day.date}: ${day.stats.totalTime}s`)
})

const avgTime = weekData.reduce((sum, day) => 
  sum + day.stats.totalTime, 0
) / 7

console.log(`Weekly average: ${avgTime}s`)
```

## Performance Notes

- **Storage Quota**: ~10MB per extension (stores years of data)
- **Sync Time**: <10ms for typical operations
- **Memory**: ~5-10MB extension footprint
- **Update Interval**: 5 seconds for background monitoring

## Error Handling

```javascript
try {
  const visits = await storage.getTodayVisits()
} catch (error) {
  console.error('Storage error:', error)
  // Handle gracefully
}
```

## Best Practices

1. **Always use async/await**
   ```javascript
   const goals = await storage.getDailyGoals()
   ```

2. **Handle storage errors**
   ```javascript
   try {
     await storage.recordSiteVisit(domain, time)
   } catch (e) {
     console.error('Failed to record visit:', e)
   }
   ```

3. **Cache data when possible**
   ```javascript
   const goals = await storage.getDailyGoals()
   // Reuse goals instead of fetching again
   ```

4. **Batch updates**
   ```javascript
   // Instead of multiple small updates
   // Collect changes and update once
   ```

---

**Last Updated**: January 2025  
**Version**: 1.0.0
