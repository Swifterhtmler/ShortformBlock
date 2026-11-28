// Check if the extension was just installed
browser.runtime.onInstalled.addListener(() => {
  browser.storage.local.set({ installDate: Date.now() });
});

