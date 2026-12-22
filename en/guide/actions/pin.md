---
description: "A pin is an image that floats above your other windows."
---

# Pin {#贴图}

A pin is an image that floats above your other windows. Use it to keep a reference visible or hold a snippet of code or some settings on screen. Pins can come from a screenshot or from text or an image on the clipboard.

<FeatureVideo id="actions-pin" />

## Create a pin {#怎样得到一张贴图}

- **From a screenshot.** While editing a [region screenshot](/en/guide/actions/screenshot), press <Keys k="Ctrl+T" /> (<Keys k="⌘+T" /> on macOS) or click **Pin to screen**.
- **From a gesture.** Assign the **Pin** action to a gesture, for example with <Keys k="F3" /> as its trigger. What happens depends on the current state.

| State | Result |
| --- | --- |
| You’re editing a screenshot | Pins the current selection, just like <Keys k="Ctrl+T" /> |
| The clipboard holds a newly copied image | Pins that image |
| The clipboard holds newly copied text | Renders the text as an image and pins it. Text from sources such as Word, WPS Office, and WordPad keeps its font, colors, bold, and italics. Text from other sources appears as plain text. |
| The clipboard is unchanged | Restores one closed pin, starting with the most recently closed |
| There are no pins to restore | The existing pins briefly become translucent |

**Pin** always runs after you release the trigger.

## Basic controls {#基本操作}

<PinOps />

A pin is opaque by default, with a pale blue glow around the edge and a soft shadow. Click a pin to give it focus, then use these controls.

| Control | Effect |
| --- | --- |
| Left-click and drag | Move the pin |
| Scroll the wheel | Zoom around the pointer. The current scale briefly appears in the upper-left corner. |
| Tap <Keys k="Ctrl" /> (the Control key on macOS) | Collapse the pin to a centered square about 64 × 64 pixels. Tap again to expand it. |
| <Keys k="Ctrl+C" /> (<Keys k="⌘+C" /> on macOS) | Copy the image with its annotations |
| <Keys k="Ctrl+S" /> (<Keys k="⌘+S" /> on macOS) | Save as PNG |
| <Keys k="Space" /> | Open the editing toolbar |
| <Keys k="Esc" />, right-click, or double-click | Close the pin when the editing toolbar is closed |

Up to 20 pins can be open at once.

## Editing toolbar {#编辑工具栏}

The toolbar is hidden by default. Press <Keys k="Space" /> to open it. It includes the following controls.

- Rectangle, ellipse, arrow, line, pen, marker, mosaic, text, eraser, and undo. Their shortcuts and behavior match the [screenshot annotation tools](/en/guide/actions/screenshot#标注工具).
- [Auto numbering and OCR](./screenshot#ocr) let you label steps or copy text from the pinned image.
- Opacity adjustment.
- **Save image**, **Copy image**, and **Done**.

Click **Done** or press <Keys k="Esc" /> to close the toolbar and keep the annotations on the pin. Opening the toolbar automatically expands a collapsed pin.

## What gets copied or saved {#复制和保存的内容}

Copying or saving gives you the full original image with its annotations. The output excludes the glow, shadow, and toolbar. Opacity, zoom, and collapsed state affect only the on-screen pin.

## Restore closed pins {#恢复关闭过的贴图}

Closed pins go into history. With no new clipboard content, trigger **Pin** once per pin you want to restore, starting with the most recent. NextGestures restores its position, zoom, opacity, and annotations.

- History holds up to 20 pins. Adding another removes the oldest closed pin.
- NextGestures stores the originals temporarily in a subfolder of the system temporary folder whose name starts with `nextgestures-pins-`, and clears that history when you exit.
- For an image you want to keep, save it with <Keys k="Ctrl+S" />.

## Frequently asked questions {#常见问题}

**Why does <Keys k="Esc" /> leave the pin open?** While the editing toolbar is open, the first press finishes editing and hides the toolbar. Press it again to close the pin.

**Why is the mouse wheel changing the stroke width?** An annotation tool is active. Press <Keys k="Esc" /> to exit the tool and return to wheel zoom.

**Why did the Pin action skip what I just copied?** Check that the clipboard holds an image or text. After you trigger **Pin** once with that clipboard content, triggering it again restores a closed pin from history.
