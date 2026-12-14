---
description: "Move the pointer to a screen edge or corner, then scroll, click, or dwell there to run an action. There is no trigger button to hold."
---

# Screen Edge and Corner Triggers {#边角触发}

Move the pointer to a screen edge or corner, then scroll, click, or dwell there to run an action. There is no trigger button to hold.

<FeatureVideo id="triggers-edge" />

## Available zones {#可用的区域}

Each screen has eight zones: top-left, top, top-right, right, bottom-right, bottom, bottom-left, and left.

<EdgeZones />

- An edge is a strip about 3 pixels wide at the outside of the screen. Move the pointer all the way to the edge.
- Each corner extends about 32 pixels along its two adjoining edges. Sliding along an edge into that area also counts.
- On multiple monitors, each display is evaluated separately. Only the outer edges and corners of the desktop work. An edge shared with a neighboring display does not count.

## Setup {#设置步骤}

1. In **Gestures**, select a profile, click **New Gesture**, and enter a name.
2. Choose **Screen edge or corner** in the editor and select a zone on the diagram, such as the top-right corner.
3. Under **Trigger mode**, choose wheel, click, or dwell.
4. Choose an action and click **Save**.
5. Move the pointer to the chosen zone and test the trigger.

![An edge trigger set to dwell for 600 ms in the top-right corner](/images/ui/pane-edge.png){.shot .narrow}

<p class="shot-cap">An action that triggers when you dwell in the top-right corner</p>

## Trigger modes {#触发方式}

| Mode | Input |
| --- | --- |
| Wheel | Scroll at the edge or corner in the selected direction |
| Click | Click and release the selected right, middle, or side button without moving |
| Dwell | Keep the pointer in the zone for the specified time |

Changing zones keeps the selected trigger mode.

### Wheel {#滚轮}

Select **Wheel ↑** or **Wheel ↓** under **Wheel direction** and save. You can also use **Map** to create a trigger from an edge or corner, or start recording under **Mouse stroke** and scroll at the edge or corner. The editor switches to **Screen edge or corner** automatically.

NextGestures intercepts the triggering scroll so the window underneath stays in place.

### Click {#单击}

Choose a button and save.

- Click without dragging. If the pointer moves farther than the minimum movement needed to start a gesture, NextGestures passes the input through.
- If the zone has no matching click trigger, the click reaches the current window as usual.
- Edge and corner clicks work independently of the enabled trigger buttons in Settings.
- Edge and corner clicks support the right, middle, and side buttons.

### Dwell {#停留}

Set the dwell duration to 100–10,000 ms. The default is 600 ms. After resting in the zone for that duration, the action runs once. Move the pointer out and back in to trigger it again. Configure dwell from the diagram without recording or pressing a button.

## Behavior {#使用细节}

- Timing is fixed. A wheel gesture runs about 0.4 seconds after scrolling stops, a click runs on release, and a dwell runs after its duration elapses.
- Edge and corner triggers respect the master switch and the foreground app's profile mode. They are inactive in apps set to use their own gestures.
- Edge and corner triggers are inactive in fullscreen apps, such as fullscreen games and video players.
- Pressing any mouse button while scrolling in the zone discards the wheel gesture.
- App profiles take precedence over Global. [Global profile](../profiles/global), [App profiles](../profiles/apps)

## Troubleshooting {#常见问题}

**Scrolling or clicking does nothing.** Move the pointer all the way to an outside edge. Check that the active window is out of fullscreen, **Gesture recognition** is on, and the app uses NextGestures. [Use an app’s own gestures](../profiles/passthrough)

**Dwelling does nothing.** Keep the pointer in the zone for the full duration. Leaving and returning restarts the timer. Very short durations can cause unintended triggers when the pointer crosses the zone.
