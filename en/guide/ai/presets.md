---
description: "On first launch, NextGestures adds three presets to My actions on the AI Actions page."
---

# Built-in presets {#内置预设}

On first launch, NextGestures adds three presets to **My actions** on the **AI Actions** page. You can rename them, change their icons and prompts, or delete them just like actions you create yourself.

<FeatureVideo id="ai-presets" />

Set up an AI service first. See [AI Actions: Setup and use](/en/guide/ai/#setup-ai).

| Preset | Result handling | What it does |
| --- | --- | --- |
| AI Translation (`AI 翻译`) | Show in bubble | Translates non-Chinese text into Simplified Chinese, and Chinese into English |
| AI Polishing (`AI 润色`) | Replace selection and show edit notes | Rewrites English to sound natural, including text that mixes English and Chinese |
| Jyutping (`粤拼`) | Show in bubble | Converts Chinese to Hong Kong Traditional Chinese and adds Jyutping pronunciations |

## AI Translation {#ai-翻译}

Select text and trigger the action. The translation appears in a card near the selection, and the original text stays in place.

- The action translates non-Chinese text into Simplified Chinese and Chinese text into English.
- It keeps formatting such as line breaks, lists, Markdown, and code.
- The result appears as it is generated. When it finishes, click the card to copy it.

Selecting `Where is the nearest subway station?` produces `最近的地铁站在哪里？`. Selecting `今天开会改到下午三点。` produces an English translation.

To translate into another language, edit the prompt or [create a custom AI action](/en/guide/ai/custom).

## AI Polishing {#ai-润色}

Select English text in an editable field or document. The selection can include some Chinese. Trigger the action to replace the selection with a more natural English version.

- It corrects spelling, grammar, word choice, and capitalization of proper nouns.
- It rewrites awkward phrasing using natural English.
- It translates Chinese phrases and integrates them into the sentence. If the Chinese repeats what the English already says, it removes the duplicate.
- It keeps the original meaning and tone, including casual phrasing. It preserves choices such as starting with lowercase, ending with or without punctuation, and including line breaks, code, URLs, @mentions, and emojis.

For example, selecting `i want to ask u about the 会议 on monday` can produce `I want to ask you about the meeting on Monday`. The exact wording depends on the model.

After the replacement, the progress card becomes an **Edit notes** card with the original text, up to five reasons for the edits, and the revised text. Click the card to copy it. If the original already reads naturally, it stays as it is, and the card shows “The text already reads naturally. No changes needed 👍”.

To skip the notes, select the preset under **AI Actions**, clear **Explain the changes after replacing**, remove the instructions for generating notes from the prompt, and save.

![AI Polishing preset in the AI Actions editor](/images/ui/ai-polish-form.png){.shot .mid}

<p class="shot-cap">AI Polishing replaces the selection and shows edit notes when enabled.</p>

If the selection is read-only, the result appears in a card. See [how results appear](/en/guide/ai/#结果怎样呈现).

## Jyutping {#粤拼}

Select Chinese text and trigger the action. The result appears in a card near the selection, and the original text stays in place.

- The action converts Simplified Chinese to Hong Kong Traditional Chinese using context to resolve ambiguous characters. It also annotates text that is already Traditional Chinese.
- It adds one pronunciation in parentheses after each Chinese character, with a tone number from 1 to 6. It chooses the reading based on context.
- It transliterates the text and leaves the wording as written.
- It preserves line breaks, punctuation, spaces, English text, numbers, URLs, code, and emojis. Chinese characters inside URLs or code are left without annotations.

Selecting `学习中文。` produces `學(hok6)習(zaap6)中(zung1)文(man4)。`.

The AI model chooses readings from context. Verify uncommon characters and characters with multiple readings.

## Recover a deleted or edited preset {#删除或改坏了预设}

Deleted presets are removed permanently. If a prompt stops working after you edit it, use the descriptions above to rewrite it or create a new action.
