---
description: "Use a gesture or hotkey to capture part of the screen."
---

# Region Screenshot {#区域截图}

Use a gesture or hotkey to capture part of the screen. Annotate it, then copy it, save it, or pin it to the screen. Screenshot capture is available as soon as you install NextGestures.

<FeatureVideo id="actions-screenshot" />

<ScreenshotFlow />

## Set up the action {#设置步骤}

1. Create or edit a gesture and select **Screenshot** in the action grid.
2. Set a trigger, such as a mouse gesture or a hotkey like <Keys k="F1" />.
3. Click **Save**, then try the trigger.

The action always runs after you release the trigger. The immediate option under **Run When** is unavailable for screenshots.

::: tip On macOS
- Screenshots require the Screen Recording permission (called **Screen & System Audio Recording** on newer macOS). See [Quick start](/en/guide/#macos).
- Press <Keys k="⌘" /> wherever this page says <Keys k="Ctrl" />. For example, <Keys k="⌘+T" /> pins the image, <Keys k="⌘+C" /> copies it, and <Keys k="⌘+1" /> picks the rectangle. The toolbar tooltips show ⌘ as well.
:::

## Capture mode {#timing}

Choose a timing option under **Settings › Screenshot › Capture mode**.

- **Freeze on start** (default) captures the moment you trigger the action. Use it for menus, tooltips or a specific video frame.
- **Live selection** keeps the screen updating until you release the mouse. Resizing the selection afterwards keeps that frame.

If you trigger at 00:12 and take three seconds to select a region, Freeze on start captures 00:12 and Live selection captures 00:15.

## Select a region {#框选区域}

Drag a selection or click a highlighted window.

- **Drag to select.** Hold the left mouse button and drag from one corner to the opposite corner. Release to complete the selection.
- **Click to select.** Hover over a window or an interface element, such as a button, input box, or panel. Click the highlighted region to select it. Before clicking, scroll up to expand the highlight to the enclosing panel or window. Scroll down to shrink it again.
- **Cancel.** Press <Keys k="Esc" /> or right-click.

The region must be at least 16 pixels wide and 16 pixels tall. You can select across the entire desktop, including multiple displays. NextGestures processes screenshots at the displays’ physical pixel resolution.

## Edit the screenshot {#截图编辑}

After you select a region, the area outside it dims and a toolbar appears below the selection.

- Drag the edges or corner handles to resize the selection. Drag inside it to move it.
- Annotating the image locks the selection’s position and size.

The four main buttons are on the right side of the toolbar.

| Button | Shortcut | Effect |
| --- | --- | --- |
| Exit screenshot | <Keys k="Esc" /> | Discard this screenshot |
| Pin to screen | <Keys k="Ctrl+T" /> or the shortcut assigned to **Pin** | Turn the selection and annotations into a [pinned image](/en/guide/actions/pin) |
| Save and exit | <Keys k="Ctrl+S" /> | Save as PNG and exit |
| Copy and exit | <Keys k="Ctrl+C" /> or double-click the selection | Copy to the clipboard and exit |

You can press the pin shortcut immediately after releasing the mouse, even while the toolbar is appearing. NextGestures pins the image as soon as the region is ready.

The default filename includes the current date and time, for example `NextGestures_2026-11-26_09-30-05.png`.

## Annotation tools {#标注工具}

The left side of the toolbar contains annotation tools. They also work on [pinned images](/en/guide/actions/pin).

| Tool | Shortcut | Use |
| --- | --- | --- |
| Rectangle / Ellipse | <Keys k="Ctrl+1" /> | Drag to draw. Press the shortcut again to switch shapes. Hold <Keys k="Shift" /> for a square or circle. |
| Arrow / Line | <Keys k="Ctrl+2" /> | Drag to draw. Press the shortcut again to switch between them. Hold <Keys k="Shift" /> to snap to 45° increments. |
| Pen | <Keys k="Ctrl+3" /> | Draw freehand. |
| Marker | <Keys k="Ctrl+4" /> | Draw a thicker mark. |
| Mosaic | <Keys k="Ctrl+5" /> | Pixelate the area you paint over. |
| Text | <Keys k="Ctrl+6" /> | Click where you want to type. Input methods are supported. Press <Keys k="Enter" /> to confirm or <Keys k="Shift+Enter" /> for a new line. |
| Eraser | `E` | Erase annotations. |
| Undo | <Keys k="Ctrl+Z" /> | Undo the last step. |

- Choose from eight preset colors (red, orange, yellow, green, blue, purple, black, and white) or use the palette to pick a custom color.
- Scroll the wheel to change stroke width or, with the text tool, font size.
- Depending on what you are doing, <Keys k="Esc" /> first confirms active text, cancels an unfinished stroke, or exits the active tool. Once none of those apply, it exits screenshot mode.

## Auto numbering and OCR {#ocr}

The second toolbar row offers **Steps** and **OCR** for both screenshots and pinned images.

- **Steps** adds a number at each point you click. Scroll to resize a marker. Undo makes its number available again. Set the starting number, format, shape, size and color under **Settings › Screenshot › Auto numbering**.
- **OCR** extracts text. You can merge lines and copy the result. System OCR runs locally by default.

If you switch to **Vision model** under **Settings › Screenshot › Recognize text (OCR)**, clicking OCR sends the selection or original pinned image to your configured provider and may incur charges. Choose a model that accepts images. Use system OCR for sensitive images.

## Frequently asked questions {#常见问题}

**Will the screenshot show the gesture trail?** The gesture overlay is hidden before capture.

**Why does the screenshot show an earlier moment?** Freeze on start is the default. To let a popup disappear before you capture the image, choose [Live selection](#timing).

**How can I keep the screenshot visible while I work?** Press <Keys k="Ctrl+T" /> to [pin it to the screen](/en/guide/actions/pin).
