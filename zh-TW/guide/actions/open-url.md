# 開啟網址 {#打开网址}

讓手勢直接開啟一個網址，還能把你選取的文字帶進網址裡，用來快速搜尋。在動作網格里點「開啟網址」即可選擇。

<FeatureVideo id="actions-open-url" />

## 設定步驟 {#设置步骤}

1. 編輯手勢，在「執行動作」裡點「開啟網址」。
2. 在「網址」一欄填寫完整網址，例如 `https://www.example.com`。新建時預設是 `https://www.google.com/search?q={selection}`。
3. 點擊「測試」檢查是否能正常開啟，再點「儲存」。

網址會用 Windows 的預設瀏覽器開啟。想換瀏覽器，請在 Windows 設定的預設應用程式裡修改，NextGestures 裡沒有單獨指定瀏覽器的選項。macOS 上同樣用系統的預設瀏覽器開啟。

## 用 {selection} 搜尋選取的文字 {#用-selection-搜索选中的文字}

在網址裡寫上 `{selection}`，觸發手勢時它會被替換成你目前選取的文字。

工作過程：

1. NextGestures 向目前前景視窗傳送一次 <Keys k="Ctrl+C" />，複製你選取的內容。
2. 讀取到的文字去掉首尾空白，並自動做網址編碼，所以中文、空格、`&` 等字元都可以放心使用，不需要自己轉換。
3. 剪貼簿裡原來的文字會被還原。

最多等待約 0.5 秒來擷取文字。

macOS 上的擷取方式不同：NextGestures 先透過輔助使用直接讀取選取的文字，不經過剪貼簿；讀不到時才模擬 <Keys k="⌘+C" />，最多等待約 1 秒，讀完後把剪貼簿還原，圖片等非文字內容也會還原。

### 例子

| 想搜尋的網站 | 網址寫法 |
| --- | --- |
| Google | `https://www.google.com/search?q={selection}` |
| 百度 | `https://www.baidu.com/s?wd={selection}` |
| Bing | `https://www.bing.com/search?q={selection}` |

先在網頁或文件裡選取一段文字，再做手勢，瀏覽器就會開啟搜尋結果頁。

## 注意事項 {#注意事项}

::: warning注意
擷取文字是靠模擬 <Keys k="Ctrl+C" /> 實現的，所以沒有選取任何文字、或所在程式不回應 <Keys k="Ctrl+C" /> 時，`{selection}` 會被替換為空，搜尋頁會以空關鍵詞開啟。另外，在 Windows 上，如果剪貼簿裡原本放的不是文字（例如一張圖片），擷取文字後不會被還原。
:::

- 網址無法開啟時（例如格式不對、系統找不到能開啟它的程式），螢幕上會彈出一條簡短的錯誤提示。
- 網址裡沒有 `{selection}` 時，不會觸發擷取文字，直接開啟該網址，不會動剪貼簿。
- 網址也可以是其他能被 Windows 辨識的連結，但日常使用建議填寫以 `https://` 開頭的完整網址。

::: tip 不想開啟瀏覽器？
要在背景呼叫介面、Webhook，或者用 POST 傳送選取的文字，請用 [HTTP 請求](/zh-TW/guide/actions/http-request)。
:::
