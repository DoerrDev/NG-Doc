---
description: "The main window has navigation and profiles on the left, the current profile's gesture list or map in the center, and the editor on the right."
---

# Interface Overview {#界面导览}

The main window has navigation and profiles on the left, the current profile's gesture list or map in the center, and the editor on the right.

<FeatureVideo id="interface" />

![NextGestures main window with navigation, profiles, the gesture list, and the editor](/images/ui/main-overview.png){.shot}

<p class="shot-cap">The main window with its sidebar, gesture list, and editor</p>

## Left navigation {#左侧导航栏}

| Item | What it does |
| --- | --- |
| Gestures | Expands or collapses the Global and per-program profiles |
| AI Actions | Opens the page where you manage your AI service and actions. [AI actions](./ai/) |
| Gesture recognition | Pauses or resumes gestures and hotkeys. The expanded sidebar shows whether gestures are running or paused. [Pause gestures and hotkeys](./settings/toggle) |
| Language | Defaults to the system language. Choose Simplified Chinese, Traditional Chinese (Taiwan), or English to change the language of the main window, tray menu, and tools such as screenshot capture |
| Lua scripts | Enable in **Settings › General** to [test scripts and bind gestures](./actions/lua) |
| Light or dark | Choose system, light or dark above the language menu |
| Help | Open the tutorial or mirrored documentation, or read replies to feedback |
| Settings | Opens the settings window. A dot indicates a developer reply to your feedback |
| About NextGestures | Shows the installed version, such as `v2.0.1`. Click to view release notes and check for updates. A dot indicates a new version. [Version and updates](./settings/update) |

![Expanded left navigation](/images/ui/rail.png){.shot .small}

<p class="shot-cap">Switch profiles at the top and change the language or color scheme at the bottom</p>

## Profile list {#配置组列表}

Expand **Gestures** in the sidebar to switch profiles.

- Use the **…** menu in the gesture toolbar to import or export a configuration or open the configuration folder. [Import and export configuration](./profiles/import-export)
- The first profile, **Global**, applies across apps. [Global profile](./profiles/global)
- App-specific profiles come next. A blocked icon marks an app set to use its own gestures. [App profiles](./profiles/apps)
- The number next to each profile is its gesture count.
- Click **Add program profile** under **Per-program profiles** to add a profile.
- Use the **…** button next to an app profile to change its mode or remove it.

![The menu next to an app profile](/images/ui/profile-menu.png){.shot .mid}

## Gesture list {#手势清单}

Select a profile. Use the search box to find gestures by name, key, or URL. Switch between **List** and **Map** to choose a view. The list has five columns.

| Column | What it shows |
| --- | --- |
| Stroke | A preview of the stroke, or a keyboard icon for a hotkey-only gesture |
| Name | The gesture name, a disabled status when applicable, and a red dot for trigger conflicts |
| Trigger | Labels for the trigger button, wheel direction, screen edge or corner, or hotkey |
| Action | What the gesture runs, such as a key combination, URL, app name, or AI action |
| Controls | Enable or disable, duplicate as a new gesture, or delete |

The list groups gestures by action category, including keys and hotkeys, URLs and requests, app launching, screenshots and recording, and AI actions. Click a row to open its editor.

- **Stroke conflicts**. Open the conflicts filter to see similar strokes within the same profile. The editor also shows **Trigger conflict**. [Stroke conflicts](./triggers/gesture#轨迹冲突)
- **App uses its own gestures**. Gestures and hotkeys in this profile are temporarily inactive.
- **Hotkey warning**. Another app has registered that key combination, so NextGestures does not receive it.

## Gesture editor {#编辑面板}

The right panel contains the following controls.

1. **Name** is the text field at the top.
2. **Trigger** offers **Mouse stroke**, **Screen edge or corner**, and **Hotkey only**. You can add a hotkey below a mouse trigger.
3. **Action** is a grid of options grouped into common actions, tools, AI actions, and advanced actions.
4. The top includes an enable switch, previous and next buttons, and a **…** menu for duplicating, closing the panel, or deleting. The bottom includes **Delete**, **Test**, and **Save**. You can also save with <Keys k="Ctrl+S" /> (<Keys k="⌘+S" /> on macOS).

![Advanced options in the action grid](/images/ui/action-tiles-more.png){.shot .mid}

<p class="shot-cap">The Advanced group includes Key sequence, HTTP request, and None</p>

Drag the divider between the editor and the list to adjust its width.

::: tip Save your changes
Click **Save** to apply edits to a gesture. Click **Save** under **Settings › AI model** as well.
:::
