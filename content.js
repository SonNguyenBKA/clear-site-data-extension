// Content script để xóa localStorage và sessionStorage
// và hiển thị thông báo

// Bỏ text selection khi chuột phải
(function() {
  // Clear selection khi context menu xuất hiện (chuột phải)
  document.addEventListener('contextmenu', (e) => {
    // Clear selection ngay khi chuột phải
    if (window.getSelection) {
      const selection = window.getSelection();
      if (selection.rangeCount > 0) {
        selection.removeAllRanges();
      }
    }
    // Clear selection của document
    if (document.selection && document.selection.empty) {
      document.selection.empty();
    }
  });
  
  // Clear selection khi bắt đầu right-click
  document.addEventListener('mousedown', (e) => {
    if (e.button === 2) { // Right mouse button
      setTimeout(() => {
        if (window.getSelection) {
          const selection = window.getSelection();
          if (selection.rangeCount > 0) {
            selection.removeAllRanges();
          }
        }
        if (document.selection && document.selection.empty) {
          document.selection.empty();
        }
      }, 0);
    }
  });
})();

// Lắng nghe message từ background script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "clearStorage") {
    try {
      // Xóa localStorage
      localStorage.clear();
      
      // Xóa sessionStorage
      sessionStorage.clear();
      
      sendResponse({ success: true });
      window.location.reload(); // Reload trang hiện tại
    } catch (error) {
      console.error("Lỗi khi xóa storage:", error);
      sendResponse({ success: false, error: error.message });
    }
    return true; // Giữ channel mở cho async response
  }

  if (request.action === "showNotification") {
    showNotification(request.message);
    sendResponse({ success: true });
    return true;
  }
});

// Hàm hiển thị thông báo
function showNotification(message) {
  // Tạo element thông báo
  const notification = document.createElement("div");
  notification.textContent = message;
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: #4CAF50;
    color: white;
    padding: 16px 24px;
    border-radius: 8px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    z-index: 10000;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
    font-size: 14px;
    animation: slideIn 0.3s ease-out;
  `;

  // Thêm animation
  const style = document.createElement("style");
  style.textContent = `
    @keyframes slideIn {
      from {
        transform: translateX(100%);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }
    @keyframes slideOut {
      from {
        transform: translateX(0);
        opacity: 1;
      }
      to {
        transform: translateX(100%);
        opacity: 0;
      }
    }
  `;
  document.head.appendChild(style);

  document.body.appendChild(notification);

  // Tự động xóa sau 3 giây
  setTimeout(() => {
    notification.style.animation = "slideOut 0.3s ease-out";
    setTimeout(() => {
      notification.remove();
      style.remove();
    }, 300);
  }, 3000);
}

