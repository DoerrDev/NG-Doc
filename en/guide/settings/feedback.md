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

## Contact the developer {#contact}

Open **Help › Contact the developer**, enter a nickname and describe the steps to reproduce the issue. No AI setup is needed. Click Send or press <Keys k="Ctrl+Enter" />. On macOS, <Keys k="⌘+Enter" /> also works. If a request times out, retrying checks whether the message already arrived.

### Attach screenshots, recordings or files {#attachments}

Choose **Screenshot** or **Record** beside the message box to attach the result directly. You can also select existing images, videos and audio. Attach up to six files totaling 30 MB per message. Audio and video clips can each last up to five minutes. Previews become available after the server checks and processes the files.

### Include a diagnostic log {#diagnostics}

For trail, wake or display issues, reproduce the problem first. Choose **Log**, select a time range and review the contents before sending. The log covers up to 2,048 recent events since launch. It excludes pointer coordinates, typed text, clipboard contents and screenshots. The log and message share a 4,000-character limit. Shorten the message if necessary.

### Read replies {#replies}

Click a system notification to open the conversation. If notifications are unavailable, check the unread indicator on **Help**. Replies are marked as read only after they appear on screen.

### Data sent {#privacy}

The feedback server receives your nickname, message, any attachments and log you include, the app version and an anonymous ID that groups conversations from this device. Background checks for replies include the ID, version and operating system type.

::: warning Review before sending
Text may sync to the developer’s GitHub and Telegram. Remove passwords and API keys, and check screenshots and recordings for private information.
:::

## Troubleshooting {#常见问题}

**Syncing or sending fails.** Check your internet connection. The requests have a short timeout. On an unstable connection, click refresh or resend the message after a moment.

**Can I use gestures offline?** Yes. The internet connection is used for online AI services, feedback, reply notifications, and update checks.
