---
description: "Assign a global hotkey such as F1 or Ctrl+Alt+T to run a gesture from the keyboard."
---

# Hotkey Triggers {#快捷键触发}

Assign a global hotkey such as <Keys k="F1" /> or <Keys k="Ctrl+Alt+T" /> to run a gesture from the keyboard. A gesture can have a hotkey, a mouse trigger, or both. Both triggers run the same action.

<FeatureVideo id="triggers-hotkey" />

## Setup {#设置步骤}

1. Open **Gestures**, choose a profile, and create or edit a gesture.
2. Select **Hotkey only** under **Trigger**, or use the **Hotkey** section below a mouse trigger.
3. Click **Record hotkey** and press the desired key combination. The field first shows the four modifier indicators (`ctrl`, `alt`, `shift`, and `win`). Pressing the main key finishes the recording.
4. Choose an action and click **Save**.
5. Try the hotkey in a window where the profile applies.

![A screenshot gesture that uses F1 as its only trigger](/images/ui/pane-hotkey.png){.shot .narrow}

<p class="shot-cap">A screenshot action with F1 as its only trigger</p>

Use **Re-record** to replace the hotkey or **Clear** to remove it. The gesture list displays a keyboard icon for hotkey-only gestures.

## Supported keys {#可以用什么键}

- Use a single key such as <Keys k="F1" /> or add modifiers such as <Keys k="Ctrl" />, <Keys k="Alt" />, <Keys k="Shift" />, or <Keys k="Win" />.
- Every binding needs exactly one main key, such as a letter, digit, or function key.
- Trigger hotkeys accept the same main keys as the Send keys action. [Recording and supported keys](../actions/hotkey#录制与支持的按键)

::: tip Key names on macOS
The config stores the same modifier names on both systems. On macOS, the app shows them as Mac keys: Ctrl appears as Control, Alt as Option, and Win as Command (⌘). Shift stays the same. The four indicators in the recording field use these names too.
:::

## Which profile applies {#在哪里生效}

- A binding in the foreground app's profile takes priority. If that profile does not bind the hotkey, NextGestures checks Global.
- The same combination can run different actions across profiles. For example, <Keys k="F1" /> can open a site in Global and send keystrokes in Photoshop.
- Each combination must be unique within its profile and must differ from the pause / resume hotkey. The editor checks this when you save. [Pause gestures and hotkeys](../settings/toggle)
- Apps set to use their own gestures ignore NextGestures hotkey actions. [Use an app’s own gestures](../profiles/passthrough)
- Disabling a gesture also disables its hotkey.

## When does it run? {#什么时候执行}

The action runs when you release the hotkey. This prevents held modifiers such as <Keys k="Ctrl" /> or <Keys k="Alt" /> from interfering with the action, for example when the action itself sends keystrokes.

- Release the combination within about two seconds.
- Keep the same window in the foreground until you release it.

## Global key registration {#注意事项}

::: warning NextGestures registers hotkeys globally
After the system accepts a registration (on Windows and macOS alike), NextGestures receives that key combination and other apps no longer receive it. A hotkey assigned only in one app profile is still intercepted in other apps, where it may do nothing. Choose a combination that other apps do not need.
:::

- A combination already registered by another app shows a warning in the editor and in the gesture list. Choose a different combination.
- On macOS, the system does not report conflicts with other apps. Whichever app registers the combination first receives it, so no warning appears. Starting with macOS 15, the system rejects combinations that use only Option or Option+Shift as modifiers, and these show the registration warning.
- The editor captures key combinations during recording. A combination already registered elsewhere can be recorded, but the conflict prevents normal use after saving.
- The [master switch](../settings/toggle) pauses gestures and hotkeys together. Only the pause / resume hotkey stays active.

![A warning that another program has registered the key combination](/images/ui/pane-hotkey-busy.png){.shot .narrow}

<p class="shot-cap">The editor warns when another app has registered the combination</p>

## Troubleshooting {#常见问题}

**The hotkey does nothing.** Check that you clicked **Save**, that the hotkey has no registration warning, that the app uses NextGestures, and that **Pause gestures and hotkeys** is unchecked. Release the combination promptly.

**An AI action gets no selected text.** Select text in the foreground app before pressing the hotkey. NextGestures sends <Keys k="Ctrl+C" /> to read that selection. On macOS, it first reads the selection through Accessibility and sends <Keys k="⌘+C" /> only if that fails. [AI actions](../ai/)
