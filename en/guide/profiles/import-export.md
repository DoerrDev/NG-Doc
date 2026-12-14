---
description: "Use import and export to share gestures, move to another computer, or use someone else's configuration."
---

# Import and Export Configuration {#导入与导出配置}

Use import and export to share gestures, move to another computer, or use someone else's configuration.

<FeatureVideo id="profiles-import-export" />

On the **Gestures** page, open the **…** menu next to **New Gesture**.

| Option | What it does |
| --- | --- |
| Import config | Loads profiles, gestures, and AI actions from a `.toml` file |
| Export config | Saves selected profiles to a `.toml` file |
| Open config folder | Opens File Explorer (the Finder on macOS) with `config.toml` selected |

The configuration folder is `%APPDATA%\com.nextgestures.app\` on Windows and `~/Library/Application Support/com.nextgestures.app/` on macOS.

![Configuration options in the gesture toolbar menu](/images/ui/config-manage.png){.shot .small}

## Export {#导出}

1. Open **… › Export config**.
2. Select profiles under **Choose profiles to export**. All are selected by default. Use the links on the right to select or clear the whole list.
3. Choose what to include under **Also include**.
   - **AI actions** is checked by default and includes all AI actions. Clearing it still includes actions used by the exported gestures.
   - **App settings** is unchecked by default. Select it to include settings such as trigger buttons, trail appearance, the pause / resume hotkey, the AI service URL, and the model.
4. Click **Export as .toml…** and choose a destination.

![The configuration export dialog](/images/ui/config-export.png){.shot .mid}

Exports omit the AI service API key. HTTP request headers are exported as entered. Remove any keys in those headers before sharing. [HTTP request](../actions/http-request)

## Import {#导入}

1. Open **… › Import config**.
2. Click **Choose a config file…** and select a `.toml` file. You can use an export or the `config.toml` from another computer.
3. Review the source. The window shows the version and export time or **Full config file**, plus counts of profiles, gestures, and AI actions.
4. Choose how to handle matching names. The **Expected** section shows the likely result for the selected mode.
5. Review the result and click **Import**.

![Import options with a preview of the expected result](/images/ui/config-import.png){.shot .mid}

### Import modes {#三种处理方式}

App profiles match by process name, Global matches Global, and gestures match by name within the same profile.

| Mode | Result |
| --- | --- |
| Merge, overwrite matches | Adds new profiles and gestures and replaces matching gestures with those in the file. This is the default |
| Merge, keep existing | Adds profiles and gestures that are missing locally and keeps locally configured matches |
| Replace all | Clears current profiles and gestures and imports those in the file |

### What import handles automatically {#导入时会自动处理的情况}

- **Duplicate hotkeys**. When a gesture hotkey matches another in the same profile or the pause / resume hotkey, import clears that gesture's hotkey. The dialog lists affected gestures before import.
- **Unsupported actions**. Gestures with actions unavailable in the installed version are skipped.
- **App settings**. If the file contains app settings, they replace current settings. The local API key is kept.

::: tip Moving between Windows and macOS
The config file works on both systems, but a few things are not converted:

- Key names are kept as they are. A `ctrl` recorded on Windows means the Control key on macOS, not Command. Re-record the combination if needed. [Send keys](../actions/hotkey#录制与支持的按键)
- App profiles match a process name such as `chrome.exe` on Windows and a bundle ID such as `com.google.Chrome` on macOS, so profiles imported from the other system won't match any local app.
- Choose the app again for each **Launch app** action.
:::

## Automatic backups {#自动备份}

Before each import, NextGestures copies the current `config.toml` to the `backups` folder inside the configuration folder. It keeps the 20 latest backups.

1. Open **… › Open config folder** and find `backups`.
2. Exit NextGestures. Copy the backup you want over `config.toml`.
3. Start NextGestures again.

## Troubleshooting {#常见问题}

**A gesture lost its hotkey after import.** An existing binding used that key combination. Open the gesture and record a new hotkey.

**How do I back up everything?** Copy `config.toml` from the configuration folder, or export all profiles, AI actions, and app settings. The original `config.toml` contains the API key.
