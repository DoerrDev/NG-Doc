---
description: "Use a gesture to press a key combination for you. For example, Ctrl+W closes a browser tab and Alt+← goes back. Select Send keys in the action grid to get started."
---

# Send keys {#发送按键}

Use a gesture to press a key combination for you. For example, <Keys k="Ctrl+W" /> closes a browser tab and <Keys k="Alt+←" /> goes back. Select **Send keys** in the action grid to get started.

<FeatureVideo id="actions-hotkey" />

::: tip Sending keys and triggering gestures
**Send keys** is an action that NextGestures runs after a trigger. To start a gesture by pressing a key, see [Hotkey trigger](/en/guide/triggers/hotkey).
:::

## Set up the action {#设置步骤}

1. Edit a gesture and select **Send keys** in the action grid.
2. Under **Key combo**, click **Record hotkey**. The box shows the `ctrl`, `alt`, `shift`, and `win` modifiers and the prompt “Press a key combination…”.
3. Press the combination you want to send. For example, hold <Keys k="Ctrl" /> and press <Keys k="W" />. Recording ends as soon as you press the main key, so you can release the keys.
4. Check the combination shown in the box. To change it, click **Re-record** or click the **Clear** icon beside it.
5. Click **Save**.

While recording, the button changes to **Cancel**. Switching to another window also ends recording. The gesture list shows the recorded combination in the **Action** column, for example `ctrl+w`.

## Recording and supported keys {#录制与支持的按键}

A combination consists of one main key and any number of modifiers. You can use <Keys k="Ctrl" />, <Keys k="Alt" />, <Keys k="Shift" />, and <Keys k="Win" />, or record a main key by itself, such as <Keys k="F5" />.

Supported main keys include the following.

- Letters `A`–`Z` and digits `0`–`9`
- <Keys k="F1" /> through <Keys k="F24" />
- <Keys k="Tab" />, <Keys k="Enter" />, <Keys k="Esc" />, <Keys k="Space" />, <Keys k="Backspace" />, <Keys k="Delete" />, <Keys k="Insert" />, <Keys k="Home" />, <Keys k="End" />, <Keys k="PageUp" />, and <Keys k="PageDown" />
- The four arrow keys, `PrintScreen`, and `CapsLock`
- Punctuation keys `-`, `=`, `,`, `.`, `/`, `;`, `'`, `[`, `]`, `\`, and `` ` ``

NextGestures ignores media keys, numeric keypad keys, and other keys outside this list.

NextGestures intercepts supported keys during recording. You can record combinations such as <Keys k="Win+←" /> or shortcuts already assigned to other apps without triggering them. Windows reserves <Keys k="Win+L" /> and <Keys k="Ctrl+Alt+Delete" />, which are unavailable for recording.

::: tip Keys on macOS
- The app shows <Keys k="Ctrl" />, <Keys k="Alt" />, and <Keys k="Win" /> as Control, Option, and Command. To send a common Mac shortcut such as <Keys k="⌘+W" />, hold Command while recording. A combination recorded with Control sends the Control key.
- In a config imported from Windows, `ctrl` means the Control key on macOS. It is not converted to Command, so re-record the combination if needed.
- Only <Keys k="F1" /> through <Keys k="F20" /> are supported. F21–F24 and `PrintScreen` are not. <Keys k="Insert" /> maps to the Help key on Mac keyboards.
:::

## Where keys are sent {#按键发到哪里}

NextGestures sends the recorded combination to the foreground window with keyboard focus, as if you had pressed it yourself. Bring the intended window to the foreground before using the gesture, even if your pointer is already over it.

## Test the action {#测试按钮}

Click **Test** to send the key combination once. The NextGestures settings window receives it because it has focus when you click the button. Use this to check that the combination was recorded and sends without errors. To see the effect in your app, save the gesture and trigger it with that app in the foreground.

## Frequently asked questions {#常见问题}

**The gesture runs, but the app does nothing.** Check that the combination works when you press it yourself in the target app and that the intended window has focus.

**Do modifiers from the trigger carry over into the keys being sent?** A hotkey-triggered action waits until you release the trigger keys. See [when hotkey actions run](/en/guide/triggers/hotkey#什么时候执行).

**Why does pressing a modifier during recording do nothing?** Press a main key to finish recording.
