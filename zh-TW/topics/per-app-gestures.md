---
description: "在瀏覽器向左後退，在編輯器向左撤銷。用兩個獨立設定群組保留相同畫法，避免其他程式跟著響應。"
---

# 如何讓同一個滑鼠手勢在不同軟體裡執行不同動作？

在瀏覽器向左後退，在編輯器向左撤銷。用兩個獨立設定群組保留相同畫法，避免其他程式跟著響應。

## 設定與驗證

1. 開啟兩個視窗。點「新增程式設定」，用「拾取視窗」選瀏覽器，選擇使用 NextGestures 手勢。
2. 在瀏覽器組錄製向左，Windows 下傳送 Alt+←。再為編輯器新建設定群組，同樣向左，傳送 Ctrl+Z。
3. 在臨時文件輸入一行字測試撤銷，再回到有瀏覽歷史的分頁測試後退。

<FeatureVideo id="profiles-apps" />

## 沒設定的手勢也會生效嗎？

程式設定群組沒有匹配時會回落到 Global。想完整保留某個軟體自帶的手勢，改選「交給程式自帶手勢」。

![程式設定對話框](/images/ui/profile-dialog.png){.shot .mid}

---

[操作指南](../guide/profiles/apps) · [保留原生手勢](../guide/profiles/passthrough) · [下載與安裝](../guide/) · [使用情境](./)

[尋找 WGestures 替代方案？先遷移三個常用手勢 →](./wgestures-alternative)
