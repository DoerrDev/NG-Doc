---
description: "Record a series of key presses and replay it with a gesture, including the time between key events. Select Sequence in the Advanced group of the action grid."
---

# Key Sequence {#按键序列}

Record a series of key presses and replay it with a gesture, including the time between key events. Select **Sequence** in the **Advanced** group of the action grid.

<FeatureVideo id="actions-key-sequence" />

Use this for a fixed series of operations, such as <Keys k="Ctrl+A" /> to select all followed by <Keys k="Ctrl+C" /> to copy, or <Keys k="Tab" /> followed by <Keys k="Enter" /> in a form. For a single key combination, use [Send keys](/en/guide/actions/hotkey).

## Set up the action {#设置步骤}

1. Edit a gesture and choose **Sequence** under **Advanced**.
2. Click **Start recording**. The button briefly shows “Starting recording…”, followed by “Recording. Press the keys you need, then click Stop.”
3. Press the keys in order. Each press and release appears in the list as it happens.
4. Click **Stop recording**. The button briefly shows “Stopping recording…”, and the recorded events are stored as the gesture’s action.
5. Click **Test**. The button counts down and shows “Switch to the target window”. Switch to the intended window before the countdown ends. After checking the result, click **Save**.

## What gets recorded {#录制内容}

Each row is one key event.

| Column | Meaning |
| --- | --- |
| Key | The key name, such as `ctrl`, `a`, or `enter`. Numeric keypad keys appear as `num 1` and similar names. |
| Down / Up | Whether you pressed or released the key. |
| Delay | The milliseconds elapsed since the previous event. The first event has no delay. |

The list is read-only. To change the sequence, click **Re-record** to start over, or use the **Clear** icon to remove it.

- Playback preserves the exact order and pauses between events. The time before the first key event is excluded.
- If any keys are still held when you stop recording, NextGestures adds their release events.
- Holding a key long enough to repeat it records a single press.
- Keys held before you started recording are ignored.

## Recording and playback notes {#注意事项}

::: warning Keep the settings window in focus
If you switch away while recording or the settings window loses focus, NextGestures cancels the recording and displays “The settings window lost focus. Recording was canceled.” Start recording again.
:::

- During recording, the settings window captures key events without acting on them.
- If you stop before pressing any keys, NextGestures shows “No keys were recorded.” and keeps the previous sequence.
- During a test, leave the settings window before the countdown ends. Otherwise, NextGestures shows “Switch to the window you want to test before the countdown ends”.
- The foreground window receives the playback. Another trigger is ignored while a sequence is still playing.
- Sequences saved in earlier versions still work. They use a fixed 30 ms interval between events.
