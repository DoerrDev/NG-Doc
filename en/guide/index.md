---
description: "On first launch, follow the tutorial in the main window. To revisit any chapter, open Help and start the tutorial again."
---

<script setup>
import { useDownload } from '../../.vitepress/theme/download'
const { windows, apple } = useDownload()
</script>

# Quick Start {#快速上手}

On first launch, follow the tutorial in the main window. To revisit any chapter, open [Help](./settings/feedback) and start the tutorial again.

NextGestures is a mouse gesture tool for Windows and macOS that runs in the background. Hold a mouse button and draw a stroke, scroll at a screen edge or corner, or press a hotkey to launch an app, send keystrokes, open a website, make an HTTP request, capture or record a region, pin an image, or process selected text with AI.

**v2.0.6** · [Choose a trail response mode](./settings/appearance#response) · [Reduce memory use](../topics/faq#memory) · [Troubleshoot the first stroke](../topics/faq#first-stroke)

New here? Open **Help › Getting started** to explore the interface and follow the example to draw an N. Return to the chapter menu to continue or replay a lesson.

Start by creating a gesture that closes the current browser tab.

## Install {#安装}

### Windows

1. <a :href="windows">Windows x64 (.exe)</a> — download the Windows installer, and run it.
2. After launch, NextGestures appears in the system tray at the bottom right of the taskbar. Click the tray icon to open the main window.

Closing the main window sends it back to the tray while the app keeps running. To quit, right-click the tray icon and choose **Exit**.

### macOS

The macOS version runs on both Apple silicon and Intel Macs, requires macOS 12 or later, and is signed and notarized by Apple.

1. <a :href="apple">macOS Universal (.dmg)</a> — open it, and drag NextGestures into the **Applications** folder.
2. Open NextGestures from **Applications**. Click its menu bar icon for settings or right-click to pause gestures and hotkeys or quit. To hide the Dock icon even with settings open, see [Show only in the menu bar](./settings/toggle#menu-bar).
3. On first launch, go to **System Settings → Privacy & Security** and turn on these permissions for NextGestures:

| Permission | Used for |
| --- | --- |
| Accessibility | Recognizing mouse gestures and simulating key presses |
| Input Monitoring | Listening for global keyboard and mouse events |
| Screen Recording (called **Screen & System Audio Recording** on newer macOS) | Screenshots and region recording |

For each missing permission, the main window shows a banner at the top. Click **Open System Settings** on the banner to go straight to the right settings page. The banner disappears once the permission is granted.

Closing the main window keeps NextGestures running in the background. To open it again, click the menu bar icon or open NextGestures from **Applications** again.

## Record your first gesture {#录制第一个手势}

1. Select **Gestures** in the left navigation and choose the **Global** profile.
2. Click **New Gesture** in the toolbar and enter a name at the top of the editor, such as **Close Tab**.
3. Under **Mouse stroke**, click **Record**. Hold the right mouse button and draw an L by moving down and then right. Release the button. The editor shows the shape and selects **Right** as the button to hold.
4. Under **Action**, select **Send keys**, click **Record hotkey**, and press <Keys k="Ctrl+W" /> (<Keys k="⌘+W" /> on macOS).
5. Click **Save** at the bottom right.
6. Open a test browser tab. Hold the right mouse button, draw the same L, and release to close the tab.

![Gesture editor showing an L-shaped stroke and a Ctrl+W Send keys action](/images/ui/pane-mouse.png){.shot .narrow}

<p class="shot-cap">The gesture editor after recording a stroke and choosing an action</p>

If nothing happens, check that **Gesture recognition** is on in the navigation, that the gesture is enabled, and that the browser is set to use NextGestures. See [Use an app’s own gestures](./profiles/passthrough). On macOS, also check that the Accessibility and Input Monitoring permissions are granted.

::: tip You can also trigger the action with a key
Record a key or combination such as <Keys k="F1" /> in the **Hotkey** section below the mouse trigger. Both triggers run the same action. See [Hotkey triggers](./triggers/hotkey).
:::

## Parts of a gesture {#一条手势由什么组成}

| Part | What it controls | Documentation |
| --- | --- | --- |
| Trigger | How you run it, such as drawing a stroke, scrolling, clicking or dwelling at a screen edge or corner, or pressing a hotkey | [Mouse stroke](./triggers/gesture), [Wheel](./triggers/wheel), [Middle and side buttons](./triggers/middle-button), [Screen edges and corners](./triggers/edge), [Hotkeys](./triggers/hotkey) |
| Action | What happens when the gesture triggers | [Send keys](./actions/hotkey), [Launch app](./actions/launch-app), [HTTP request](./actions/http-request), [Region screenshot](./actions/screenshot), [AI actions](./ai/), and more |
| Timing | Whether the action runs as soon as the stroke matches or after release | [On release](./timing/on-release), [Run on match](./timing/immediate) |
| Profile | Which apps the gesture works in | [Global](./profiles/global), [App profiles](./profiles/apps) |

## Next steps {#下一步}

- Learn where to find things in the main window. [Interface overview](./interface)
- Make the same trigger do different things in different apps. [App profiles](./profiles/apps)
- Capture, pin, or record a screen region with the built-in tools. [Region screenshot](./actions/screenshot), [Pin image](./actions/pin), [Region recording](./actions/record)
- Set up an AI service to translate or polish selected text. [Set up and use AI actions](./ai/)
- Change the colors or trail brush, or install your own skin. [Skins and custom skins](./settings/skins)
- Move to a new computer, share your gestures, or import someone else's setup. [Import and export configuration](./profiles/import-export)
- Temporarily stop gesture or hotkey triggers. [Pause gestures and hotkeys](./settings/toggle)
- Send a problem report or feature suggestion directly to the developer. [Help › Contact the developer](./settings/feedback)
