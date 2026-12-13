const shortsShelfSelector = [
  "ytd-rich-shelf-renderer[is-shorts]",
  "grid-shelf-view-model:has(ytm-shorts-lockup-view-model)",
  "yt-horizontal-list-renderer:has(ytm-shorts-lockup-view-model-v2)"
].join(", ");

function removeShortsShelves() {
  for (const shelf of document.querySelectorAll(shortsShelfSelector)) {
    shelf.remove();
  }
}

removeShortsShelves();

const observer = new MutationObserver(removeShortsShelves);
observer.observe(document.body, { childList: true, subtree: true });