---
description: "Use a gesture to open a URL in your browser. You can include selected text in the address to search for it quickly. Select Open URL in the action grid."
---

# Open URL {#打开网址}

Use a gesture to open a URL in your browser. You can include selected text in the address to search for it quickly. Select **Open URL** in the action grid.

<FeatureVideo id="actions-open-url" />

## Set up the action {#设置步骤}

1. Edit a gesture and select **Open URL**.
2. Enter a full address in **URL**, such as `https://www.example.com`. A new action defaults to `https://www.google.com/search?q={selection}`.
3. Click **Test** to check that the address opens, then click **Save**.

The action opens links in your Windows default browser. To use a different browser, change the default in Windows settings. On macOS, links also open in the system default browser.

## Search selected text with {selection} {#用-selection-搜索选中的文字}

Add `{selection}` to the URL. When you trigger the gesture, NextGestures substitutes the text you currently have selected.

1. NextGestures sends <Keys k="Ctrl+C" /> to the foreground window to copy the selection.
2. It trims leading and trailing whitespace and URL-encodes the text, including Chinese characters, spaces, and symbols such as `&`.
3. It restores the clipboard’s previous text.

NextGestures waits up to about half a second for the selection.

macOS works differently. NextGestures first reads the selected text directly through Accessibility, without touching the clipboard. Only if that fails does it send <Keys k="⌘+C" />, wait up to about one second, and then restore the clipboard exactly as it was, including images and other non-text content.

### Examples {#例子}

| Search engine | URL |
| --- | --- |
| Google | `https://www.google.com/search?q={selection}` |
| Baidu | `https://www.baidu.com/s?wd={selection}` |
| Bing | `https://www.bing.com/search?q={selection}` |

Select text in a page or document, then trigger the gesture to open the search results in your browser.

## Usage notes {#注意事项}

::: warning Selection and clipboard behavior
NextGestures gets the selection by pressing <Keys k="Ctrl+C" />. If there is no selection or the current app does not respond to <Keys k="Ctrl+C" />, `{selection}` becomes an empty string and the search opens with an empty query. On Windows, the action only restores clipboard text. If the clipboard held an image, for example, that image is lost.
:::

- If the URL is invalid or Windows has no app associated with the link, a brief error appears on screen.
- When the URL has no `{selection}` placeholder, it opens directly and leaves the clipboard untouched.
- The action accepts other link types recognized by Windows. For everyday use, enter a full address starting with `https://`.

::: tip Call a service in the background
Use [HTTP Request](/en/guide/actions/http-request) to call an API or webhook, or send selected text in a POST request.
:::
