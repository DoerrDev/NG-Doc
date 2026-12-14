---
description: "Use a gesture to launch an app, such as a browser, Notepad, or Calculator. Select Launch app in the action grid."
---

# Launch app {#启动程序}

Use a gesture to launch an app, such as a browser, Notepad, or Calculator. Select **Launch app** in the action grid.

<FeatureVideo id="actions-launch-app" />

## Set up the action {#设置步骤}

1. In **Gestures**, create or edit a gesture.
2. Select **Launch app** in the action grid.
3. Click **Choose App** and pick an app from the dialog.
4. Check the name under **Selected App**. The gesture list also shows it in the **Action** column. To select a different app, click **Change App**.
5. On Windows, choose what to do if the app is open. Save any work before testing the close option. Click **Test**, then **Save**.

## When the app is already open (Windows) {#window}

To bring up or hide a chat window with one gesture, select the app and choose **minimize its window**. The gesture starts the app if it is not running and restores a minimized window.

- **Switch to its window** brings the existing window to the front.
- **Minimize its window** hides the visible window without quitting the app.
- **Close its window** asks the app to close the window. It may prompt you to save or stay in the tray.
- **Launch it again** (default) works like the Start menu. The app decides whether to open a new window.

If restoring from the tray fails, verify the app’s own wake shortcut, then record it under **Advanced settings**.

## Choose an app from the list {#在列表里选程序}

After you click **Choose App**, the dialog shows “Loading program list…”. Each entry shows an icon, name, and path. The list is sorted by name.

- Type in **Search app name or path** to filter case-insensitively by name or path.
- Click an entry and then **OK**, or double-click the entry.
- If the search returns nothing, the dialog shows “No matching programs found”.
- If loading fails, the dialog shows “Failed to load program list”. Click **Reload** to try again.

![Choose App dialog](/images/ui/program-picker.png){.shot .mid}

The list comes from **All apps** in the Windows Start menu and includes traditional desktop programs and Microsoft Store apps. Portable apps that have no Start menu entry may be missing.

On macOS, the list comes from `/Applications`, `/System/Applications`, your own `~/Applications` folder, and the folders one level below them, such as **Utilities**. Background-only apps without a user interface are not listed.

## How launching works {#使用细节}

- On macOS the window options are hidden. Launching an app works as it does in Finder.
- If launching fails, a brief error appears on screen.
- **Test** is unavailable until you pick an app. Attempting to save without an app shows “Select a program to launch first”.

## Migrate a legacy command {#旧版命令迁移}

Gestures from early versions may use a legacy command with a program path and arguments. The command still runs, and the **Action** column shows its original command line. When editing such a gesture, you’ll see “This gesture uses a legacy command. Choose an app to replace it.” Click **Choose App**, select an app, and save to switch to **Launch app**. The new action discards the old command’s arguments.

::: tip Open a website
Use [Open URL](/en/guide/actions/open-url).
:::
