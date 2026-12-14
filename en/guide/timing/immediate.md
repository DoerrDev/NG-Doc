---
description: "With Run on match, the action runs as soon as the stroke matches, while you are still holding the trigger button."
---

# Run on Match {#马上执行}

With **Run on match**, the action runs as soon as the stroke matches, while you are still holding the trigger button.

<FeatureVideo id="timing-immediate" />

<FireTiming />

## Setup {#设置步骤}

1. In **Gestures**, choose a profile and create or edit a gesture.
2. Record a stroke or wheel sequence and choose an action.
3. Under **Mouse stroke**, set the timing to **Run on match**.
4. Save. In the target window, hold the trigger button and draw the stroke. The action runs as soon as the shape matches.

## Behavior {#使用细节}

After you draw a short initial segment, NextGestures compares the stroke in progress against saved strokes. The shape matches when it reaches the similarity threshold under **Settings › Trigger & recognition**.

The action runs once per press. Continuing to draw, holding the button, or releasing it will not run the action again.

| Trigger or action | Timing |
| --- | --- |
| Right, middle, or side button stroke | **Run on match** is available |
| Wheel sequence while holding a trigger button | **Run on match** is available and runs once the sequence matches |
| A stroke with **Left-click to finish** | Runs on release |
| Screen edge or corner gesture | A wheel action runs about 0.4 seconds after scrolling stops, a click action runs on release, and a dwell action runs after the set duration |
| Screenshot, pin image, screen recording, or AI action | Runs on release |
| Hotkey | Runs when you release the shortcut |

If an enabled right-button gesture in the current app profile or Global uses **Left-click to finish**, right-button gestures in that scope all run on release. This leaves time to issue the final left-click.

Run on match suits single actions such as closing tabs, switching desktops, or launching an app. A wheel gesture runs once in a continuous scroll and needs a brief pause before it can run again. Use a different trigger for repeated actions that depend on each wheel notch.

::: warning Watch for overlapping strokes
When gestures start with similar shapes, one can run before you finish drawing another. Give each gesture a distinct opening and check the conflicts filter or **Trigger conflict** warning.
:::

## Troubleshooting {#常见问题}

**The action waits for release even though I chose Run on match.** Check the table for combinations that have fixed timing. Also check for a right-button gesture with **Left-click to finish** in the foreground app's profile or Global.

For recognition after you finish drawing, choose [On release](./on-release).
