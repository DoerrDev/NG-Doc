---
description: "Create a profile for an app so the same gesture or hotkey can do something different there. You can also let the app handle all of its own mouse input."
---

# App Profiles {#程序配置组}

Create a profile for an app so the same gesture or hotkey can do something different there. You can also let the app handle all of its own mouse input.

<FeatureVideo id="profiles-apps" />

## Setup {#设置步骤}

1. Click **Add program profile** in the sidebar.
2. Find the app in the list of installed apps. You can also pick an open window or enter a process name such as `photoshop.exe`.
3. Set a display name for the sidebar if you want. If you leave it blank, the process name appears instead.
4. Under **In this app**, choose a mode.
   - **Use NextGestures gestures** uses the app profile's gestures and hotkeys, with Global as the fallback.
   - **Use the app's own gestures** hands mouse input directly to the app. [Use an app’s own gestures](./passthrough)
5. Click **Save**. Select the new profile and use **New Gesture** to add a gesture.

![Dialog for adding an app profile](/images/ui/profile-dialog.png){.shot .mid}

::: tip macOS apps are identified by bundle ID
On macOS, app profiles use the app's bundle ID instead of a process name. For example, Chrome is `com.google.Chrome`. Choosing the app from the installed apps list or picking its window fills this in for you. If you enter it by hand, use the bundle ID. The few apps without a bundle ID use their executable name in lowercase.
:::

## How app profiles work {#使用细节}

- NextGestures stores process names in lowercase and matches them without regard to case. A process name is required.
- The profile is selected from the app in the foreground when the gesture starts. It stays selected throughout the gesture, even if the pointer moves over another window.
- NextGestures looks for a match in the app profile first, then in the [Global profile](./global).
- Use **Duplicate as New Gesture** in the list or in the editor's **…** menu to create a copy with the same trigger and action. The copied name gets a suffix. Edit the copy and save to put it into use.

## App profile menu {#「-」菜单}

The **…** menu next to an app profile offers these options.

| Option | What it does |
| --- | --- |
| Use NextGestures | Restores the profile's gestures and hotkeys |
| Use the app's own gestures | Passes through mouse input to the app and temporarily disables gestures and hotkeys in the profile |
| Remove App | Removes the profile and all its gestures after you confirm |

![The menu next to an app profile](/images/ui/profile-menu.png){.shot .mid}

A check mark indicates the current mode. Switching modes takes effect immediately.
