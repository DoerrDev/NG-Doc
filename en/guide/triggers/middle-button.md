---
description: "You can hold the middle button (the wheel button) or either side button to draw a stroke or scroll. All three work the same way."
---

# Middle and Side Button Triggers {#中键与侧键触发}

You can hold the middle button (the wheel button) or either side button to draw a stroke or scroll. All three work the same way.

<FeatureVideo id="triggers-middle-button" />

## Setup {#设置步骤}

1. Open **Settings › Trigger & recognition** and check the enabled trigger buttons. The middle button is on by default. Enable **Side button 1** or **Side button 2** manually.
2. Return to **Gestures**, click **New Gesture**, then click **Record** under **Mouse stroke**.
3. Hold the middle or side button, draw or scroll, and release. The **Hold** row selects the button you used.
4. Enter a name, choose an action, and click **Save**.

You can also change the trigger directly in the **Hold** row.

## When to use these buttons {#什么时候选中键或侧键}

- Drawing and 3D apps, games, and other apps may rely on right-button dragging or menus. Use the middle button to keep those controls available.
- Assign the same stroke to the right and middle buttons to run different actions.
- Side buttons work well if your mouse has them within easy reach.

**Left-click to finish** works only with right-button strokes. Check whether the middle button already has an important role in an app, such as opening a browser link in a new tab or starting autoscroll. You can set up gestures for that app or let the app handle its own input. [App profiles](../profiles/apps), [Use an app’s own gestures](../profiles/passthrough)

## Ordinary middle-clicks {#单击中键会正常传给程序吗}

If the pointer stays within the movement threshold, NextGestures sends an ordinary middle-click on release. Actions such as opening a link in a new tab still work. Moving past the threshold starts the gesture and suppresses the ordinary click.

Disabling the middle or side buttons in **Settings › Trigger & recognition** restores their normal behavior and stops gestures that use those buttons.

## Troubleshooting {#常见问题}

**The gesture does not trigger.** Check that the button is enabled and that the active app is set to use NextGestures.

For stroke recognition and wheel directions, see [Mouse stroke triggers](./gesture) and [Wheel triggers](./wheel).
