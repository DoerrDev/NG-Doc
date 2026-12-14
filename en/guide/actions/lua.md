# Lua scripts {#lua}

To remove duplicate lines from selected text, start with a preset. No AI setup is needed. Lua is off by default.

## Bind a preset to a gesture {#bind}

1. Enable **Lua scripts** in **Settings › General**, then open **Lua scripts** in the sidebar. You can also choose the Lua action in the gesture editor and confirm **Enable**.
2. Select **Unique lines**. Open **Console** and enter A, B, A on three separate lines in **Sample input**. Click **Run test**. You should see just A and B on separate lines.
3. Click **Bind gesture** and choose a trigger. Start with **Show result card** to check the result before trying **Copy to clipboard** or **Replace selection**. Save the gesture.
4. Select a few lines in another app and trigger the gesture. Edit the gesture to change its script or output later.

## Write your own script {#edit}

Click **New script** and give it a name. This example capitalizes the selected English text and wraps it in brackets:

```lua
local text = ng.selection()
return "[" .. string.upper(text) .. "]"
```

During a test, `ng.selection()` reads the sample input. A gesture uses the actual selection. Try `hello` and expect `[HELLO]`. Save edits before binding.

Turning Lua off pauses execution but keeps scripts and bindings. To delete a script in use, first remove or reassign every gesture that uses it.
