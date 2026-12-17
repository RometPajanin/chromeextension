function setShortsHidden(hideShorts) {
  document.documentElement.toggleAttribute("data-yt-shorts-blocker", hideShorts);
}

let settingChanged = false;

chrome.storage.local.onChanged.addListener(({ hideShorts }) => {
  if (hideShorts) {
    settingChanged = true;
    setShortsHidden(hideShorts.newValue !== false);
  }
});

chrome.storage.local.get({ hideShorts: true }, ({ hideShorts } = {}) => {
  if (chrome.runtime.lastError) {
    hideShorts = true;
  }
  if (!settingChanged) {
    setShortsHidden(hideShorts !== false);
  }
});
