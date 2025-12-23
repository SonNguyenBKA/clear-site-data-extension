// Lấy URL của tab hiện tại
chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
  if (tabs[0]) {
    const url = tabs[0].url;
    try {
      const urlObj = new URL(url);
      document.getElementById('currentUrl').textContent = urlObj.origin;
    } catch (e) {
      document.getElementById('currentUrl').textContent = url;
    }
  }
});

// Hàm hiển thị thông báo
function showNotification(message) {
  const notification = document.getElementById('notification');
  notification.textContent = message;
  notification.classList.add('show');
  
  setTimeout(() => {
    notification.classList.remove('show');
  }, 2000);
}

// Hàm xóa tất cả dữ liệu
async function clearAllData() {
  try {
    const tabs = await chrome.tabs.query({ active: true, currentWindow: true });
    if (!tabs[0] || !tabs[0].url) {
      showNotification('Không thể lấy thông tin trang web');
      return;
    }

    const url = new URL(tabs[0].url);
    const origin = url.origin;

    // Xóa tất cả dữ liệu
    await clearAllDataForOrigin(origin);
    showNotification('✅ Đã xóa tất cả dữ liệu!');

    // Reload tab hiện tại trước
    chrome.tabs.reload(tabs[0].id).catch(err => {
      console.error('Lỗi khi reload tab:', err);
    });

    // Reload tất cả các tabs khác của origin này
    const allTabs = await chrome.tabs.query({ url: `${origin}/*` });
    allTabs.forEach(t => {
      if (t.id !== tabs[0].id) { // Không reload tab hiện tại 2 lần
        chrome.tabs.reload(t.id).catch(() => {
          // Tab có thể đã đóng - bỏ qua lỗi
        });
      }
    });
  } catch (error) {
    console.error('Lỗi:', error);
    showNotification('❌ Có lỗi xảy ra!');
  }
}

// Hàm xóa tất cả dữ liệu (tối ưu - chạy song song)
async function clearAllDataForOrigin(origin) {
  // Query tabs một lần duy nhất
  const tabsPromise = chrome.tabs.query({ url: `${origin}/*` });
  
  // Chạy tất cả các thao tác xóa song song
  await Promise.all([
    // Xóa cookies
    chrome.browsingData.removeCookies({ origins: [origin] }),
    
    // Xóa cache
    chrome.browsingData.removeCache({ origins: [origin] }),
    
    // Xóa IndexedDB
    chrome.browsingData.remove({
      origins: [origin],
      since: 0
    }, {
      indexedDB: true
    }),
    
    // Xóa localStorage và sessionStorage thông qua content script
    tabsPromise.then(async (tabs) => {
      // Gửi message đến tất cả tabs song song
      await Promise.allSettled(
        tabs.map(tab => 
          chrome.tabs.sendMessage(tab.id, { action: 'clearStorage' })
            .catch(() => {
              // Tab có thể không có content script - bỏ qua lỗi
            })
        )
      );
    })
  ]);
}

// Event listener
document.getElementById('clearAll').addEventListener('click', () => clearAllData());

