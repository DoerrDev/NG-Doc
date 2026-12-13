---
description: "Open Help in the sidebar. Choose the tutorial to revisit a chapter in the live interface, or open Documentation in your browser. Both work without an AI model."
---

# Help and feedback

Open **Help** in the sidebar. Choose the tutorial to revisit a chapter in the live interface, or open **Documentation** in your browser. Both work without an AI model.

<FeatureVideo id="settings-feedback" />

![Help page](/images/ui/help-home.png){.shot}

## Ask the AI assistant

Configure and save a model under [Settings › AI model](../ai/#setup-ai). The assistant shares it with AI actions.

- Choose **Troubleshoot** to investigate a missed gesture or ask how to use a feature. Reproduce the problem first so the assistant can check recent matches. Expand the sources above an answer to see the diagnostics, code or documentation it used.
- Choose **Suggest a feature** to turn an idea into a draft. Preview it, check the text and send it to the developer when ready.

Press <Keys k="Ctrl+Enter" /> to send a question. The paperclip lets you attach a UTF-8 text file up to 24 KB. Remove it before sending if you change your mind. Use **History** to reopen or clear conversations stored on this computer.

::: warning Privacy
Your configured AI provider receives your question, attached text and any relevant diagnostics, code or documentation excerpts. Diagnostics may include recent gesture matches and recognition settings. Keep passwords, API keys and full configuration files out of chats.
:::

## Contact the developer

1. Choose **Help › Contact the developer**. This requires an internet connection and works without AI.
2. Enter a nickname, such as Alex. The limit is 64 characters.
3. Enter your question or suggestion under **New message**. The limit is 4,000 characters. Include what you were trying to do, what happened, and what you expected.
4. Click **Send feedback** or press <Keys k="Ctrl+Enter" /> in the message box. On macOS, this is also the Control key, not ⌘.

Once sent, your message appears in the conversation and the input clears. The button shows **Sending…** while the request is in progress.

- Both nickname and message are required. The app prompts for whichever is missing.
- If sending fails, the app shows the reason and keeps the message so you can retry.
- The app remembers your nickname after a successful send.

## View the conversation and replies {#查看对话与回复}

The conversation lists your messages and developer replies in order, with replies labeled **Developer**. Times use your computer's local time. If no conversation exists, you can start by sending a message.

The app loads the conversation when you open the page and refreshes it every few seconds. The status appears at the top right.

| Status | Meaning |
| --- | --- |
| Syncing | Fetching the conversation |
| Synced | The conversation is up to date |
| Sync failed | The request failed. The reason appears below |

To refresh immediately, click the refresh icon in the conversation header.

## Reply notifications {#开发者回复的提醒}

The app periodically checks for new developer replies in the background. Unread replies cause these indicators to appear.

- A dot on **Help** in the left navigation. Hover to see the number of unread messages.
- An unread count on **Contact the developer**.

Open the message thread and let it load to mark replies as read and clear the dots.

## Data sent {#发送了哪些数据}

- The nickname and feedback you enter.
- An anonymous ID generated on your computer. It is a hash of the system's machine identifier and groups messages from the same computer without transmitting the original identifier.
- The app version and operating system type.

While NextGestures runs, it periodically sends the anonymous ID, version, and platform to the same server in a status check and asks whether any replies are unread.

::: warning Privacy
Feedback is sent to the developer's server and stored there. Keep passwords, API keys, and other sensitive information out of messages.
:::

## Troubleshooting {#常见问题}

**Syncing or sending fails.** Check your internet connection. The requests have a short timeout. On an unstable connection, click refresh or resend the message after a moment.

**Can I use gestures offline?** Yes. The internet connection is used for online AI services, feedback, reply notifications, and update checks.
