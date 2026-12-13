---
description: "Hold a trigger button and scroll the mouse wheel to run an action. You can also draw a stroke before scrolling."
---

# Wheel Triggers {#滚轮触发}

Hold a trigger button and scroll the mouse wheel to run an action. You can also draw a stroke before scrolling.

<FeatureVideo id="triggers-wheel" />

## Setup {#设置步骤}

1. In **Gestures**, select a profile, click **New Gesture**, and enter a name.
2. Under **Mouse stroke**, click **Record**. Hold a trigger button such as the right button, scroll, and release the trigger button.
3. Check the recorded wheel directions and trigger button, choose an action, and click **Save**.
4. Hold the same button and repeat the wheel sequence to test it.

While you hold the trigger button, NextGestures intercepts wheel input so the window underneath does not scroll.

## Wheel direction sequences {#滚轮的记录方式}

The recording captures two directions: up and down.

<WheelSequence />

- Several consecutive notches in the same direction count as one step.
- Reversing direction adds a step. Up then down and up alone are different gestures.
- A gesture can contain several steps. Repeat them in the same order to trigger it.
- On macOS, the direction follows the system **Natural scrolling** setting. Two-finger scrolling on a trackpad also works, but momentum scrolling after you lift your fingers is not counted.

The **Trigger** column shows labels such as **Right** and **Wheel ↑↓**.

## Combine a stroke and wheel input {#与轨迹组合}

You can draw and scroll while holding the same trigger button. Both parts must match the recording.

- A wheel-only gesture matches when you scroll without drawing a stroke.
- A stroke-only gesture matches when you draw without scrolling.
- A combined gesture requires both the saved shape and the saved wheel directions.
- Scrolling after a final left-click is ignored, so keep wheel input and **Left-click to finish** in separate gestures.

## Timing {#执行时机}

**On release** runs the action when you release the trigger button. **Run on match** runs it as soon as the wheel sequence matches, once per press.

If one sequence starts the same way as another, an immediate match on the shorter gesture can prevent the longer one from running. For example, **Up** can trigger before **Up, down**. Use **On release** for sequences that share a prefix.

## Troubleshooting {#常见问题}

**Scrolling does nothing.** Check that the trigger button is enabled under **Settings › Trigger & recognition** and that you scroll in the recorded direction.

**I want to scroll without holding a button.** Set a wheel trigger at a screen edge or corner. [Screen edge and corner triggers](./edge)
