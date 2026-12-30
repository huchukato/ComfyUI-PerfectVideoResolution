# Update Log


## Version 0.1.22

- LTX preset list now updated in the frontend too (the JS panel carries its own copy — the 0.1.21 Python-side update alone left the old values on screen).
- Preset rows now refresh the panel on click — before, picking a size updated the hidden widget but the highlight/readout stayed stuck until an aspect switch.




## Version 0.1.21

- LTX presets: every size is now divisible by 64 — in the two-stage (spatial x2) pipelines the halved base latent lands exactly on the 32-px latent grid, so the output resolution matches the selected preset instead of snapping to a different size (e.g. `Native — 736×1312` no longer renders as 704×1280).



## Version 0.1.20

- Fixed image slots: `image1`/`image2` are now declared inputs with `IMAGE1`/`IMAGE2` outputs — the growable image3..9 autogrow is gone (kept shifting links on load, and broke inside subgraphs). Old saves migrate automatically: linked image slots are renumbered into the two fixed slots.


## Version 0.1.19

- Fix link shift on widget toggles: `use_image_aspect` and `upscale` now run `normalizeImageInputs` on every toggle — linked image inputs no longer slide to the next slot (image2 → image3).




## Version 0.1.16

- Drops widget-converted inputs too (COMBO/STRING sockets left by widget-to-input experiments) — the actual source of the phantom dots, on load and on node edits.


## Version 0.1.15

- Also drops stale outputs on load and on node edits: `resolution_info` (removed in 0.1.14) and COMBO sockets left by widget-to-output experiments no longer survive as phantom slots.


## Version 0.1.14

- Fixed phantom image input on workflow load: saves carrying a legacy `image` slot (pre-0.1.6) or unlinked holes in the imageN run showed a ghost connector and shifted links down one slot (image2 → image3). On load the slot list is now normalized — linked slots keep their order and renumber to image1..N, stale/empty middle slots are dropped, one empty trailing slot, `mask` last.

## Version 0.1.13

- Per-node accent colour: gear button in the Advanced header opens the swatch picker, saved per node
- Node height now computed instead of measured; muted violet title bar


## Version 0.1.12

- Node sizing made deterministic: dropped the unreliable user-resize flag (programmatic setSize calls polluted it, so inflated heights were preserved forever). The node now always snaps to the computed content height; width stays user-resizable.


## Version 0.1.11

- Real fix for the oversized node on the Vue renderer (frontend 1.61.x): the DOM widget slot height is read from the stretched element, so the node self-inflated. The panel now writes the inner content height into widget.computedHeight before sizing the node.


## Version 0.1.10

- Fixed the node growing oversized on load: the auto-resize no longer adds the size delta on top of the frontend-grown height (double-count). Targets the exact computed height, keeping only the extra space the user added manually.

## Version 0.1.9

- Fixed node size resetting on reload/section toggle: the shared Forge UI auto-resize now keeps the workflow-saved height and applies only the section delta when collapsing/expanding, preserving user-resized nodes.

## Version 0.1.8

- Fixed growable image slot ordering: `mask` now stays at the input tail so `image2`+ grow after `image1`; saved workflows with the broken order re-index their links and fix themselves on load.

## Version 0.1.7

- Fixed: after a workflow reload all nine `IMAGE` outputs stayed visible — unlinked tail outputs now collapse once graph configuration finishes, matching the visible inputs again.

## Version 0.1.6

- Reference slots renamed `image1`..`image9` / `IMAGE1`..`IMAGE9` and the output column reordered: `width`, `height`, `MASK`, `resolution_info` on top, then the `IMAGE` outputs in a clean column. Grow is now symmetric — a fresh node shows `image1`/`IMAGE1`; connecting an image input reveals the next input **and** its matching output (up to 9, the MMH3 R2VA max). Breaking change: saved workflows need rewiring.

## Version 0.1.5

- Growable reference-image slots (MMH3 R2VA style, up to 9 images): the node now starts with a single `image` input — connect it and `image2` appears, keep wiring and slots grow to `image9`; disconnect and the extras collapse. Each extra image gets a matching `IMAGE3`..`IMAGE9` output that appears at the tail of the node, resized to the same target as `IMAGE`/`IMAGE2`. `mask` stays the last input and the two base outputs are unchanged, so existing workflows keep working untouched.

## Version 0.1.4

- Forge UI restyle (same look as the QwenVL-Mod "Qwen Forge" pack): the model/aspect/resolution combos are replaced by a themed DOM panel — segmented model switch, aspect-ratio chip grid with scaled glyphs, resolution list with preset labels + pixel sizes, and a live `W × H` readout. The six advanced options (divisible_by, upscale, method, small_image_mode, pad_color, use_image_aspect) move into a collapsible "Advanced" section. All hidden widgets still serialize their values, so existing workflows load unchanged. Node gets the ForgeHub accent title/body colours.

## Version 0.1.3

- Progress text emitted as plain text: the new ComfyUI frontend escapes HTML in progress text (DOMPurify allowlist `a`/`br` only), so the old `<tr><td>` table rows showed as raw tags. The plain `Output: W x H | MB | pixels` line renders cleanly and stays parseable by the resolution free-text path.

## Version 0.1.2

- Publish workflow: changelog extraction rewritten in plain shell — the embedded Python (`pathlib`/`subprocess`) in the previous workflow was flagged by the registry security scanner (`python_sensitive_file_access`), blocking 0.1.1.

## Version 0.1.1

- Added `use_image_aspect` toggle: when disabled, the manual `aspect_ratio` and `resolution` widgets are respected even with images connected — useful for reference-image workflows (e.g. MiniMax R2VA) where inputs are character sheets, not frame sources. Default stays `True`, so existing workflows keep auto-detecting aspect from the input image.
