---
description: "Hold a trigger button, draw a stroke, and release to run an action. The right and middle mouse buttons are enabled by default."
---

# Mouse Stroke Triggers {#手势触发}

Hold a trigger button, draw a stroke, and release to run an action. The right and middle mouse buttons are enabled by default.

<FeatureVideo id="triggers-gesture" />

## Setup {#设置步骤}

1. Open **Gestures**, select a profile, click **New Gesture**, and enter a name.
2. Under **Mouse stroke**, click **Record**. Hold a trigger button, draw the stroke, and release. The recording area shows the shape.
3. The **Hold** row selects the recorded button automatically: right, middle, side button 1, or side button 2. You can change it by hand.
4. Choose the timing, select an action, and click **Save**.
5. In another window, hold the same button and draw the shape again to test it.

All trigger buttons are available during recording. If the stroke is too short, draw it again. Click **Cancel** to discard a recording in progress, **Re-record** to draw a replacement, or **Clear** to remove the stroke.

## Trigger buttons {#可用触发键}

Open **Settings › Trigger & recognition** to enable the right button, middle button, side button 1, or side button 2. Only the right and middle buttons are enabled by default.

- Unchecked buttons retain their normal behavior.
- A gesture works only when its trigger button is enabled. [Middle and side button triggers](./middle-button)

If you press and release without moving far enough to start a gesture, NextGestures sends a normal click on release. For example, the context menu still opens when you release the right button.

## Recognition settings {#识别设置}

Find both options under **Settings › Trigger & recognition**.

| Option | Default | Range | What it controls |
| --- | --- | --- | --- |
| Minimum movement to start a gesture (px) | 20 | 1–200 | How far the mouse must move while a trigger button is held. Increase it to avoid accidental gestures |
| Similarity threshold | 0.80 | 0.5–1 | How closely the stroke must match the saved shape. Higher values require a closer match |

![Trigger and recognition settings](/images/ui/settings-trigger.png){.shot .mid}

<p class="shot-cap">Settings › Trigger &amp; recognition</p>

Recognition uses the shape regardless of its size. Direction still matters, so drawing ↓ will not match →.

Settings save and take effect immediately. Trail color, width, and visibility only change the appearance. [Trail and hint appearance](../settings/appearance)

## Verify a saved gesture

After saving an enabled mouse or edge gesture, try it in the target window. For 60 seconds, the bar at the bottom of the editor shows whether you triggered the saved gesture, a different gesture or no match. Editing again or dismissing the bar ends verification early.

## Unrecognized strokes

A missed stroke shows a brief hint unless it was too short or you only used the wheel. Quiet mode hides this hint outside verification.

You may see the closest gesture or the app where the stroke works. These details appear during verification, before a new user’s first 20 successful triggers, or when two misses within 10 seconds resemble the same gesture.

## End a stroke with a left-click {#轨迹加终点左键点击}

To record a stroke with **Left-click to finish**, hold the right button, draw the stroke, click the left button at the endpoint, and then release the right button.

- Only right-button strokes support this option.
- The action waits until you release the right button. The editor disables **Run on match** and explains the timing.
- The same stroke can run one action with a final left-click and another without it. These bindings do not conflict.
- NextGestures intercepts left clicks during the stroke so they do not reach the window underneath.

## Stroke conflicts {#轨迹冲突}

Within one profile, two gestures conflict when they share a trigger button and their shapes meet the similarity threshold. The list shows a conflicts filter and a red dot next to affected gestures, and the editor shows **Trigger conflict**.

To fix a conflict, redraw one stroke with a more distinct shape, change its trigger button, or move it to a different profile.

Identical gestures in an app profile and in Global are valid. The app profile takes precedence. [Global profile](../profiles/global)

## Troubleshooting {#常见问题}

**Nothing happens when I draw the gesture.** Check that the trigger button and **Gesture recognition** are enabled and that the app uses NextGestures. Try reducing the similarity threshold slightly. [Use an app’s own gestures](../profiles/passthrough)

**The action runs before I finish drawing.** Change **Run on match** to **On release**. [Run on match](../timing/immediate), [On release](../timing/on-release)

**A long and complex stroke is hard to trigger.** NextGestures truncates long strokes. Use a short shape with clear directions.
