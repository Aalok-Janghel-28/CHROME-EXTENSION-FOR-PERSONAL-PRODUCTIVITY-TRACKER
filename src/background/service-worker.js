/**
 * Background Service Worker
 * Monitors tab activity and tracks time spent on websites
 */

import {
  getTodayVisits,
  recordSiteVisit,
  getDailyStats,
  updateDailyStats,
  getCurrentSession,
  updateCurrentSession,
} from '../utils/storage.js';

// Get domain from URL
const getDomain = (url) => {
  try {
    const urlObj = new URL(url);
    return urlObj.hostname || 'unknown';
  } catch {
    return 'unknown';
  }
};

// Track active tab time
let lastActiveTab = null;
let lastActiveTime = null;
let timeoutId = null;

const recordTabTime = async () => {
  if (!lastActiveTab || !lastActiveTime) return;

  const now = Date.now();
  const timeSpent = Math.round((now - lastActiveTime) / 1000); // in seconds

  if (timeSpent > 1) {
    // Only record if more than 1 second
    const domain = getDomain(lastActiveTab.url);
    await recordSiteVisit(domain, timeSpent);

    // Update daily stats
    const stats = await getDailyStats();
    const visits = await getTodayVisits();
    stats.totalTime = Object.values(visits).reduce((a, b) => a + b, 0);
    stats.siteCount = Object.keys(visits).length;
    await updateDailyStats(stats);
  }

  lastActiveTime = now;
};

// Schedule periodic recording (every 5 seconds)
const startTracking = () => {
  if (timeoutId) clearInterval(timeoutId);
  timeoutId = setInterval(recordTabTime, 5000);
};

const setActiveTab = async (tab) => {
  if (!tab?.url) return;

  lastActiveTab = tab;
  lastActiveTime = Date.now();

  const domain = getDomain(tab.url);
  const session = await getCurrentSession();
  session.activeDomain = domain;
  session.lastUpdated = new Date().toISOString();
  await updateCurrentSession(session);
};

const initializeActiveTab = async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  await setActiveTab(tab);
  startTracking();
};

// Handle tab activation
chrome.tabs.onActivated.addListener(async (activeInfo) => {
  const tab = await chrome.tabs.get(activeInfo.tabId);

  // Record time from previous tab
  if (lastActiveTab && lastActiveTab.url) {
    await recordTabTime();
  }

  await setActiveTab(tab);
  startTracking();
});

// Handle tab updates (URL change)
chrome.tabs.onUpdated.addListener(async (tabId, changeInfo, tab) => {
  if (changeInfo.status === 'complete' && tab.active) {
    // Record time from previous tab
    if (lastActiveTab && lastActiveTab.url) {
      await recordTabTime();
    }

    await setActiveTab(tab);
  }
});

// Handle tab removal
chrome.tabs.onRemoved.addListener(async (tabId) => {
  if (lastActiveTab && lastActiveTab.id === tabId) {
    await recordTabTime();
    lastActiveTab = null;
    lastActiveTime = null;
  }
});

// Initialize on startup
chrome.runtime.onStartup.addListener(() => {
  console.log('Productivity Tracker: Service worker started');
  void initializeActiveTab();
});

// Handle messages from popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'getSessionData') {
    getCurrentSession().then(sendResponse);
    return true;
  }
  if (request.action === 'getTodayData') {
    Promise.all([getTodayVisits(), getDailyStats()]).then(([visits, stats]) => {
      sendResponse({ visits, stats });
    });
    return true;
  }
});

// Start tracking on service worker activation
void initializeActiveTab();
