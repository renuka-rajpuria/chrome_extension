const titleInput = document.getElementById("bookmark-title");
const urlInput = document.getElementById("bookmark-url");
const saveButton = document.getElementById("save-bookmark");
const bookmarksList = document.getElementById("bookmarks-list");

function normalizeUrl(url) {
  if (!url.startsWith("http://") && !url.startsWith("https://")) {
    return `https://${url}`;
  }
  return url;
}

function loadBookmarks() {
  chrome.storage.local.get(["bookmarks"], function (result) {
    const bookmarks = result.bookmarks || [];
    showBookmarks(bookmarks);
  });
}

function showBookmarks(bookmarks) {
  bookmarksList.innerHTML = "";

  if (bookmarks.length === 0) {
    bookmarksList.innerHTML = '<p class="empty-state">No bookmarks saved yet.</p>';
    return;
  }

  bookmarks.forEach(function (bookmark) {
    const bookmarkLink = document.createElement("a");
    bookmarkLink.href = bookmark.url;
    bookmarkLink.textContent = bookmark.title;
    bookmarkLink.target = "_blank";
    bookmarkLink.className = "bookmark-item";
    bookmarksList.appendChild(bookmarkLink);
  });
}

function saveBookmark() {
  const title = titleInput.value.trim();
  const url = urlInput.value.trim();

  if (!title || !url) {
    alert("Please enter both a title and a URL.");
    return;
  }

  const newBookmark = { title: title, url: normalizeUrl(url) };

  chrome.storage.local.get(["bookmarks"], function (result) {
    const bookmarks = result.bookmarks || [];
    bookmarks.push(newBookmark);

    chrome.storage.local.set({ bookmarks: bookmarks }, function () {
      showBookmarks(bookmarks);
      titleInput.value = "";
      urlInput.value = "";
    });
  });
}

saveButton.addEventListener("click", saveBookmark);
loadBookmarks();
