# Pause Gestures and Hotkeys {#开关手势与快捷键}

You can pause mouse gestures and hotkeys independently, then restore them when you are ready.

<FeatureVideo id="settings-toggle" />

## Enable or pause mouse gestures {#开关鼠标手势}

All three controls show the same state and update together.

| Control | Where to find it |
| --- | --- |
| Main window switch | **Gesture recognition** at the bottom of the left navigation. The expanded sidebar shows whether gestures are running or paused |
| Tray menu | Right-click the tray icon and check or uncheck **Enable gestures** |
| Gesture toggle hotkey | Record one under **Settings › Trigger & recognition**. It works from any window |

![Master gesture switch at the bottom of the left navigation](/images/ui/rail.png){.shot .small}

A short on-screen hint confirms each change. It uses the style from **Trigger hints**.

While mouse gestures are paused, mouse buttons and the wheel work as usual in each app, including at screen edges and corners.

::: warning Gestures resume after restart
NextGestures starts with mouse gestures enabled each time it launches.
:::

## Pause hotkeys {#暂停快捷键}

The gesture switch controls mouse input. Use the tray menu to pause [hotkey triggers](../triggers/hotkey).

1. Right-click the tray icon and check **Pause hotkeys**. A hint confirms the pause.
2. Clear **Pause hotkeys** to resume. Another hint confirms the change.

While paused, NextGestures releases all gesture hotkeys and the master gesture toggle shortcut so other apps can use them. The mouse gesture setting still applies. When you resume, the app reports any key combinations already registered by other apps.

## Set the gesture toggle hotkey {#设置开关手势快捷键}

1. Open **Settings › Trigger & recognition** and find **Gesture toggle hotkey**.
2. Click **Record hotkey** and enter a combination such as <Keys k="Ctrl+Alt+G" />.
3. The setting saves automatically. Test it from another window.

- The setting shows an empty recording state initially.
- Include one main key, such as a letter, digit, or function key. Modifiers by themselves do not trigger the switch.
- After recording, use **Re-record** to change the shortcut or **Clear** to remove it.
- Use a combination that no gesture already uses.

## Tray menu {#托盘菜单}

On Windows, the taskbar, system tray and hidden icons panel keep their native context menus. Reopening NextGestures settings from the tray restores the previous window size.

Right-click the system tray icon to open these controls.

| Option | What it does |
| --- | --- |
| Settings | Opens the main window |
| Enable gestures | Enables or pauses mouse gestures |
| Pause hotkeys | Pauses all NextGestures hotkeys when checked |
| Exit | Quits NextGestures |

::: tip The menu bar menu on macOS
On macOS, the NextGestures icon sits in the menu bar at the top of the screen. Click it to open the main window, or right-click it for a menu with **Settings**, **Pause gestures and hotkeys**, and **Quit**. Checking **Pause gestures and hotkeys** pauses both mouse gestures and hotkeys. Only the gesture toggle hotkey stays active so you can resume.
:::

## Launch at startup {#开机自启动}

Toggle **Launch at startup** under **Settings › About**. At startup, NextGestures opens in the system tray without displaying the main window.

On macOS, turning it on writes `com.nextgestures.app.plist` to `~/Library/LaunchAgents/`. When you log in, NextGestures starts in the menu bar without displaying the main window.

::: tip Pause gestures in a single app
To keep the master switch enabled and give one app control of its own mouse input, use its app profile. [Use an app’s own gestures](../profiles/passthrough)
:::

## Troubleshooting {#常见问题}

**The gesture toggle hotkey does nothing.** Choose a different combination if another app has registered it. Also check that **Pause hotkeys** is unchecked in the tray menu.

**Hotkeys run even though gestures are paused.** Check **Pause hotkeys** in the tray menu to pause keyboard triggers too.

**Gestures came back after a restart.** The mouse gesture switch starts enabled every time NextGestures launches.
