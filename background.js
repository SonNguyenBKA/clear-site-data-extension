// Tạo context menu khi extension được cài đặt
chrome.runtime.onInstalled.addListener(() => {
  // Xóa menu cũ nếu có
  chrome.contextMenus.removeAll(() => {
    // Tạo menu duy nhất: Clear Site Data
    chrome.contextMenus.create({
      id: "clearSiteData",
      title: "Clear Site Data",
      contexts: ["page", "frame"]
    });
  });
});

// Xử lý khi click vào context menu
chrome.contextMenus.onClicked.addListener(async (info, tab) => {
  if (!tab || !tab.url || info.menuItemId !== "clearSiteData") {
    return;
  }

  try {
    const url = new URL(tab.url);
    const origin = url.origin;

    // Xóa tất cả dữ liệu
    await clearAllData(origin);

    // Reload tab hiện tại trước
    chrome.tabs.reload(tab.id).catch(err => {
      console.error("Lỗi khi reload tab:", err);
    });

    // Reload tất cả các tabs khác của origin này
    const allTabs = await chrome.tabs.query({ url: `${origin}/*` });
    allTabs.forEach(t => {
      if (t.id !== tab.id) { // Không reload tab hiện tại 2 lần
        chrome.tabs.reload(t.id).catch(() => {
          // Tab có thể đã đóng - bỏ qua lỗi
        });
      }
    });

    // Thông báo cho user (sau khi reload để không bị mất)
    setTimeout(() => {
      chrome.tabs.sendMessage(tab.id, {
        action: "showNotification",
        message: "Đã xóa dữ liệu thành công!"
      }).catch(() => {
        // Nếu không có content script, bỏ qua
      });
    }, 500);
  } catch (error) {
    console.error("Lỗi khi xóa dữ liệu:", error);
    // Vẫn reload dù có lỗi
    chrome.tabs.reload(tab.id).catch(() => {});
  }
});

// Hàm xóa tất cả dữ liệu (tối ưu - chạy song song)
async function clearAllData(origin) {
  const origins = [origin];
  
  // Query tabs một lần duy nhất
  const tabsPromise = chrome.tabs.query({ url: `${origin}/*` });
  
  // Chạy tất cả các thao tác xóa song song
  await Promise.all([
    // Xóa cookies
    chrome.browsingData.removeCookies({
      origins: origins
    }),
    
    // Xóa cache
    chrome.browsingData.removeCache({
      origins: origins
    }),
    
    // Xóa IndexedDB
    chrome.browsingData.remove({
      origins: origins,
      since: 0
    }, {
      indexedDB: true
    }),
    
    // Xóa localStorage và sessionStorage thông qua content script
    tabsPromise.then(async (tabs) => {
      // Gửi message đến tất cả tabs song song
      await Promise.allSettled(
        tabs.map(tab => 
          chrome.tabs.sendMessage(tab.id, { action: "clearStorage" })
            .catch(() => {
              // Tab có thể không có content script - bỏ qua lỗi
            })
        )
      );
    })
  ]);
}

