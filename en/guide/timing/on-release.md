---
description: "On release is the default timing. Hold the trigger button to draw a stroke, then release it. NextGestures compares the full stroke and runs the matching action."
---

# On Release {#松手执行}

**On release** is the default timing. Hold the trigger button to draw a stroke, then release it. NextGestures compares the full stroke and runs the matching action.

<FeatureVideo id="timing-on-release" />

## Setup {#设置步骤}

1. When you add or edit a gesture, keep **On release** selected under the mouse stroke's timing options.
2. In the target window, hold the trigger button, draw, and release.
3. NextGestures compares the finished stroke against saved gestures. It runs a match that meets the similarity threshold.

The timing option applies to mouse gestures. Shortcut actions always run after you release the shortcut. [Hotkey triggers](../triggers/hotkey)

## Behavior {#使用细节}

Choosing **On release** lets you finish the whole shape before NextGestures compares it. Gestures that begin with a similar stroke are less likely to compete. [Run on match](./immediate)

If you draw the wrong shape, keep holding the trigger button and extend the stroke until it no longer matches a saved gesture. If the finished stroke matches, releasing the button runs the action.

Some gestures have fixed timing and disable the **Run on match** control.

- A stroke with **Left-click to finish** runs when you release the right button. The editor shows a note after recording such a stroke.
- Region screenshot, pin image, region recording, and AI actions run on release.
- Edge and corner clicks run on release. Dwell actions run after the pointer stays in the zone for the configured duration.

If there is an enabled right-button gesture with **Left-click to finish** in the current app's profile or in Global, all right-button gestures in that scope wait for you to release the right button.

## Timing comparison {#两种时机对比}

<FireTiming />

| | On release | Run on match |
| --- | --- | --- |
| Default | Yes | No |
| When the action runs | When you release the trigger button | As soon as the stroke is similar enough |
| What is compared | The whole stroke | The stroke so far |
| Accidental triggers | Less likely | Strokes that start alike can trigger early |
| Correcting the stroke | Extend it to a shape with no match before releasing | The action has already run after a match |
| Good for | Most gestures, including strokes with a final left-click | Distinct shapes that should run quickly |
