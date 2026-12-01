# Mudspike Christmas Flight

A Christmas theme component for Mudspike Forums, based on Meghna's [Discourse Christmas Decorations](https://github.com/MeghnaAJ/discourse-christmas-decorations) at commit `d2944ca591036c523d8d5072d9dca8e35762a3d4`.

## Garland

Click, tap, or keyboard-activate a glass aircraft to smash it. The F-14 opens its wings on mouse hover or keyboard focus. The four aircraft designs repeat roughly every 60 pixels along the wire, one ornament per position. Each copy breaks independently. Once every visible ornament is broken, select the FOD walk tag to rehang them. Broken ornaments persist across navigation and reloads in the same browser tab. Motion follows the visitor's reduced-motion preference.

## Avatars

Rows cycle through holly-trimmed flying goggles, a candy-striped flight helmet, an antler headset and a peaked squadron cap. The headgear anchors to the latest poster on desktop and to the single poster on mobile, including the compact Latest view.

## Installation

Extract the archive and upload its contents to the root of the GitHub repository, keeping `about.json` at the top level. Commit to the branch Discourse tracks. Update or install the component from that repository and attach it to the desired parent theme. When switching from a separately installed upstream component, detach the other copy from that parent theme to avoid duplicate decorations.

Existing setting names are retained. **Enable lights** controls the interactive aircraft. **Enable hats** controls the aviation headgear. **Enable decoration image** and **Decoration invert color** control the original upstream wide-screen corner decoration.

Original component by Meghna. See LICENSE. Aircraft ornaments and aviation headgear drawn for this adaptation.
