---
description: "In the NextGestures sidebar, open Settings › Personalization › Appearance."
---

# Skins and Custom Skins {#皮肤与自定义皮肤}

In the NextGestures sidebar, open **Settings › Personalization › Appearance**. A skin can change the window colors and style the gesture trail, recognition hints, and recording canvas. Skin changes apply immediately and preserve your gestures and actions.

<FeatureVideo id="settings-skins" />

Hover over a skin card for a temporary preview. Hold the left mouse button and draw on the preview pad to try the brush and hints. Move away to restore the current look. Click a card to apply it to desktop gestures.

## Switch between built-in skins {#切换内置皮肤}

1. Turn on **Enable skin**.
2. Browse the pages of **Built-in skins** and click a card to apply it. **Locate current** returns to the page with the active skin.
3. Choose system, light, or dark mode. The selector is locked when the skin only has one version.

![Skin cards and gesture preview in Appearance](/images/ui/settings-look.png){.shot}

Select **Mica** to restore the original colors. Turn off **Enable skin** to pause skin styling. Turning it back on restores the last selected skin.

Try **Latent Space · Resonance**, **The Sixteenth Sunrise**, or **The Mountains Were Once Sea**. You can also change color mode above the language menu in the sidebar. To keep the same brush across skins, select it under [Trail appearance](./appearance#brush).

## Install a custom skin {#安装自定义皮肤}

1. In **Settings › Appearance › My skins**, click **Open folder** in the **Skins folder** row. The usual Windows location is `%APPDATA%\com.nextgestures.app\skins\`, and on macOS it is `~/Library/Application Support/com.nextgestures.app/skins/`. Use the folder the app opens.
2. Put the `.css` file or skin folder inside. If you have a ZIP archive, extract it first and copy the folder directly containing `skin.css`.
3. Go back to **Appearance** and select the new card under **My skins**. Starting with v1.8.3, the list refreshes automatically. In older versions, click the reload button if it is available.

You can keep both formats in the same directory. A folder skin requires `skin.css`. An optional `skin.json` defines its display name, base color mode, effects, and trail settings. Images and fonts can live in the same skin folder.

```text
skins/
├─ sea-salt.css         # Single-file skin
└─ my-skin/             # Folder skin
   ├─ skin.css          # Required
   ├─ skin.json         # Optional
   └─ assets/           # Optional
```

![My skins showing the selected Sea Salt Blue skin and the Open folder button](/images/ui/skins-custom.png){.shot}

To remove a custom skin, hover over its card, click the trash icon, then click it again to confirm. This deletes the file or the entire skin folder. If you delete the active skin, the app returns to the default.

### Make a single-file skin {#试做一个单文件皮肤}

In Notepad, save the following example as a UTF-8 file named `sea-salt.css` in the skins folder. Choose **All files** in the save dialog to keep the `.css` extension. Select **Sea Salt Blue** under **My skins**.

```css
/*
@name Sea Salt Blue
@base light
*/
:root {
  --bg: #eef5f9;
  --accent: #275b8d;
  --accent-soft: #e0edf7;
  --accent-line: #a9c5dd;
}
```

This example keeps the other light mode defaults and changes the background and accent colors. Save your edits and return to **Appearance** to see the result.

## Design a skin with AI {#用-ai-设计皮肤}

1. Under **My skins**, click **Design with AI**.
2. Describe a style, such as “A blue-gray coast at dusk, with clear text, light and dark modes, and a sakura trail brush.” You can also choose a suggestion under the text field.
3. Click **Copy prompt** and paste it into your usual AI chat. The button works before you set up an AI model in NextGestures.
4. If you receive code, save each block as the corresponding file, such as `skin.css` or `skin.json`. Keep the files for one skin in the same subfolder. Return to **Appearance** and select the card under **My skins**.

![AI skin designer with a style field, example styles, and a Copy prompt button](/images/ui/skins-ai.png){.shot}

## Troubleshooting {#皮肤没出现或应用失败}

| What you see | What to do |
| --- | --- |
| The new card is missing | Use **Open folder** to check the path. Check for a `.css.txt` extension and verify that the folder containing `skin.css` is directly inside the skins folder. Return to **Appearance** to refresh the list |
| A missing `skin.css` or invalid `skin.json` warning | Check the file names and where they are stored. If you include `skin.json`, it must be valid JSON |
| A CSS error with a line number | Check braces and comments around that line. If AI generated the skin, send it the error and code for correction |
| Ignored resources or rules | Use relative paths for images and fonts in the skin folder. Network resources, files outside that folder and `@import` are ignored. |
| The card is selected, but default colors still show | Check **Enable skin** and look for an error on the card. The app uses the default skin while the selected skin has errors |

## Advanced customization {#scripts}

Ordinary CSS skins do not need this mode. Authors can decorate the navigation bar, toolbar and canvas. The [Swimming Brocade example](https://github.com/DoerrDev/NextGestures/tree/master/examples/skins/swimming-brocade) uses `skin.js` to draw a koi trail.

Drawing runs in isolation, but the script receives the gesture path, recognition result and action name. Review its source before enabling **Advanced customization** under **Appearance**. Select the skin and confirm trust. Remembering your choice skips the prompt only while the script is unchanged. Review any changes before accepting again.
