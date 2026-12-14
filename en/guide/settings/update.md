---
description: "About NextGestures at the bottom of the left navigation shows the installed version, such as v1.9.3."
---

# Version and Updates {#版本与更新}

**About NextGestures** at the bottom of the left navigation shows the installed version, such as `v1.9.3`.

<FeatureVideo id="settings-update" />

## Read release notes {#查看发布说明}

Click the version number to open the version dialog.

![Version dialog](/images/ui/version-dialog.png){.shot .mid}

- The window shows release notes for the installed version and any available update. For older versions, see [GitHub Releases](https://github.com/DoerrDev/NextGestures/releases).
- The bottom half shows the update check result.

## Check for and install updates {#检查与安装更新}

At startup and when you open the version dialog, NextGestures checks GitHub and the Hong Kong mirror in parallel. It verifies the update signature before installation.

| Status | Meaning |
| --- | --- |
| Checking for updates… | The app is fetching the latest version |
| You are up to date | The latest version is already installed |
| New version vX.Y.Z | An update is available. Its release notes appear above |
| Update check failed | The app could not fetch release information. Try checking again |

A dot appears next to the version number when there is an update. Open the version dialog and click **Update now**. The app shows progress as it downloads and installs the update, then restarts automatically.

The macOS version also downloads updates in the app and restarts automatically. You don't need to reinstall, and the Accessibility, Input Monitoring, and Screen Recording permissions you granted are kept.

## Configuration after an upgrade {#升级后的配置}

- Upgrades retain gestures, profiles, AI actions, and settings. Export your configuration if you want a backup. Old blacklist entries become app profiles that use the app's own gestures. Old AI settings move to **AI Actions**. [Import and export configuration](../profiles/import-export), [Use an app’s own gestures](../profiles/passthrough)
- If you go back to an older version after saving with a newer version, gestures with unsupported actions appear paused. Other gestures still work, and the original configuration is retained. Return to a version that supports those actions to restore them.

## Troubleshooting {#常见问题}

**The update check keeps failing.** Check whether your connection can reach GitHub or the Hong Kong mirror. You can download the latest installer and run it over the existing installation. On macOS, download the `.dmg` and drag the new version into the **Applications** folder. [GitHub Releases](https://github.com/DoerrDev/NextGestures/releases/latest)

**The main window still opens at startup after updating.** New versions start in the system tray. If an older version created the startup entry, switch **Launch at startup** off and back on under **Settings › General**.
