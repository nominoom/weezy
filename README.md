# WEEZY // Y2K Digital Apparel OS

A neo-brutalist Y2K streetwear brand storefront built as an interactive retro desktop operating system in a purple and acid-green palette.

## Features
- **Full-Screen Main Storefront (`WEEZY_SHOP.EXE`)**: Fills the viewport with an integrated retro OS sidebar (live clock, `VOL / CPU / STK` meters, chiptune synth player, and quick-launch mini-window shortcuts) and responsive product grid.
- **Popups as Draggable Mini-Windows**: Clicking any garment spawns a draggable inspection window with size selection and a 1-bit retro dither toggle. Cart, VIP signup, and checkout prompts render as stacked `SYSTEM` alert dialogs.
- **Multi-Window OS Apps**: `LOOKBOOK.PX`, Slack-style `DROP_CHAT`, `SIZE_GUIDE.TXT`, `README_99.TXT`, and `BAG.BIN`.
- **Customization & Audio**: 3 purple/green desktop wallpapers, toggleable CRT scanlines, Web Audio UI click SFX, and a working mini synth player.

## Run Locally
```bash
python -m http.server 8765
```
Then visit `http://localhost:8765`.
