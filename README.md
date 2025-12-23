# Clear Site Data Extension

Extension Chrome để xóa dữ liệu trang web nhanh chóng với menu chuột phải, tương tự như tính năng "Clear Site Data" của Google Chrome.

## Tính năng

- ✅ **Menu chuột phải**: Click chuột phải trên bất kỳ trang web nào để xóa dữ liệu
- ✅ **Xóa tất cả**: Xóa cookies, cache, storage, và IndexedDB cùng lúc
- ✅ **Xóa từng loại**: Chọn xóa riêng cookies, cache, storage, hoặc IndexedDB
- ✅ **Popup UI**: Giao diện popup đẹp mắt với các nút bấm tiện lợi
- ✅ **Thông báo**: Hiển thị thông báo khi xóa thành công

## Cài đặt

### Bước 1: Tạo Icons

Extension cần các file icon. Bạn có thể:

**Cách 1: Sử dụng icon có sẵn**
- Tạo thư mục `icons` trong thư mục extension
- Thêm các file: `icon16.png`, `icon48.png`, `icon128.png`
- Hoặc tải icon từ [Flaticon](https://www.flaticon.com/) hoặc [Icons8](https://icons8.com/)

**Cách 2: Tạo icon đơn giản**
- Mở [Favicon Generator](https://favicon.io/) hoặc công cụ tương tự
- Tạo icon với kích thước 128x128px
- Export ra các kích thước: 16x16, 48x48, 128x128
- Đặt tên và lưu vào thư mục `icons`

**Cách 3: Sử dụng icon tạm thời**
- Tạo thư mục `icons`
- Copy bất kỳ file PNG nào và đổi tên thành `icon16.png`, `icon48.png`, `icon128.png`

### Bước 2: Load Extension vào Chrome

1. Mở Chrome và vào `chrome://extensions/`
2. Bật **Developer mode** (góc trên bên phải)
3. Click **Load unpacked**
4. Chọn thư mục `clear-site-data-extension`
5. Extension sẽ xuất hiện trong danh sách

## Sử dụng

### Cách 1: Menu chuột phải

1. Vào bất kỳ trang web nào
2. Click chuột phải
3. Chọn **"Clear Site Data"**
4. Chọn loại dữ liệu muốn xóa:
   - **Clear All Data**: Xóa tất cả
   - **Clear Cookies**: Chỉ xóa cookies
   - **Clear Cache**: Chỉ xóa cache
   - **Clear Storage**: Chỉ xóa localStorage & sessionStorage
   - **Clear IndexedDB**: Chỉ xóa IndexedDB

### Cách 2: Popup Extension

1. Click vào icon extension trên thanh công cụ
2. Chọn nút tương ứng với loại dữ liệu muốn xóa
3. Trang sẽ tự động reload sau khi xóa

## Cấu trúc thư mục

```
clear-site-data-extension/
├── manifest.json          # Cấu hình extension
├── background.js          # Service worker xử lý context menu
├── content.js             # Script chạy trên trang web
├── popup.html             # Giao diện popup
├── popup.js               # Logic popup
├── icons/                 # Thư mục chứa icons
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
└── README.md              # File này
```

## Permissions

Extension yêu cầu các quyền sau:

- `contextMenus`: Để tạo menu chuột phải
- `browsingData`: Để xóa cookies, cache, IndexedDB
- `tabs`: Để lấy thông tin tab hiện tại
- `activeTab`: Để truy cập tab đang active
- `<all_urls>`: Để có thể xóa dữ liệu trên mọi trang web

## Lưu ý

- Extension sẽ reload trang sau khi xóa dữ liệu
- Một số trang web có thể yêu cầu đăng nhập lại sau khi xóa cookies
- Xóa cache có thể làm trang web tải chậm hơn lần đầu

## Phát triển

### Test extension

1. Load extension vào Chrome (theo hướng dẫn trên)
2. Mở Developer Tools cho extension: `chrome://extensions/` → Click "Inspect views: service worker"
3. Test các tính năng trên trang web bất kỳ

### Debug

- **Background script**: Mở `chrome://extensions/` → Inspect views: service worker
- **Content script**: Mở DevTools của trang web (F12)
- **Popup**: Click chuột phải vào popup → Inspect

## License

MIT License - Tự do sử dụng và chỉnh sửa

