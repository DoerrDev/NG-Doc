---
description: "Clean a column of repeated IDs locally. Preview the result before changing the selection. No AI model is required."
---

# Remove duplicate lines with a Lua mouse gesture

Clean a column of repeated IDs locally. Preview the result before changing the selection. No AI model is required.

## Set it up and test it

1. Enable Lua scripts in General settings. Open the workspace, choose the line deduplication preset and expand the console.
2. Enter A17, B04 and A17 on separate lines in the sample input. Run the test and verify only A17 and B04 remain.
3. Bind a gesture, record the stroke and choose result card output. Save, select the three lines in a text editor and draw the stroke.

```text
A17       A17
B04   →   B04
A17
```

## Why does only the console test work?

The console uses sample input, but a gesture reads the live selection. Check that the text is copyable and Lua is enabled. Use clipboard output to preserve the source table.

---

[Full guide](../guide/actions/lua) · [Download and install](../guide/) · [Use cases](./)

[Translate selected text without replacing the original →](./translate-selection)
