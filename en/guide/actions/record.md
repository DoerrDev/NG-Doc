---
description: "Use a gesture or hotkey to select and record part of the screen as an MP4 video or animated GIF."
---

# Region Recording {#区域录屏}

Use a gesture or hotkey to select and record part of the screen as an MP4 video or animated GIF. Recording works with the standard NextGestures installation and requires no extra tools such as ffmpeg.

<FeatureVideo id="actions-record" />

## Set up the action {#设置步骤}

1. Create or edit a gesture and choose **Record** in the action grid.
2. Set a trigger and click **Save**.

Recording always starts after you release the trigger.

::: tip On macOS
Region recording requires macOS 12.3 or later and the Screen Recording permission (called **Screen & System Audio Recording** on newer macOS). Capture and video encoding use built-in macOS frameworks (ScreenCaptureKit and AVFoundation), so no extra tools are needed.
:::

## Record a region {#录制流程}

1. Trigger the gesture. Drag with the left mouse button to select a region, or click a highlighted window or interface element. Press <Keys k="Esc" /> or right-click to cancel selection. Before clicking, scroll up to expand the highlight to the enclosing panel or window. Scroll down to shrink it again.
2. A blue border appears around the selected region, with a toolbar below it.
3. Choose MP4 or GIF on the toolbar, then set quality, frame rate and what to include. These options lock when you start recording.
4. Click **Start recording**. The border turns red and the button changes to **Stop recording**.
5. When you’re done, click **Stop recording**.
6. Choose where to save the file. The format is the one you selected before recording.

Press <Keys k="Esc" /> or click Cancel to discard the recording.

## Audio, keys, and cursor {#inputs}

Choose what to include before recording. The audio switch is hidden for GIF.

- **Audio** adds Windows system audio to MP4 (AAC). GIFs are silent.
- **Keys** shows keystrokes in the upper-right corner and includes them in the recording. Turn it off before typing sensitive information.
- **Cursor** includes the pointer on Windows or macOS.

On macOS, **Audio** and **Keys** are grayed out. Windows uses DXGI for desktop capture and encodes video on a separate thread.

## Format, quality and frame rate {#清晰度与帧率}

| Format | Quality | Frame rate (FPS) |
| --- | --- | --- |
| MP4 | HD, Ultra, Near lossless | 15, 24, 30 (default), 60, 120 |
| GIF | HD, Ultra | 10 (default), 15, 20, 30 |

Each format remembers its own quality and frame rate. Choose GIF for a short menu demonstration. For small text or Windows system audio, choose MP4.

## Save and export {#导出与保存}

GIF records directly, without converting an MP4 first. Keep the matching .gif or .mp4 extension when saving. Only one recording can run at a time.

## Frequently asked questions {#常见问题}

**Low frame rate or encoder startup failure?** Try a smaller region or a lower frame rate. On Windows, check that the Media Feature Pack is installed.
