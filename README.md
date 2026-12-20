<div align="center">
  <img src="https://raw.githubusercontent.com/huchukato/ComfyUI-PerfectVideoResolution/master/banner.png" alt="Perfect Video Resolution" width="800">

# Perfect Video Resolution

[![ComfyUI](https://img.shields.io/badge/ComfyUI-Custom%20Node-6c5ce7?style=flat-square)](https://github.com/comfyanonymous/ComfyUI)
[![Python](https://img.shields.io/badge/Python-3.9%2B-3776AB?style=flat-square&logo=python&logoColor=white)](https://www.python.org/)
[![GitHub stars](https://img.shields.io/github/stars/huchukato/ComfyUI-PerfectVideoResolution?style=flat-square)](https://github.com/huchukato/ComfyUI-PerfectVideoResolution/stargazers)
[![Last commit](https://img.shields.io/github/last-commit/huchukato/ComfyUI-PerfectVideoResolution?style=flat-square)](https://github.com/huchukato/ComfyUI-PerfectVideoResolution/commits/master)
[![Models](https://img.shields.io/badge/Models-Wan%202.2%20%7C%20MiniMax%20H3%20%7C%20LTX-f97316?style=flat-square)](#features)
[![Discord](https://img.shields.io/discord/1578889783093231737?style=for-the-badge&logo=discord&logoColor=white&label=Discord&color=5865F2)](https://discord.gg/kFJ26Hvazm) <a href="https://ko-fi.com/S6S21U9QDE"><img src="https://ko-fi.com/img/githubbutton_sm.svg" height="28" alt="ko-fi"></a>

A unified ComfyUI custom node that combines model-specific video resolution presets with smart image and mask resizing.
</div>

It merges the functionality of **FindPerfectResolution** and **WanResolutions** into a single node, making it easy to pick the right resolution for **Wan 2.2**, **MiniMax H3**, and **LTX** video generation while also resizing the input image(s) and mask to match.

<div align="center">
  <img src="https://raw.githubusercontent.com/huchukato/ComfyUI-PerfectVideoResolution/master/img/g001.png" alt="Perfect Video Resolution node" width="380">
</div>

## Features

- **Forge UI panel**: segmented model switch, aspect-ratio chips with scaled glyphs, resolution list with preset labels + pixel sizes, live `W × H` readout, and a collapsible Advanced section
- **Model selection**: Wan 2.2, MiniMax H3, LTX
- **Aspect-ratio driven resolution presets** for each model
- **Resolution quality tiers**: Fast Draft, Preview, High Detail, Native (and model-specific labels)
- **Growable reference-image slots** (up to 9 — the MiniMax H3 R2VA max): starts with `image1`, connecting it reveals `image2`, and so on — each extra input gets a matching `IMAGE` output
- **`mask`** — optional mask, resized with the same geometry
- **Smart resize options**: upscale, upscale method, small-image crop/pad, pad color
- **Divisibility control**: default `16` for Wan 2.2, `32` for MiniMax H3 / LTX
- Outputs `width`, `height`, `MASK`, `resolution_info`, then `IMAGE1`..`IMAGE9` (resized)

## Installation

Clone this repository into your ComfyUI `custom_nodes` folder:

```bash
cd /path/to/ComfyUI/custom_nodes
git clone https://github.com/huchukato/ComfyUI-PerfectVideoResolution.git
```

Restart ComfyUI.

## Usage

1. Add the node **Perfect Video Resolution** from the `utils` category.
2. Select the `model`, `aspect_ratio`, and `resolution` from the panel (advanced options live in the collapsible Advanced section).
3. Optionally connect `image1` and/or `mask` — extra `image` slots appear as you connect them.
4. Connect `width` and `height` to your video sampler / latent generator.
5. Use the resized `IMAGE`/`MASK` outputs as needed.

When an image is connected, the node automatically picks the closest supported aspect ratio and resizes everything to the selected resolution.

## Inputs

| Name | Type | Description |
|------|------|-------------|
| `model` | COMBO | Video model: `WAN 2.2`, `MiniMax H3`, `LTX` |
| `aspect_ratio` | COMBO | Aspect ratio presets, depends on selected model |
| `resolution` | COMBO | Resolution quality tier, depends on model + aspect ratio |
| `image1`..`image9` | IMAGE | Optional reference images — slots grow as you connect (I2V/FL2V/SVI/R2VA) |
| `mask` | MASK | Optional mask, resized with same geometry |
| `divisible_by` | INT | Pixel alignment (default `16` for WAN, `32` for MMH3/LTX) |
| `upscale` | BOOLEAN | Allow upscaling when target is larger than source |
| `upscale_method` | COMBO | `lanczos`, `bilinear`, `bicubic`, `nearest` |
| `small_image_mode` | COMBO | `none`, `crop`, `pad` |
| `pad_color` | STRING | Background color for pad mode (default `#000000`) |

## Outputs

| Name | Type | Description |
|------|------|-------------|
| `width` | INT | Calculated width |
| `height` | INT | Calculated height |
| `MASK` | MASK | Resized mask (placeholder if not connected) |
| `resolution_info` | STRING | Human readable resolution summary |
| `IMAGE1`..`IMAGE9` | IMAGE | Resized image per input (placeholder if not connected); outputs appear with the inputs |

## Credits

Built by combining ideas from:
- [comfyui-find-perfect-resolution](https://github.com/ashtar1984/comfyui-find-perfect-resolution)
- [ComfyUI-WanResolutions](https://github.com/boobkake22/ComfyUI-WanResolutions)
