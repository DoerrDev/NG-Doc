---
description: "Use a gesture to send an HTTP request, optionally with selected text."
---

# HTTP Request {#http-请求}

Use a gesture to send an HTTP request, optionally with selected text. For example, call a webhook, send your selection to a notes or task service, or query your own API. Select **HTTP** in the **Advanced** group of the action grid.

<FeatureVideo id="actions-http-request" />

HTTP requests run in the background and can return a notification, a popup card, or a clipboard entry. To open a web page in your browser, see [Open URL](/en/guide/actions/open-url).

## Set up the action {#设置步骤}

1. Edit a gesture and select **HTTP** under **Advanced**.
2. To the left of **URL**, select `GET`, `POST`, `PUT`, `PATCH`, or `DELETE`. The default is `POST`. Enter an address starting with `http://` or `https://` on the right.
3. Configure the tabs below the URL as needed.
   - **Headers**. Click **Add Header**, and enter a name and value such as `Content-Type` and `application/json`. Rows with an empty name are ignored.
   - **Body**. Enter the content you want to send. Leave it empty for most `GET` requests.
   - **Response**. Choose how to handle the content returned by a successful request.
4. Click **Test** to send a request once. After checking the result, click **Save**.

![HTTP Request editor](/images/ui/pane-http.png){.shot .narrow}

<p class="shot-cap">Enter the URL, then use the Headers, Body, and Response tabs below it.</p>

## Import a curl command {#从-curl-命令导入}

You can import a curl command from API documentation or browser developer tools, which usually offer **Copy as cURL**.

1. Expand **Import from curl command** and paste the entire command.
2. Click **Parse and fill in**. NextGestures fills in the method, URL, headers, and body.

The command must have an HTTP or HTTPS URL for the import to work. Review the imported fields and replace any values you want to fill from a selection with placeholders.

## Include selected text {#带上选中的文字}

Place a placeholder in the URL, headers, or body to insert the current selection when the gesture runs.

| Placeholder | Replacement | Where to use it |
| --- | --- | --- |
| `{selection}` | Selected text, URL-encoded in the URL and inserted as-is in headers and the body | URL parameters or a plain-text body |
| `{selection_json}` | Selected text with JSON escaping applied to quotes, newlines, and other special characters, without surrounding quotes | Inside a JSON string in the body |

For example, send the selection to a service that saves notes.

```json
{"text": "{selection_json}", "source": "NextGestures"}
```

NextGestures presses <Keys k="Ctrl+C" /> once and restores the clipboard after reading the selection. On macOS, it first reads the selection through Accessibility and presses <Keys k="⌘+C" /> only if that fails. If a placeholder needs text and the app finds none, it shows “No text selected. Select some text first” and skips the request. A request without a placeholder leaves the clipboard untouched. See [how Open URL reads selected text](/en/guide/actions/open-url#用-selection-搜索选中的文字).

## Handle the response {#响应处理}

On the **Response** tab, choose what happens when the server returns a successful 2xx response.

| Option | Behavior |
| --- | --- |
| Notify only | Shows a message such as “Request sent (200)” without the response body. This is the default. |
| Show in popup card | Shows a card by the pointer, with the status code as its title and the response as its body. NextGestures formats JSON automatically. Scroll if the response is long, click the card to copy it, or press <Keys k="Esc" /> or click outside to close. |
| Copy to clipboard | Copies the response body for you to paste and shows a message such as “Response copied (200)”. |

Failures are handled the same way for every option.

- **Non-2xx status**. A “Request failed · HTTP [status code]” card shows the server’s response for troubleshooting.
- **Network error, invalid address, or timeout**. An on-screen message shows the reason. Requests time out after 15 seconds.

NextGestures reads up to 256 KB of the response.

## Usage notes {#注意事项}

::: warning Headers are saved in plain text
Headers, including API keys in values such as `Authorization: Bearer ...`, are saved in plain text in the config file and included in config exports. Review the file before sharing it. See [Import and export configuration](/en/guide/profiles/import-export).
:::

- Use this action only with services you trust with the selected text.
- A background request leaves the current window and browser alone.

## Frequently asked questions {#常见问题}

**Why do I see “The URL must start with http:// or https://”?** Check the scheme at the beginning of the URL. NextGestures trims leading and trailing spaces.

**Why did the server fail to parse the JSON?** Use `{selection_json}` for the selected text in a JSON body and add the `Content-Type: application/json` header. `{selection}` inserts text verbatim, so quotes and newlines in the selection can invalidate the JSON.

**Why is there no selected text when I test the request?** The NextGestures settings window has focus when you click **Test**, so the action misses the selection in your other app. Save the action, select text in the intended app, and trigger the gesture there.
