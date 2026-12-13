---
description: "Some browsers, drawing and 3D tools, and games have their own gestures or rely on right and middle mouse buttons."
---

# Use an App’s Own Gestures {#交给程序自带手势}

Some browsers, drawing and 3D tools, and games have their own gestures or rely on right and middle mouse buttons. Select **Use the app's own gestures** to hand mouse input directly to that app, so its controls work as usual.

<FeatureVideo id="profiles-passthrough" />

This mode replaces the old blacklist. Updating NextGestures automatically converts blacklist entries to app profiles that use the app's own gestures.

## Setup {#设置方法}

**For a new app profile**

1. Click **Add program profile** in the sidebar.
2. Select the app from the installed apps, pick its open window, or enter its process name manually.
3. Under **In this app**, choose **Use the app's own gestures** and click **Save**.

**For an existing profile**, open the **…** menu next to the profile and choose **Use the app's own gestures**. A message confirms the change.

A blocked icon appears next to the profile. When you select it, the list is dimmed and a banner explains that gestures and hotkeys are inactive. Your bindings are kept, ready to restore.

![An app profile set to use the app's own gestures](/images/ui/passthrough-board.png){.shot}

<p class="shot-cap">The Chrome profile shows a blocked icon and a message above its dimmed gesture list</p>

To restore your bindings, open **…** and choose **Use NextGestures**. The change takes effect immediately.

## Behavior {#具体效果}

<ProfileResolve />

- The app receives right, middle, and side button input and scrolling as usual, including the full button press and release. NextGestures draws no trail and runs no mouse actions, including edge and corner triggers.
- This mode takes priority over both the app profile's bindings and Global gestures.
- Hotkeys in the app profile and Global do not run actions while the app is in the foreground.
- Matching uses the foreground window's process name (the bundle ID on macOS) without regard to case. It applies to every window from that process.
- The mode saves and takes effect immediately.

::: tip Pausing gestures across all apps
The master gesture switch affects every app. **Use the app's own gestures** applies to one app. [Pause gestures and hotkeys](../settings/toggle)
:::

## Troubleshooting {#常见问题}

**A trail still appears in this app.** Check the process name in the **Details** tab in Task Manager or pick the app window when editing the profile. On macOS, the profile needs the app's bundle ID, which picking the window fills in for you. [App profiles](./apps)

**I want all apps to handle mouse input directly.** Use the master switch. Global has no app-specific mode or **…** menu.
