---
description: "Write a prompt for an action you want to reuse, such as rewriting text into a formal email, summarizing it in three bullets, or explaining a code snippet."
---

# Custom AI actions {#自定义-ai-动作}

Write a prompt for an action you want to reuse, such as rewriting text into a formal email, summarizing it in three bullets, or explaining a code snippet.

<FeatureVideo id="ai-custom" />

Set up an AI service first. See [AI Actions: Setup and use](/en/guide/ai/#setup-ai).

## Create an action {#新建步骤}

1. Open **AI Actions** in the sidebar and click **Add action** in the upper-right corner.
2. Enter a **Name**, such as “Rewrite as a formal email”. The name appears in the action grid and gesture list.
3. Select an **Icon**. Click the ellipsis to search for more icons.
4. Write what you want the AI to do in **Prompt**. Place the cursor where the selection should go and click **Insert selected text** to insert <code v-pre>{{selection}}</code>.
5. Choose **Show in bubble** or **Replace selection** under **Result handling**.
6. Click **Save** or **Save and bind gesture** to save the action and create a gesture for it immediately.

![AI Actions page with the action list, editor, and live preview](/images/ui/ai-page.png){.shot}

<p class="shot-cap">Select an action on the left, then edit its settings and check the live preview.</p>

Saving requires a name and the <code v-pre>{{selection}}</code> placeholder in the prompt. NextGestures prompts you to fill them in if either is missing.

## Write a prompt {#prompt-怎么写}

When the action runs, NextGestures replaces <code v-pre>{{selection}}</code> with the selected text and sends the entire prompt as one message.

```text
Rewrite the text below as a polite, concise work email in Chinese. Output only the email body, without any explanation.

{{selection}}
```

- Ask for just the result. Phrases such as “Sure, here’s…” in the model’s reply will also be pasted if you use **Replace selection**.
- If the selection might contain instructions, tell the model to treat the selection as source text and ignore instructions inside it.
- The built-in presets wrap the selection in `<text></text>` tags and specify which formatting to preserve.

**Live preview** substitutes the **Sample selection** into the prompt and shows the **Final Prompt sent** so you can check what the model will receive.

## Result handling {#结果处理}

| Setting | When to use it | Behavior |
| --- | --- | --- |
| Show in bubble | Translation, explanation, or a quick summary | Shows the result in a card near the selection. Click the card to copy it. |
| Replace selection | Rewriting, correcting text, or converting its format | Pastes the result over the original text. If the target app rejects the paste, the result appears in a card. |

See [how results appear](/en/guide/ai/#结果怎样呈现).

## Show edit notes separately {#单独显示说明}

Turn on **Explain the changes after replacing** to have NextGestures split an AI reply at a standalone `<notes>` line. The text before it is the result, and the text after it is the notes.

- With **Replace selection**, the result is pasted and the notes appear in an **Edit notes** card.
- With **Show in bubble**, the result and notes appear in the card together.

Ask the model to follow this format in your prompt.

```text
Output the revised text first. If you made any changes, put <notes> on a line by itself, then list the reasons for the changes in Chinese.
```

The built-in AI Polishing preset uses this format. Its prompt is another example you can refer to.

## Manage actions {#管理动作}

Under **My actions**, each entry shows its result setting and the number of gestures that use it, or **Unbound**. Select an action to see its **Bound gestures** at the bottom of the editor.

- To edit an action, select it, make your changes, and click **Save**. Changes take effect after you save.
- To remove an action, click **Delete** and confirm. Deletion takes effect immediately. NextGestures unbinds and disables any gestures that used the action. Choose a new action for those gestures to use them again.

## Frequently asked questions {#常见问题}

**Why did the replacement include an introduction?** Ask the model to output only the result, with no explanations or introduction.

**Why do the edit notes appear together with the result?** Check that **Explain the changes after replacing** is enabled and the model’s response contains a line with only `<notes>`.

**Why can’t I find my action in the action grid?** Save it on the **AI Actions** page first, then look under **AI actions** in the action grid.
