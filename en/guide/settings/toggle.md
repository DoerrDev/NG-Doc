---
description: "Use one switch to pause mouse gestures, wheel gestures, screen edges and gesture hotkeys together."
---

# Pause gestures and hotkeys

Use one switch to pause mouse gestures, wheel gestures, screen edges and gesture hotkeys together. Other apps regain the mouse buttons and key combinations. The pause / resume hotkey stays active.

<FeatureVideo id="settings-toggle" />

## Pause or resume

- Use **Gesture recognition** at the bottom of the sidebar.
- Right-click the Windows tray icon or macOS menu bar icon and choose **Pause gestures and hotkeys**. Choose it again to resume.
- Press your pause / resume hotkey in any window.

![Sidebar switch](/images/ui/rail.png){.shot .small}

While paused, you can still edit gestures. Click **Resume** in the banner to turn everything back on. If another app has taken a shortcut, the resume notification lists the affected keys. Restarting NextGestures also clears the pause.

## Set a hotkey {#设置开关手势快捷键}

Open **Settings › General › Pause / resume hotkey**, click **Record hotkey** and press a combination such as <Keys k="Ctrl+Alt+G" />. It saves automatically. Include a letter, number or function key. Avoid combinations assigned to [gestures](../triggers/hotkey) or other apps. You can re-record or clear the shortcut here. It starts unassigned.

## Tray menu {#托盘菜单}

Click the icon to open the main window. Right-click for **Settings**, **Pause gestures and hotkeys** and **Quit**. The Windows menu follows your [skin](./skins), shows the version and status, and includes [Screenshot](../actions/screenshot) and [Record](../actions/record). macOS uses the system menu.

## Show only in the menu bar (macOS) {#menu-bar}

Turn on **Show only in the menu bar** under **Settings › General** to hide NextGestures from the Dock and ⌘ Tab even while settings are open. Click the menu bar icon to return to settings. This option is off by default.

## Launch at startup {#开机自启动}

Toggle **Launch at startup** under **Settings › General**. At startup, NextGestures opens in the system tray without displaying the main window.

On macOS, turning it on writes `com.nextgestures.app.plist` to `~/Library/LaunchAgents/`. When you log in, NextGestures starts in the menu bar without displaying the main window.

::: tip Pause gestures in a single app
To keep the master switch enabled and give one app control of its own mouse input, use its app profile. [Use an app’s own gestures](../profiles/passthrough)
:::

## Troubleshooting {#常见问题}

**The gesture toggle hotkey does nothing.** Choose a different combination if another app has registered it.
