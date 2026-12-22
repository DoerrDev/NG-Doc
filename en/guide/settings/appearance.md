---
description: "NextGestures shows a trail while you draw and briefly displays the action name when the gesture matches."
---

# Trail and Hint Appearance {#轨迹与提示外观}

NextGestures shows a trail while you draw and briefly displays the action name when the gesture matches. Adjust these styles under **Settings › Trail appearance** and **Settings › Trigger hints**. These changes do not affect recognition.

<FeatureVideo id="settings-appearance" />

To change the interface colors, see [Skins and custom skins](./skins).

Open **Settings** and search for an option. Appearance changes save automatically. AI model changes require **Save**.

## Trail appearance {#轨迹外观}

### Choose a brush independently {#brush}

To keep the interface and change just the trail, choose **Resonance**. Two waves follow your stroke and a point of light retraces it on release. Adjust amplitude for height, wavelength for spacing, frequency for speed, and trail lifetime for how long it lingers.

Each brush remembers its settings. **Reset current trail** resets only that brush. Choose **Follow skin** to switch brushes with the skin again.

### Trail options {#options}

![Trail appearance settings](/images/ui/settings-trail.png){.shot .mid}

| Option | What it does |
| --- | --- |
| Quiet mode | Hides both the trail and the hint while gestures still run |
| Show gesture trail | Shows or hides the trail. This option is disabled in quiet mode |
| Trail response | **Auto** releases the overlay after 60 seconds of mouse inactivity and reloads it when you move the pointer. Choose **Fast response** if you often start a stroke without moving the pointer first. It keeps the overlay ready and uses more memory. **Save memory** releases the overlay after 60 seconds without gestures or hints. Pointer movement alone leaves it unloaded, so the next stroke may appear late. |
| Preview | Draws an example trail and updates it as you adjust the settings |
| Trail color | Sets the color of the trail |
| Unrecognized color | Sets the color shown on release when the stroke has no match |
| Trail width | Accepts values from 1 to 16 |
| Glow color | Sets the color of the glow around the trail |
| Glow strength | Accepts values from 0 to 40. Zero disables the glow |

For each color, enter a value, click the swatch to open the color picker, choose one of the eight swatches, or sample a color from the screen.

## Trigger hints {#触发提示}

A short text hint appears when a gesture matches or when you toggle gesture recognition.

![Trigger hint settings](/images/ui/settings-hint.png){.shot .mid}

| Option | What it does |
| --- | --- |
| Always on top | Keeps the hint above every window |
| Font size (px) | Accepts values from 12 to 48 |
| Font color | Sets the hint's text color |
| Horizontal position X (px) | Uses the center of the screen as the origin. Positive values move the hint right |
| Vertical position Y (px) | Uses the center of the screen as the origin. Positive values move the hint down |

A preview hint shows position and style changes as you make them. The virtual desktop dimensions appear at the bottom of the page as a positioning reference.

## General {#通用}

The **General** page has the **Launch at startup** switch and shows the configuration file's location. That file stores all gestures, profiles, AI actions, and settings. Copy it to back up everything. Use import and export to share selected profiles or bring in a configuration from another computer. [Import and export configuration](../profiles/import-export)

::: warning Before sharing a configuration
The full configuration file stores your AI service API key and the headers of HTTP request actions. Remove those details before sharing the file. The **Export config** command omits the AI service API key.
:::
