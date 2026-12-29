# Hermes Themes for Orca

[Hermes Themes for Orca](https://github.com/4armsxlr8/orca-hermes-themes) v1.0.0 includes **Hermes Portal Dark** and **Hermes Portal Light** for the app and terminal. More Hermes Desktop themes are planned for future releases.

These are unofficial community ports of themes from [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent). This project is not affiliated with or endorsed by Nous Research.

![Hermes Themes cover with a winged orca icon and Hermes Portal Dark and Light workspace mockups showing TypeScript and both 16-color terminal palettes](assets/cover.png)

## Install

Use Orca 1.4.246 or later. The plugin contains theme data only. It runs no code and requests no permissions.

Install the plugin with the Orca CLI.

```sh
orca plugin install 4armsxlr8/orca-hermes-themes
```

To preview a local checkout, run `orca plugin dev load . --json` in the project directory.

In **Settings → Appearance**, choose the app theme for each mode. Select the matching palette in the terminal theme picker.

| Mode | App and editor | Terminal |
| --- | --- | --- |
| Dark | [Hermes Portal Dark](themes/dark.json) | [Hermes Portal Dark](terminal/dark.json) |
| Light | [Hermes Portal Light](themes/light.json) | [Hermes Portal Light](terminal/light.json) |

## Palette

| Element | Dark | Light |
| --- | --- | --- |
| App, editor, and terminal background | `#101220` | `#f2f2f2` |
| Foreground | `#f2f2f2` | `#171719` |
| Sidebar | `#0c0e1b` | `#eeeeee` |
| Sidebar border | `#292a3d` | `#d8d8d8` |
| Card | `#17162a` | `#fafafa` |
| Popover | `#202033` | `#fafafa` |
| Muted background | `#1f202c` | `#e8e8e8` |
| Muted text | `#a1a1ab` | `#62626b` |
| Primary button and Send button | `#0000f2` | `#0000f2` |
| Primary button text and Send icon | `#f2f2f2` | `#f2f2f2` |
| Text links, focus rings, and terminal cursor | `#8585ff` | `#0000f2` |
| Secondary button | `#1f202c` | `#e5e5e5` |
| Secondary button text | `#f2f2f2` | `#303037` |
| Accent fill | `#1f202c` | `#e8e8e8` |
| Border | `#2b2c3e` | `#d8d8d8` |
| Input border | `#414258` | `#c5c5c5` |
| Additions | `#70daaf` | `#00614e` |
| Deletions and ANSI red | `#f0949e` | `#b3293d` |

The [Portal palette](https://github.com/NousResearch/hermes-agent/blob/b0f071ddd9998a78116cf9cadaceb3826ee70388/apps/desktop/src/themes/portal.ts) supplies the base colors. The [desktop color definitions](https://github.com/NousResearch/hermes-agent/blob/b0f071ddd9998a78116cf9cadaceb3826ee70388/apps/desktop/src/app/redesign/tokens/raw.css) and [UI roles](https://github.com/NousResearch/hermes-agent/blob/b0f071ddd9998a78116cf9cadaceb3826ee70388/apps/desktop/src/app/redesign/tokens/color.css) pair cobalt fills with white labels in both modes. Dark uses a lighter blue for links, inline code, and focus rings.

Dark approximates the Wing artwork and translucent panels with solid colors. The sidebar is darker than the editor and terminal. Cards and menus are lighter. Orca [blends the chat composer](https://github.com/stablyai/orca/blob/v1.4.326/src/renderer/src/components/native-chat/appearance/native-chat-appearance.css) with its surroundings. The preview uses the card color for this field.

In Orca 1.4.326, [primary buttons](https://github.com/stablyai/orca/blob/v1.4.326/src/renderer/src/components/ui/button.tsx) use 90% opacity on hover. Some link buttons share the primary fill color and can be hard to read on dark backgrounds. Notice buttons can use the link color as their fill. [Switches](https://github.com/stablyai/orca/blob/v1.4.326/src/renderer/src/components/ui/switch.tsx) use the foreground color when on. The theme cannot set these colors independently.

This port uses Portal's destructive color for deleted lines and files. The syntax rules, diff backgrounds, and ANSI palettes are specific to this port. The preview uses sample data. Orca's chat and sidebar settings can change the displayed colors.

## Verify a checkout

Run these commands in the project directory. The tests use only built-in Node.js modules.

```sh
node --test
orca plugin validate . --json
orca plugin inspect . --json
```

The tests check the source colors, metadata, image dimensions, and WCAG AA contrast for text pairs. They check each ANSI color against its terminal background. In Light, ANSI white and bright white use gray ink for contrast on the pale background. Programs that combine ANSI text with colored backgrounds can reduce contrast, especially on status bars.

## License

[MIT](LICENSE). Copyright (c) 2026 Gen (4armsxlr8). The original Hermes Portal palette is [MIT licensed](https://github.com/NousResearch/hermes-agent/blob/b0f071ddd9998a78116cf9cadaceb3826ee70388/LICENSE), copyright (c) 2025 Nous Research.
