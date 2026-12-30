# Hermes Themes for Orca

[Hermes Themes for Orca](https://github.com/4armsxlr8/orca-hermes-themes) v1.1.0 includes **Portal**, **Nous**, and **Mono**. Each comes in Dark and Light with a matching terminal palette.

These are unofficial community ports of themes from [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent). This project is not affiliated with or endorsed by Nous Research.

![Hermes Themes for Orca. A black-and-white orca with luminous cobalt-blue wings glides across a midnight-blue background.](assets/cover.webp)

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
| Dark | [Hermes Nous Dark](themes/nous-dark.json) | [Hermes Nous Dark](terminal/nous-dark.json) |
| Light | [Hermes Nous Light](themes/nous-light.json) | [Hermes Nous Light](terminal/nous-light.json) |
| Dark | [Hermes Mono Dark](themes/mono-dark.json) | [Hermes Mono Dark](terminal/mono-dark.json) |
| Light | [Hermes Mono Light](themes/mono-light.json) | [Hermes Mono Light](terminal/mono-light.json) |

## Palette

### Portal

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

Dark approximates the Wing artwork and translucent panels with solid colors. The sidebar is darker than the editor and terminal. Cards and menus are lighter. Orca [blends the chat composer](https://github.com/stablyai/orca/blob/v1.4.326/src/renderer/src/components/native-chat/appearance/native-chat-appearance.css) with its surroundings.

In Orca 1.4.326, [primary buttons](https://github.com/stablyai/orca/blob/v1.4.326/src/renderer/src/components/ui/button.tsx) use 90% opacity on hover. Some link buttons share the primary fill color and can be hard to read on dark backgrounds. Notice buttons can use the link color as their fill. [Switches](https://github.com/stablyai/orca/blob/v1.4.326/src/renderer/src/components/ui/switch.tsx) use the foreground color when on. The theme cannot set these colors independently.

Portal uses its destructive color for deleted lines and files. The syntax rules, diff backgrounds, and ANSI palettes are specific to this port. Orca's chat and sidebar settings can change the displayed colors.

### Nous and Mono

Nous pairs GitHub Default neutrals with blue accents. Mono pairs grayscale backgrounds with blue controls. Both keep the default Hermes Desktop Portal shell's blue buttons and colored code highlighting.

| Element | Nous Dark | Nous Light | Mono Dark | Mono Light |
| --- | --- | --- | --- | --- |
| App base | `#060a11` | `#fdfcfc` | `#070707` | `#fcfcfc` |
| Chat and terminal | `#11151c` | `#fdfcfc` | `#121212` | `#fcfcfc` |
| Editor | `#11151c` | `#fefefe` | `#121212` | `#fefefe` |
| Body text | `#e6edf3` | `#1f2328` | `#eaeaea` | `#161616` |
| Muted text | `#989ea4` | `#5e6164` | `#9b9b9b` | `#575757` |
| Sidebar and tab bar | `#0c0f15` | `#fefefe` | `#0e0e0e` | `#fefefe` |
| Selected workspace | `#282c31` | `#eaebeb` | `#2a2a2a` | `#eaeaea` |
| Workspace outline | `#4a4f54` | `#b5b7b8` | `#4d4d4d` | `#b3b3b3` |
| Home and active tab fill | `#090b4c` | `#e0e0fd` | `#0b0b47` | `#e0e0fd` |
| Active tab and host badge text | `#8585ff` | `#0000f2` | `#8585ff` | `#0000f2` |
| Sidebar primary | `#4a84fe` | `#0053fd` | `#eaeaea` | `#9a9a9a` |

The sidebar and chat colors approximate the broad surfaces in macOS screenshots of Hermes Desktop with Glass. The table gives sRGB values before display color conversion. Mono keeps neutral grays even where wallpaper shows through in Desktop.

The selected Home button and active tabs share a blue fill. It blends 25% `#0000f2` over the sidebar in dark mode and 12% in light mode. The selected chat row stays neutral. Home and active tabs use [Desktop's blue](https://github.com/NousResearch/hermes-agent/blob/b3705a3a90b69870541f53f72edf1ea33b5233d6/apps/desktop/src/app/redesign/tokens/raw.css#L5-L8) for labels and icons. The Home count uses the app's foreground and background colors. Host badges have separate colors, so they use the blue text and 10% blue tint of [Desktop's count badge](https://github.com/NousResearch/hermes-agent/blob/b3705a3a90b69870541f53f72edf1ea33b5233d6/apps/desktop/src/app/redesign/overview-pane.css#L332-L338).

In both light themes, deleted file names use `#c3202b` for 4.56:1 contrast on the active tab. Orca supplies the status dots beside the right panel icons. The amber and green dots can be hard to see on the light blue fill.

In Orca 1.4.326, standard dark chat mixes 5% foreground into the app base. The composer adds another 8% foreground over the chat background. That makes the composer lighter than Desktop's. Orca offers no separate theme color for this fill. Light chat and its composer use the app base. The selected bot row overlays 10% sidebar foreground, while the workspace list uses the solid selection color above.

The [Desktop presets](https://github.com/NousResearch/hermes-agent/blob/b3705a3a90b69870541f53f72edf1ea33b5233d6/apps/desktop/src/themes/presets.ts) read the [shared palettes](https://github.com/NousResearch/hermes-agent/blob/b3705a3a90b69870541f53f72edf1ea33b5233d6/apps/shared/src/theme-presets.ts). Nous supplies both modes. Mono supplies only dark colors. Desktop's [`synthLightColors`](https://github.com/NousResearch/hermes-agent/blob/b3705a3a90b69870541f53f72edf1ea33b5233d6/apps/desktop/src/themes/context.tsx#L234-L268) builds Mono Light from its `#9a9a9a` ring.

The default [Portal shell](https://github.com/NousResearch/hermes-agent/blob/b3705a3a90b69870541f53f72edf1ea33b5233d6/apps/desktop/src/app/redesign/tokens/color.css#L505-L530) paints custom skins over their own backgrounds. [Page and dialog buttons](https://github.com/NousResearch/hermes-agent/blob/b3705a3a90b69870541f53f72edf1ea33b5233d6/apps/desktop/src/app/redesign/portal-layout.css#L103-L111) and [Send](https://github.com/NousResearch/hermes-agent/blob/b3705a3a90b69870541f53f72edf1ea33b5233d6/apps/desktop/src/app/redesign/portal-composer.css#L1258-L1259) use `#0000f2` with `#f2f2f2` text in all four variants. Orca shares one primary color across these controls. The sidebar primary keeps the skin's own color. The [selected row](https://github.com/NousResearch/hermes-agent/blob/b3705a3a90b69870541f53f72edf1ea33b5233d6/apps/desktop/src/app/redesign/tokens/sidebar.css#L303-L317) blends 10% foreground over the sidebar. Its inset outline adds 18% foreground in dark mode or 26% in light mode.

The [terminal defaults](https://github.com/NousResearch/hermes-agent/blob/b3705a3a90b69870541f53f72edf1ea33b5233d6/apps/desktop/src/app/right-sidebar/terminal/selection.ts#L8-L83) come from VS Code. Nous replaces the foreground and all 16 ANSI colors. Mono keeps the defaults. [Desktop](https://github.com/NousResearch/hermes-agent/blob/b3705a3a90b69870541f53f72edf1ea33b5233d6/apps/desktop/src/app/right-sidebar/terminal/use-terminal-session.ts#L73-L77) paints the background and cursor interior with the [live terminal surface](https://github.com/NousResearch/hermes-agent/blob/b3705a3a90b69870541f53f72edf1ea33b5233d6/apps/desktop/src/styles.css#L698-L705). This port matches the terminal background to Orca's chat surface. Orca needs opaque terminal colors, so the port blends Desktop's translucent selection over the terminal background once. A selection over colored cells can look different.

Orca cannot reproduce native Glass, per-control overrides, or live accent changes. The port flattens translucent colors over their usual surfaces. It maps [Desktop's editor colors](https://github.com/NousResearch/hermes-agent/blob/b3705a3a90b69870541f53f72edf1ea33b5233d6/apps/desktop/src/components/chat/code-editor-theme.ts) to Orca syntax scopes. Token boundaries and diff shading can differ.

## Verify a checkout

Run these commands in the project directory. The tests use only built-in Node.js modules.

```sh
node --test
orca plugin validate . --json
orca plugin inspect . --json
```

The tests check the theme names, IDs, source colors, artwork, and contrast. They report [WCAG contrast ratios](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) for the four new themes. Normal text needs at least 4.5:1.

| Theme | Body | Primary button | Selected row | Muted text |
| --- | ---: | ---: | ---: | ---: |
| Nous Dark | 16.78 | 8.22 | 11.89 | 7.33 |
| Nous Light | 15.43 | 8.22 | 13.23 | 6.09 |
| Mono Dark | 16.74 | 8.22 | 11.93 | 7.25 |
| Mono Light | 17.64 | 8.22 | 15.04 | 7.04 |

The table uses the app background for body and muted text, and the current workspace row for selected text. Desktop's [faint timestamps](https://github.com/NousResearch/hermes-agent/blob/b3705a3a90b69870541f53f72edf1ea33b5233d6/apps/desktop/src/app/chat/sidebar/portal/portal-sidebar.css#L1025-L1036) use 64% foreground in light mode. Orca has no separate timestamp token for the selected row.

Some Orca link buttons use the primary fill as text. That gives 2.15:1 on Nous Dark and 2.19:1 on Mono Dark. Mono Light's sidebar ring measures 2.79:1 against the sidebar, below 3:1 for controls.

Desktop requests [4.5:1 minimum terminal contrast](https://github.com/NousResearch/hermes-agent/blob/b3705a3a90b69870541f53f72edf1ea33b5233d6/apps/desktop/src/app/right-sidebar/terminal/use-terminal-session.ts#L321-L326) at render time. Orca themes cannot set that option. The tests list the original ANSI colors below 4.5:1 before correction. Portal keeps its existing contrast-adjusted ANSI palettes.

## License

[MIT](LICENSE). Copyright (c) 2026 Gen (4armsxlr8). The upstream sources use the MIT license. See [Hermes Agent](https://github.com/NousResearch/hermes-agent/blob/b3705a3a90b69870541f53f72edf1ea33b5233d6/LICENSE), [GitHub VS Code Theme](https://github.com/primer/github-vscode-theme/blob/1e960fb071d57598692ffa72dad62edceb18b229/LICENSE), and [VS Code](https://github.com/microsoft/vscode/blob/dfb3aff1de5fda21ab77c9fd965aa7011b233c26/LICENSE.txt).
