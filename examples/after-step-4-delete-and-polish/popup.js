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

function getBookmarks(callback) {
  chrome.storage.local.get(["bookmarks"], function (result) {
    callback(result.bookmarks || []);
  });
}

function saveBookmarks(bookmarks, callback) {
  chrome.storage.local.set({ bookmarks: bookmarks }, callback);
}

function loadBookmarks() {
  getBookmarks(showBookmarks);
}

function showBookmarks(bookmarks) {
  bookmarksList.innerHTML = "";

  if (bookmarks.length === 0) {
    bookmarksList.innerHTML = '<p class="empty-state">No bookmarks saved yet.</p>';
    return;
  }

  bookmarks.forEach(function (bookmark, index) {
    const bookmarkItem = document.createElement("div");
    bookmarkItem.className = "bookmark-item";

    const bookmarkLink = document.createElement("a");
    bookmarkLink.href = bookmark.url;
    bookmarkLink.textContent = bookmark.title;
    bookmarkLink.target = "_blank";

    const bookmarkUrl = document.createElement("span");
    bookmarkUrl.textContent = bookmark.url;

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.className = "delete-button";
    deleteButton.addEventListener("click", function () {
      deleteBookmark(index);
    });

    const textWrap = document.createElement("div");
    textWrap.className = "bookmark-text";
    textWrap.appendChild(bookmarkLink);
    textWrap.appendChild(bookmarkUrl);

    bookmarkItem.appendChild(textWrap);
    bookmarkItem.appendChild(deleteButton);
    bookmarksList.appendChild(bookmarkItem);
  });
}

function saveBookmark() {
  const title = titleInput.value.trim();
  const url = urlInput.value.trim();

  if (!title || !url) {
    alert("Please enter both a title and a URL.");
    return;
  }

  const newBookmark = {
    title: title,
    url: normalizeUrl(url),
    createdAt: new Date().toISOString()
  };

  getBookmarks(function (bookmarks) {
    bookmarks.unshift(newBookmark);
    saveBookmarks(bookmarks, function () {
      showBookmarks(bookmarks);
      titleInput.value = "";
      urlInput.value = "";
    });
  });
}

function deleteBookmark(indexToDelete) {
  getBookmarks(function (bookmarks) {
    const updatedBookmarks = bookmarks.filter(function (_, index) {
      return index !== indexToDelete;
    });

    saveBookmarks(updatedBookmarks, function () {
      showBookmarks(updatedBookmarks);
    });
  });
}

saveButton.addEventListener("click", saveBookmark);
loadBookmarks();
