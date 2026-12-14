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
3. Choose the resolution, frame rate and what to include. These controls lock when recording starts.
4. Click **Start recording**. The border turns red and the button changes to **Stop recording**.
5. When you’re done, click **Stop recording**.
6. Choose a location and format in the Save dialog. After saving, NextGestures shows a confirmation and the file path.

Click the cancel button on the right of the toolbar or press <Keys k="Esc" /> to discard the recording without saving. Set the resolution and frame rate before you start recording.

## Audio, keys, and cursor {#inputs}

Set these switches on the toolbar before recording:

- **Audio** adds Windows system audio to MP4 (AAC). GIFs are silent.
- **Keys** shows keystrokes in the upper-right corner and includes them in the recording. Turn it off before typing sensitive information.
- **Cursor** includes the pointer on Windows or macOS.

On macOS, **Audio** and **Keys** are grayed out. Windows uses DXGI for desktop capture and encodes video on a separate thread.

## Resolution and frame rate {#清晰度与帧率}

| Option | Behavior |
| --- | --- |
| 720p | Up to 1280 × 720, with the limits swapped for a portrait selection. Smaller regions are kept at their original size. |
| 1080p | Up to 1920 × 1080. Smaller regions are kept at their original size. |
| Original | Keeps the region’s original size up to 4096 × 4096. This is the default. |
| Frame rate | 15, 24, 30, 60, or 120 FPS. The default is 30 FPS. |

The actual frame rate depends on your display refresh rate, selection size, and computer performance.

## What to include

![Recording toolbar](/images/ui/record-toolbar.png){.shot .small}

All three switches start off with each new selection. On macOS only **Cursor** is available. The other two controls are disabled.

- **Audio** records system sound from the default playback device. It excludes the microphone. Only MP4 retains audio. If recording fails to start, check the playback device or turn Audio off.
- **Keys** shows and records key combinations in the upper-right corner. They disappear after about 1.4 seconds of inactivity.
- **Cursor** includes the pointer in the recording.

## Save and export {#导出与保存}

- The default filename uses the current date and time. Choose MP4 video (the default) or animated GIF, and keep the corresponding `.mp4` or `.gif` extension.
- MP4 uses H.264 encoding and keeps the recorded size and frame rate.
- GIF is a smaller, looping preview up to 854 × 480 at about 10 FPS.
- The audio setting applies only to MP4.
- Only one recording can run at a time.

::: warning Encoder failed to start
On Windows, recording uses Windows media features. If the encoder fails to start, check for the Windows Media Feature Pack, which some Windows editions omit. You can also try a lower resolution or frame rate.
:::

## Frequently asked questions {#常见问题}

**What if saving the GIF fails?** The dialog shows the location of the original MP4. You can use that file directly.

**Why is the recorded frame rate lower than the one I chose?** Your computer may struggle with a large region or a high frame rate. Try reducing the resolution or frame rate.
