const toggle = document.querySelector("#hide-shorts");
const error = document.querySelector("#setting-error");

function showError(message) {
  error.textContent = message;
  error.hidden = false;
}

async function loadSetting() {
  try {
    const { hideShorts } = await chrome.storage.local.get({ hideShorts: true });
    toggle.checked = hideShorts;
    toggle.disabled = false;
  } catch {
    showError("Couldn’t load the setting. Reopen this popup to try again.");
  }
}

toggle.addEventListener("change", async () => {
  const hideShorts = toggle.checked;
  toggle.disabled = true;
  error.hidden = true;

  try {
    await chrome.storage.local.set({ hideShorts });
  } catch {
    toggle.checked = !hideShorts;
    showError("Couldn’t save the setting. Try again.");
  } finally {
    toggle.disabled = false;
  }
});

loadSetting();
