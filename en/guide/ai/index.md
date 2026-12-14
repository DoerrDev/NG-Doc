---
description: "AI actions send selected text to your AI service."
---

# AI Actions: Setup and use {#ai-动作-配置与使用}

AI actions send selected text to your AI service. They can show the result in a card next to the selection or replace the original text. NextGestures includes three presets, AI Translation, AI Polishing, and Jyutping. You can also write a prompt for your own action.

<FeatureVideo id="ai-index" />

Manage all your actions under **AI Actions** in the sidebar.

## Step 1. Configure the AI service {#setup-ai}

NextGestures uses an OpenAI-compatible API. Enter an endpoint and, if your provider requires one, an API key.

1. Open **AI Actions** in the sidebar and click **Model settings** in the upper-right corner. You can also go to **Settings** › **AI model**.
2. Fill in the following fields.
   - **OpenAI-compatible API URL**. Enter a base URL such as `https://api.openai.com/v1`. NextGestures appends the remaining path automatically. You can also enter the full `.../chat/completions` URL. Use an address without query parameters or embedded credentials.
   - **API Key**. Enter the key from your provider. Leave this blank for services that don’t require a key, such as some local deployments.
   - **Model**. Enter the exact model name from your provider. This field is required.
3. Click **Test connection** to try the values you just entered. A successful test shows the reply and response time. If it fails, check the highlighted field, including the endpoint, API key or model name. For a local model, make sure the server is running.
4. Click **Save** to apply these settings to AI actions and the [Help assistant](../settings/feedback). Testing leaves your saved settings unchanged. **Cancel** restores the last saved values.

![AI model configuration in NextGestures](/images/ui/settings-ai.png){.shot .mid}

The status badge next to the page title changes from **Service not configured** to the model name.

::: warning What gets sent and stored
When you trigger an action, the text you selected is sent to your configured AI service. Use a service you trust and avoid selecting passwords, keys, and other sensitive information. Your API key is stored in a local configuration file. Remove it before sharing that file.
:::

## Step 2. Bind an AI action to a gesture {#第二步-把-ai-动作绑定到手势}

There are two ways to bind an action.

- **From AI Actions.** Select an action under **My actions**, then click **Save and bind gesture**. NextGestures opens **Gestures** and creates a new gesture with that action selected. Set a trigger and save.
- **From a gesture.** Create or edit a gesture, then select the action from the **AI actions** group in the action grid.

AI actions always run after you release the trigger. The immediate option under **Run When** is unavailable for AI actions.

## Step 3. Select and trigger {#第三步-选中文字-触发}

Select text in any app, then draw the gesture or press its hotkey.

- **Reading the selection.** NextGestures presses <Keys k="Ctrl+C" /> once to read the selection. It works with text that the app allows you to copy and restores the previous clipboard content after reading. On macOS, NextGestures first reads the selection directly through Accessibility and presses <Keys k="⌘+C" /> only if that fails. To replace text, it presses <Keys k="⌘+V" />.
- **While processing.** A card appears immediately near your selection. Its title shows the action name with a blinking dot. Shimmering placeholders give way to the response as it arrives.
- **Canceling.** Press <Keys k="Esc" />, click outside the card, or switch to another window. The card closes and the request is canceled.
- **Running another action.** Only one AI action can run at a time. If you trigger another one while the first is running, you’ll see “Another AI action is in progress. Please wait.”

## How results appear {#结果怎样呈现}

Each AI action has a **Result handling** setting. See [Custom AI actions](/en/guide/ai/custom#结果处理).

<AiModes />

| Setting | Behavior |
| --- | --- |
| Show in bubble | Shows the result in a card near the selection and leaves the original text in place. |
| Replace selection | Pastes the result over the original text and restores the previous clipboard content. A card appears while the request runs. After the replacement, it shows **Edit notes** if you enabled **Explain the changes after replacing**. Otherwise the card closes. |

A result card contains a muted title and the result text.

- **Copy.** When generation ends, click the card to copy the result. The title briefly shows “Copied ✓”. Hovering over the card shows “click to copy”.
- **Close.** Press <Keys k="Esc" />, click outside the card, or switch windows. Click a notice or error card to dismiss it.
- **Position.** When the card appears above your selection, its top edge stays in place. The card reserves space based on the length of the original text, so it doesn’t jump as the response arrives.
- **Appearance.** The card follows the system light or dark color mode.

Two special cases apply when replacing a selection.

- **The response matches the original.** NextGestures leaves the selection as it is. If edit notes are enabled, “The text already reads naturally. No changes needed 👍” appears for about 2.5 seconds.
- **The replacement fails.** This can happen in ordinary web page text, read-only documents, or password fields, or if you switch windows or change the selection during processing. NextGestures checks whether the paste succeeded. If it didn’t, it shows an **AI result** card from which you can copy the result.

::: tip Undo a replacement
Press <Keys k="Ctrl+Z" /> (<Keys k="⌘+Z" /> on macOS) in the original app if it supports undo.
:::

## Frequently asked questions {#常见问题}

**The app says there is no text it can copy.** Select text in an app that supports copying and try again. The notice closes after about 2.5 seconds.

**The card says “Something went wrong”.** The card shows the reason for the error.

| Error | What to do |
| --- | --- |
| Set a model first | Enter a name in **Model** in the AI model settings. |
| Invalid AI endpoint URL or unsupported scheme | Check **OpenAI-compatible API URL** and use HTTP or HTTPS. |
| Failed to connect to the AI endpoint | Check your network and the URL. |
| AI request timed out | Requests time out after 10 seconds trying to connect or 60 seconds overall. Try again later. |
| AI endpoint authentication failed (HTTP 401 or 403) | Check **API Key**. |
| AI endpoint or model not found (HTTP 404) | Check the endpoint URL and model name. |
| AI endpoint rate limited (HTTP 429) | Try again later. |
| Incomplete reply or empty response | Try another model or try again later. For a custom action, also review the prompt. |
| The selected text is too long | The selection exceeds 256 KB. Select less text and try again. |
| Clipboard busy or foreground window changed | Wait a moment, keep the target app in the foreground, and try again. |

**Why does the AI Actions page show “Service not configured”?** Fill in **OpenAI-compatible API URL** and **Model**. The API key can be blank if the provider doesn’t require one.

**Why does my gesture show “Removed AI action”?** The linked action was deleted. Edit the gesture and select a different action.
