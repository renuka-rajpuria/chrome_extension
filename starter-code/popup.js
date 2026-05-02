// Joyscroller Lite
// Bookmark saving and display logic

// Get references to DOM elements
const titleInput = document.getElementById('bookmark-title');
const urlInput = document.getElementById('bookmark-url');
const saveButton = document.getElementById('save-bookmark');
const saveCurrentTabButton = document.getElementById('save-current-tab');
const bookmarksList = document.getElementById('bookmarks-list');

// Load and display bookmarks when popup opens
document.addEventListener('DOMContentLoaded', () => {
  loadBookmarks();
});

// Save bookmark when button is clicked
saveButton.addEventListener('click', () => {
  const title = titleInput.value.trim();
  const url = urlInput.value.trim();

  // Validate inputs
  if (!title || !url) {
    alert('Please enter both a title and URL');
    return;
  }

  // Create bookmark object
  const bookmark = {
    id: Date.now(),
    title: title,
    url: url
  };

  // Get existing bookmarks and add new one
  chrome.storage.local.get(['bookmarks'], (result) => {
    const bookmarks = result.bookmarks || [];
    bookmarks.push(bookmark);

    // Save updated bookmarks
    chrome.storage.local.set({ bookmarks: bookmarks }, () => {
      // Clear input fields
      titleInput.value = '';
      urlInput.value = '';

      // Refresh display
      loadBookmarks();
    });
  });
});

// Save current tab when button is clicked
saveCurrentTabButton.addEventListener('click', () => {
  // Query for the active tab in the current window
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (tabs.length === 0) {
      alert('Could not get current tab information');
      return;
    }

    const currentTab = tabs[0];
    const bookmark = {
      id: Date.now(),
      title: currentTab.title,
      url: currentTab.url
    };

    // Get existing bookmarks and add new one
    chrome.storage.local.get(['bookmarks'], (result) => {
      const bookmarks = result.bookmarks || [];
      bookmarks.push(bookmark);

      // Save updated bookmarks
      chrome.storage.local.set({ bookmarks: bookmarks }, () => {
        // Refresh display
        loadBookmarks();
      });
    });
  });
});

// Load and display all bookmarks
function loadBookmarks() {
  chrome.storage.local.get(['bookmarks'], (result) => {
    const bookmarks = result.bookmarks || [];
    displayBookmarks(bookmarks);
  });
}

// Display bookmarks in the list
function displayBookmarks(bookmarks) {
  // Clear current list
  bookmarksList.innerHTML = '';

  // If no bookmarks, show message
  if (bookmarks.length === 0) {
    bookmarksList.innerHTML = '<p class="empty-message">No bookmarks saved yet</p>';
    return;
  }

  // Create list item for each bookmark
  bookmarks.forEach((bookmark) => {
    const bookmarkItem = document.createElement('div');
    bookmarkItem.className = 'bookmark-item';

    const bookmarkLink = document.createElement('a');
    bookmarkLink.href = bookmark.url;
    bookmarkLink.target = '_blank';
    bookmarkLink.textContent = bookmark.title;

    const deleteButton = document.createElement('button');
    deleteButton.className = 'delete-btn';
    deleteButton.textContent = 'Delete';
    deleteButton.addEventListener('click', () => deleteBookmark(bookmark.id));

    bookmarkItem.appendChild(bookmarkLink);
    bookmarkItem.appendChild(deleteButton);
    bookmarksList.appendChild(bookmarkItem);
  });
}

// Delete a bookmark by ID
function deleteBookmark(bookmarkId) {
  chrome.storage.local.get(['bookmarks'], (result) => {
    const bookmarks = result.bookmarks || [];
    const updatedBookmarks = bookmarks.filter((bookmark) => bookmark.id !== bookmarkId);

    chrome.storage.local.set({ bookmarks: updatedBookmarks }, () => {
      loadBookmarks();
    });
  });
}
