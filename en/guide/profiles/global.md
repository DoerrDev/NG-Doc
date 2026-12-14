---
description: "Global is always the first profile in the sidebar. Its gestures and hotkeys are available across apps."
---

# Global Profile {#global-配置组}

**Global** is always the first profile in the sidebar. Its gestures and hotkeys are available across apps.

<FeatureVideo id="profiles-global" />

## How Global works {#使用细节}

- Add, edit, and disable gestures in Global just as you would in an app profile.
- Global always applies across apps and has no process name. It is a permanent profile.
- The **Use the app's own gestures** setting is only available for app profiles.
- A disabled delete button indicates a protected gesture.

## How Global and app profiles interact {#与程序配置组的关系}

<ProfileResolve />

When the foreground app has a profile, NextGestures checks for matches in this order.

1. Check the app profile first. Run a gesture there if it meets the similarity threshold.
2. Check Global if the app profile has no match.

If both profiles use the same trigger button and stroke, the app profile wins in that app. NextGestures scores candidates within each profile separately. A gesture that has no match in the app profile can still use Global, so there is no need to duplicate it.

[Hotkey triggers](../triggers/hotkey) follow the same order. A matching app-specific binding takes priority, with Global as the fallback.

::: tip
To give an app custom behavior, add a gesture with the same trigger in its app profile. Global still handles gestures you leave unassigned there.
:::

## Troubleshooting {#常见问题}

**A Global gesture does nothing in one app.** The app profile may use the same stroke or hotkey, or it may be set to use the app's own gestures. That mode also disables Global gestures in the app. [Use an app’s own gestures](./passthrough)

See [App profiles](./apps) to set up gestures for individual apps.
