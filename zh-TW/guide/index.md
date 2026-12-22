---
description: "NextGestures 快速上手：在 Windows 或 macOS 上下載安裝這款滑鼠手勢工具，跟著新手教學或幾步操作畫出第一個手勢，瞭解一條手勢由哪些部分組成。"
---

<script setup>
import { useDownload } from '../../.vitepress/theme/download'
const { windows, apple } = useDownload()
</script>

# 快速上手

首次啟動時，可以跟隨新手教學在主視窗練習。以後開啟[說明](./settings/feedback)，點「開啟教學」即可重看任一章節。

NextGestures 是一個常駐背景的滑鼠手勢工具，支援 Windows 和 macOS。按住滑鼠按鍵畫一筆、在螢幕邊角滾一下滾輪，或者按一個快速鍵，就能開啟程式、按下組合鍵、開啟網頁、傳送 HTTP 請求、截圖貼圖螢幕錄影，或者把選取的文字交給 AI 處理。

**v2.0.6** · [選擇軌跡回應模式](./settings/appearance#response) · [降低背景記憶體用量](../topics/faq#memory) · [排查第一筆延遲](../topics/faq#first-stroke)

初次使用？從「說明 → 新手教學」開啟章節選單，先認識介面，再跟著示範畫一個 N。學完一章後可回到選單繼續或重看。

下面用「關閉瀏覽器目前分頁」做第一個例子，幾分鐘就能完成。

## 安裝 {#安装}

### Windows

1. <a :href="windows">Windows x64 (.exe)</a>，下載 Windows 安裝包並執行。
2. 啟動後，NextGestures 會待在工作列右下角的系統匣裡。單擊系統匣圖示開啟主視窗。

關閉主視窗只是收回系統匣，程式仍在背景執行。要徹底結束，右鍵系統匣圖示選「結束」。

### macOS

macOS 版同時支援 Apple 晶片和 Intel 處理器的 Mac，需要 macOS 12 或更新版本，已通過 Apple 簽署與公證。

1. <a :href="apple">macOS Universal (.dmg)</a>，開啟後把 NextGestures 拖進「應用程式」檔案夾。
2. 從「應用程式」啟動 NextGestures。按一下選單列圖示開啟設定，按右鍵可暫停手勢和快速鍵或結束程式。想在開啟設定時也隱藏 Dock 圖示，請參閱[僅在選單列顯示](./settings/toggle#menu-bar)。
3. 首次執行時，在「系統設定 → 隱私權與安全性」中為 NextGestures 開啟以下權限：

| 權限 | 用途 |
| --- | --- |
| 輔助使用 | 辨識滑鼠手勢、模擬按鍵 |
| 輸入監控 | 監聽全域的鍵盤和滑鼠事件 |
| 螢幕錄製（新版 macOS 稱為「螢幕與系統音訊錄製」） | 截圖和區域螢幕錄影 |

缺少哪項權限，主視窗上方就會顯示對應的提示列，點提示列上的「開啟系統設定」可以直接跳到相應的設定頁。授權後提示列會自動消失。

關閉主視窗後，NextGestures 仍在背景執行。要再次開啟主視窗，可以單擊選單列圖示，也可以在「應用程式」裡再次開啟 NextGestures。

## 錄製第一個手勢 {#录制第一个手势}

1. 在主視窗左側導覽選「手勢」，再在設定組清單裡選取「全域」。
2. 點工具列上的「新增手勢」，在面板上方填寫名稱，例如「關閉分頁」。
3. 在「滑鼠軌跡」點「錄製」，按住滑鼠右鍵先向下、再向右畫一個「L」，然後放開。錄製區會顯示你畫的形狀，「按住」一欄自動選取「右鍵」。
4. 在下方「執行動作」裡點「傳送按鍵」，再點「錄製快速鍵」，按下 <Keys k="Ctrl+W" />（macOS 上按 <Keys k="⌘+W" />）。
5. 點右下角「儲存」。
6. 回到瀏覽器，開啟一個測試分頁，按住右鍵畫出同樣的「L」，放開後分頁就會被關閉。

![錄好「L」軌跡、選擇傳送按鍵 Ctrl+W 的編輯面板](/images/ui/pane-mouse.png){.shot .narrow}

<p class="shot-cap">錄好軌跡、選好動作後的編輯面板</p>

如果沒有反應，先確認：左側導覽底部的「手勢辨識」已開啟；這條手勢沒有被停用；瀏覽器沒有被設為[交給程式內建手勢](/zh-TW/guide/profiles/passthrough)。macOS 上還要確認已授予輔助使用和輸入監控權限。

::: tip 也可以用鍵盤觸發
同一條手勢還可以在「觸發方式」下方的「快速鍵」裡錄一個組合鍵，比如 <Keys k="F1" />。滑鼠手勢和快速鍵共用同一個動作，用哪種方式觸發都行。詳見[快速鍵觸發](/zh-TW/guide/triggers/hotkey)。
:::

## 一條手勢由什麼組成 {#一条手势由什么组成}

| 組成部分 | 說明 | 詳細介紹 |
| --- | --- | --- |
| 觸發方式 | 怎樣讓它執行：畫軌跡、滾滾輪、在螢幕邊角單擊或停留、按快速鍵 | [手勢](/zh-TW/guide/triggers/gesture)、[滾輪](/zh-TW/guide/triggers/wheel)、[中鍵與側鍵](/zh-TW/guide/triggers/middle-button)、[邊角](/zh-TW/guide/triggers/edge)、[快速鍵](/zh-TW/guide/triggers/hotkey) |
| 動作 | 觸發後做什麼 | [傳送按鍵](/zh-TW/guide/actions/hotkey)、[啟動程式](/zh-TW/guide/actions/launch-app)、[HTTP 請求](/zh-TW/guide/actions/http-request)、[區域截圖](/zh-TW/guide/actions/screenshot)、[AI 動作](/zh-TW/guide/ai/) 等 |
| 執行時機 | 畫到就執行，還是放開按鍵再執行 | [放開執行](/zh-TW/guide/timing/on-release)、[馬上執行](/zh-TW/guide/timing/immediate) |
| 設定組 | 這條手勢在哪些程式裡生效 | [Global](/zh-TW/guide/profiles/global)、[程式設定組](/zh-TW/guide/profiles/apps) |

## 下一步

- 先認識一下主視窗：看[介面導覽](/zh-TW/guide/interface)。
- 想讓同一個手勢在不同軟體裡做不同的事：看[程式設定組](/zh-TW/guide/profiles/apps)。
- 想截圖、貼圖或螢幕錄影：看[區域截圖](/zh-TW/guide/actions/screenshot)、[貼圖](/zh-TW/guide/actions/pin)、[區域螢幕錄影](/zh-TW/guide/actions/record)，這些功能裝好就能用。
- 想讓 AI 幫你翻譯、潤色選取的文字：先在「AI 動作」頁設定 AI 服務，見 [AI 動作：設定與使用](/zh-TW/guide/ai/)。
- 想更換介面配色、軌跡筆刷或安裝自己的佈景主題，見[佈景主題與自訂佈景主題](/zh-TW/guide/settings/skins)。
- 換電腦、分享或匯入別人的手勢：看[匯入與匯出設定](/zh-TW/guide/profiles/import-export)。
- 臨時不想用手勢：看[暫停手勢與快速鍵](/zh-TW/guide/settings/toggle)。
- 遇到問題或有新想法：透過[說明 › 直接聯絡作者](/zh-TW/guide/settings/feedback)直接發給開發者。
