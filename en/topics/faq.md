---
description: "Troubleshoot mouse gestures, browser conflicts, display edges, tray windows, selected text and recording in NextGestures."
---

# Mouse gesture FAQ

## Recognition and permissions

### Why does drawing a gesture do nothing? {#no-response}

Check that gesture recognition and the rule are both on. Draw with the button used during recording, then release it. If only one app is affected, check whether its profile uses pass-through. [See instructions](../guide/triggers/gesture)

### Which macOS permissions does a regular mouse need? {#mac}

In System Settings → Privacy & Security, allow NextGestures under both Accessibility and Input Monitoring. Try the gesture again on a blank browser tab. [See instructions](../guide/)

### Why does the first stroke appear late after a break? {#first-stroke}

If the action runs on time but the trail appears late, check **Settings › Trail appearance › Trail response**. Auto starts loading the overlay when the pointer moves. Choose **Fast response** to keep it ready if you usually press the right button and draw immediately. [Compare modes](../guide/settings/appearance#response)

If every stroke flashes briefly after waking or unlocking your Mac, open **Help › Contact the developer** before restarting. Attach a [diagnostic log](../guide/settings/feedback#diagnostics) and include the time and number of displays.

### Why does background memory use vary? {#memory}

Settings, screenshots and recording open additional windows. Multiple displays and higher resolutions also require larger image buffers. To reduce memory use, choose **Save memory**, close settings, finish capturing and wait at least 60 seconds before checking again. In Auto, moving the pointer reloads the overlay.

In Windows Task Manager, compare the entire app group, including its WebView2 children, after the same steps on the same version. If memory keeps growing with each repetition, report the steps, display resolution and before-and-after readings.

### Can I use a side button instead of right-click? {#right-click}

Yes. Hold either side button or the middle button while recording. Check the detected button before saving. For a middle click, press the wheel down without scrolling. [See instructions](../guide/triggers/middle-button)

## Apps and screen edges

### How do I keep my browser’s own gestures? {#browser}

Create a browser profile and choose pass-through. An empty profile alone still falls back to Global when a stroke has no local match. [See instructions](../guide/profiles/passthrough)

### Why does scrolling between two monitors do nothing? {#edge}

The boundary between displays is not an outside edge. Choose an outer edge of the desktop and scroll near its midpoint. Corners have separate rules. [See instructions](../guide/triggers/edge)

### Why does WeChat stay in the Windows tray? {#tray}

Minimizing a window differs from closing it to the tray. Choose minimize for toggling a visible window. For tray recovery, test WeChat’s own restore shortcut first, then enter it in the advanced launch settings. [See instructions](../guide/actions/launch-app)

## Text selection and recording

### Why is my selection empty when the AI connection test passes? {#selection}

The test checks the service, not text capture. Copy the sentence into a text editor first. If it pastes correctly, select it again in the original window and trigger translation. Image-only scans need text recognition first. [See instructions](../guide/ai/)

### Can I remove duplicate lines without an AI account? {#lua}

Yes. Enable Lua scripts in General settings and select the line deduplication preset. Test with A, B and A on separate lines. Once only A and B remain, bind a gesture and use card output to keep the original text. [See instructions](../guide/actions/lua)

### Why are audio and keystroke controls disabled on Mac? {#record}

On macOS you can choose whether to capture the pointer. System audio and keystroke display are Windows recording options. Changing gesture permissions will not enable them. [See instructions](../guide/actions/record)
