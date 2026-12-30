import { app } from "/scripts/app.js";
import { injectForgeTheme, fxDOMPanel, fxEl, fxHideWidget, fxGroupWidgets, fxAccentButton } from "./forge_ui.js";

const MODEL_CONFIGS = {
  "WAN 2.2": {
    fallbackAspect: "1:1",
    presets: {
      "1:1": [
        [480, 480, "Fast Draft"],
        [640, 640, "Preview"],
        [832, 832, "High Detail"],
        [960, 960, "Wan 2.2 Native"],
      ],
      "2:3": [
        [384, 576, "Fast Draft"],
        [512, 768, "Preview"],
        [672, 1008, "High Detail"],
        [768, 1168, "Wan 2.2 Native"],
      ],
      "3:2": [
        [576, 384, "Fast Draft"],
        [768, 512, "Preview"],
        [1008, 672, "High Detail"],
        [1168, 768, "Wan 2.2 Native"],
      ],
      "3:4": [
        [432, 576, "Fast Draft"],
        [576, 768, "Preview"],
        [720, 960, "High Detail"],
        [816, 1104, "Wan 2.2 Native"],
      ],
      "4:3": [
        [576, 432, "Fast Draft"],
        [768, 576, "Preview"],
        [960, 720, "High Detail"],
        [1104, 816, "Wan 2.2 Native"],
      ],
      "9:16": [
        [352, 624, "Fast Draft"],
        [480, 848, "Preview"],
        [624, 1104, "High Detail"],
        [720, 1280, "Wan 2.2 Native"],
      ],
      "16:9": [
        [624, 352, "Fast Draft"],
        [848, 480, "Preview"],
        [1104, 624, "High Detail"],
        [1280, 720, "Wan 2.2 Native"],
      ],
    },
  },
  "MiniMax H3": {
    fallbackAspect: "16:9",
    presets: {
      "1:1": [
        [512, 512, "Fast Draft"],
        [640, 640, "Preview"],
        [768, 768, "High Detail"],
        [1024, 1024, "Native"],
        [1152, 1152, "1.5K"],
        [1440, 1440, "1080P Class"],
        [1536, 1536, "2K"],
      ],
      "3:4": [
        [448, 576, "Fast Draft"],
        [576, 736, "Preview"],
        [672, 896, "High Detail"],
        [864, 1184, "Native"],
        [992, 1344, "1.5K"],
        [1248, 1664, "1080P Class"],
        [1344, 1760, "2K"],
      ],
      "4:3": [
        [576, 448, "Fast Draft"],
        [736, 576, "Preview"],
        [896, 672, "High Detail"],
        [1184, 864, "Native"],
        [1344, 992, "1.5K"],
        [1664, 1248, "1080P Class"],
        [1760, 1344, "2K"],
      ],
      "9:16": [
        [384, 672, "Fast Draft"],
        [480, 864, "Preview"],
        [576, 1024, "High Detail"],
        [768, 1344, "Native"],
        [864, 1536, "1.5K"],
        [1088, 1920, "1080P Class"],
        [1152, 2048, "2K"],
      ],
      "16:9": [
        [672, 384, "Fast Draft"],
        [864, 480, "Preview"],
        [1024, 576, "High Detail"],
        [1344, 768, "Native"],
        [1536, 864, "1.5K"],
        [1920, 1088, "1080P Class"],
        [2048, 1152, "2K"],
      ],
      "21:9": [
        [768, 320, "Fast Draft"],
        [992, 416, "Preview"],
        [1184, 512, "High Detail"],
        [1536, 672, "Native"],
        [1760, 768, "1.5K"],
        [2208, 960, "1080P Class"],
        [2336, 992, "2K"],
      ],
    },
  },
  "LTX": {
    fallbackAspect: "1:1",
    presets: {
      "1:1": [
        [320, 320, "Fast Draft"],
        [640, 640, "Preview"],
        [768, 768, "High Detail"],
        [960, 960, "Native"],
        [1152, 1152, "HD Output"],
        [1408, 1408, "Full HD Output"],
      ],
      "2:3": [
        [256, 384, "Fast Draft"],
        [512, 768, "Preview"],
        [640, 960, "High Detail"],
        [768, 1152, "Native"],
        [1024, 1536, "HD Output"],
        [1152, 1728, "Full HD Output"],
      ],
      "3:2": [
        [384, 256, "Fast Draft"],
        [768, 512, "Preview"],
        [960, 640, "High Detail"],
        [1152, 768, "Native"],
        [1536, 1024, "HD Output"],
        [1728, 1152, "Full HD Output"],
      ],
      "3:4": [
        [384, 512, "Fast Draft"],
        [576, 768, "Preview"],
        [768, 1024, "High Detail"],
        [960, 1280, "Native"],
        [1152, 1536, "HD Output"],
        [1344, 1792, "Full HD Output"],
      ],
      "4:3": [
        [512, 384, "Fast Draft"],
        [768, 576, "Preview"],
        [1024, 768, "High Detail"],
        [1280, 960, "Native"],
        [1536, 1152, "HD Output"],
        [1792, 1344, "Full HD Output"],
      ],
      "9:16": [
        [320, 576, "Fast Draft"],
        [576, 1024, "Preview"],
        [704, 1216, "High Detail"],
        [768, 1344, "Native"],
        [896, 1600, "HD Output"],
        [1088, 1920, "Full HD Output"],
      ],
      "16:9": [
        [576, 320, "Fast Draft"],
        [1024, 576, "Preview"],
        [1216, 704, "High Detail"],
        [1344, 768, "Native"],
        [1600, 896, "HD Output"],
        [1920, 1088, "Full HD Output"],
      ],
    },
  },
};

function configForNode(node) {
  if (node.comfyClass !== "ComfyUI-PerfectVideoResolution") return null;
  return MODEL_CONFIGS;
}

function widgetValue(node, widget) {
  if (!widget) return undefined;
  const index = node.widgets?.indexOf(widget) ?? -1;
  if (index >= 0 && Array.isArray(node.widgets_values)) {
    const saved = node.widgets_values[index];
    if (saved != null) return saved;
  }
  return widget.value;
}

function syncWidgetValues(node) {
  if (!Array.isArray(node.widgets_values) || !Array.isArray(node.widgets)) return;
  node.widgets.forEach((widget, index) => {
    node.widgets_values[index] = widget.value;
  });
}

function getWidgets(node) {
  return {
    modelWidget: node.widgets?.find((w) => w.name === "model"),
    aspectWidget: node.widgets?.find((w) => w.name === "aspect_ratio"),
    resWidget: node.widgets?.find((w) => w.name === "resolution"),
  };
}

function rowsFor(config, model, aspectRatio) {
  const m = config[model];
  return m.presets[aspectRatio] ?? m.presets[m.fallbackAspect];
}

function labelsFor(config, model, aspectRatio) {
  return rowsFor(config, model, aspectRatio).map(([w, h, note]) => `${note} — ${w}×${h}`);
}

function normalizeText(str) {
  return (str || "")
    .toLowerCase()
    .replaceAll(/[()]/g, "")
    .replaceAll(/\s+/g, " ")
    .trim();
}

function parseSize(str) {
  const normalized = (str || "").replaceAll("×", "x");
  const m = /(\d+)\s*x\s*(\d+)/i.exec(normalized);
  if (!m) return null;
  return { w: parseInt(m[1], 10), h: parseInt(m[2], 10) };
}

function sizeForLabel(config, model, aspectRatio, value) {
  const parsed = parseSize(value);
  if (parsed) return parsed;
  const rows = rowsFor(config, model, aspectRatio);
  for (const [w, h, note] of rows) {
    if (normalizeText(value).includes(normalizeText(note))) return { w, h };
  }
  const row = rows[0];
  return { w: row[0], h: row[1] };
}

function nearestOption(options, target) {
  if (!target) return options[0];
  let best = options[0];
  let bestDelta = Infinity;
  for (const opt of options) {
    const size = parseSize(opt);
    if (!size) continue;
    const delta = Math.abs(size.w * size.h - target.w * target.h);
    if (delta < bestDelta) {
      bestDelta = delta;
      best = opt;
    }
  }
  return best;
}

function updateResolutionOptions(node, config, preferred = {}) {
  const { modelWidget, aspectWidget, resWidget } = getWidgets(node);
  if (!modelWidget || !aspectWidget || !resWidget) return;

  const model = preferred.model ?? modelWidget.value;
  const modelConfig = config[model];
  if (!modelConfig) return;

  const aspectOptions = Object.keys(modelConfig.presets);
  let aspectRatio = preferred.aspectRatio ?? aspectWidget.value;
  if (!aspectOptions.includes(aspectRatio)) {
    aspectRatio = modelConfig.fallbackAspect;
  }
  aspectWidget.options = aspectWidget.options ?? {};
  aspectWidget.options.values = aspectOptions;
  aspectWidget.value = aspectRatio;

  const options = labelsFor(config, model, aspectRatio);
  const currentValue = preferred.resolution ?? resWidget.value;
  let nextValue;
  if (currentValue && options.includes(currentValue)) {
    nextValue = currentValue;
  } else {
    nextValue = nearestOption(options, sizeForLabel(config, model, aspectRatio, currentValue)) ?? options[0];
  }
  resWidget.options = resWidget.options ?? {};
  resWidget.options.values = options;
  resWidget.value = nextValue;

  syncWidgetValues(node);
  node.setDirtyCanvas(true, true);
  node.__pvrRefresh?.();
}

function extractState(output) {
  const state = output?.perfect_video_resolution_state;
  return Array.isArray(state) ? state[0] : state;
}

const ADVANCED_WIDGETS = [
  "divisible_by",
  "upscale",
  "upscale_method",
  "small_image_mode",
  "pad_color",
  "use_image_aspect",
];

// Growable reference slots, same discipline as QwenVL-Mod's forge_face:
// always exactly one empty trailing image input — connect it and the next
// appears (up to 9, the MMH3 R2VA max). IMAGE1..9 outputs mirror the inputs:
// they sit at the tail of RETURN_TYPES and are shown/hidden append-only, so
// link slot indices never shift. `mask` stays the last input.
const MAX_IMAGES = 2;
const IMAGE_SLOT = /^image\d+$/;
const IMAGE_OUT = /^IMAGE\d+$/;

function reindexLinks(node) {
  node.inputs.forEach((inp, idx) => {
    if (inp.link != null && node.graph?.links?.[inp.link]) {
      node.graph.links[inp.link].target_slot = idx;
    }
  });
}

// `mask` is the last input. Nodes saved before the insert-before-mask fix
// can arrive with mask in the middle of the imageN sequence — push it back
// to the tail and reindex link target slots.
function fixInputOrder(node) {
  const inputs = node.inputs ?? [];
  const maskIdx = inputs.findIndex((i) => i.name === "mask");
  if (maskIdx >= 0 && maskIdx !== inputs.length - 1) {
    inputs.push(inputs.splice(maskIdx, 1)[0]);
    reindexLinks(node);
  }
}

// Load-time repair: older saves can carry a legacy `image` input (pre-0.1.6)
// or unlinked holes in the imageN run — both render as phantom slots and
// shift the visible link targets. Linked slots keep their order and are
// renumbered to image1..N; one empty trailing slot; `mask` stays last.
function normalizeImageInputs(node) {
  const inputs = node.inputs ?? [];
  // Widget-converted inputs (COMBO/STRING sockets from widget-to-input
  // experiments) are stale here — the panel owns the widgets.
  for (let i = inputs.length - 1; i >= 0; i--) {
    if (inputs[i].widget || inputs[i].name === "prompt") node.removeInput(i);
  }
  const isImg = (i) => IMAGE_SLOT.test(i.name ?? "") || i.name === "image";
  const kept = inputs.filter((i) => isImg(i) && i.link != null);
  for (let i = inputs.length - 1; i >= 0; i--) {
    if (isImg(inputs[i])) inputs.splice(i, 1);
  }
  kept.forEach((inp, i) => {
    inp.name = `image${i + 1}`;
    inputs.push(inp);
  });
  if (kept.length < MAX_IMAGES) node.addInput(`image${kept.length + 1}`, "IMAGE");
  fixInputOrder(node);
  reindexLinks(node);
}

// Saves and duplicated nodes can carry stale outputs that no longer exist
// (`resolution_info` pre-0.1.14, COMBO sockets left by widget-to-output
// experiments): drop them and renumber origin_slot for every link behind.
const VALID_OUT = /^(width|height|MASK|IMAGE\d+)$/;
function normalizeOutputs(node) {
  let dirty = false;
  for (let i = (node.outputs ?? []).length - 1; i >= 0; i--) {
    if (!VALID_OUT.test(node.outputs[i].name ?? "")) {
      node.removeOutput(i);
      dirty = true;
    }
  }
  if (!dirty) return;
  node.outputs.forEach((o, i) => {
    (o.links ?? []).forEach((id) => {
      const l = node.graph?.links?.[id];
      if (l) l.origin_slot = i;
    });
  });
}

function growImageSlots(node) {
  if (app.configuringGraph) return;
  // Stale slots from older versions (`image` pre-0.1.6, experimental `prompt`)
  // can ride in duplicated/pasted nodes: drop dead copies, renumber a linked
  // `image` under the next free imageN name so the wire survives.
  const all = node.inputs ?? [];
  for (let i = all.length - 1; i >= 0; i--) {
    const inp = all[i];
    if (inp.widget || inp.name === "prompt" || (inp.name === "image" && inp.link == null)) {
      node.removeInput(i);
    } else if (inp.name === "image") {
      const maxN = Math.max(0, ...all.filter((x) => IMAGE_SLOT.test(x.name ?? "")).map((x) => Number(x.name.slice(5))));
      inp.name = `image${maxN + 1}`;
    }
  }
  normalizeOutputs(node);
  const slots = (node.inputs ?? []).filter((i) => IMAGE_SLOT.test(i.name ?? ""));
  for (let i = slots.length - 1; i > 0; i--) {
    if (slots[i].link == null && slots[i - 1].link == null) {
      node.removeInput(node.inputs.indexOf(slots[i]));
      slots.pop();
      reindexLinks(node);
    } else break;
  }
  const last = slots[slots.length - 1];
  if (last?.link != null && slots.length < MAX_IMAGES) {
    node.addInput(`image${slots.length + 1}`, "IMAGE");
    fixInputOrder(node);
  }
  // removeInput() above does not shift link.target_slot for later inputs —
  // rebuild every slot mapping before the outputs sync.
  reindexLinks(node);
  syncImageOutputs(node);
}

function syncImageOutputs(node) {
  const wanted = Math.max(1, (node.inputs ?? []).filter((i) => IMAGE_SLOT.test(i.name ?? "")).length);
  const outs = () => (node.outputs ?? []).filter((o) => IMAGE_OUT.test(o.name ?? ""));
  while (outs().length < wanted) node.addOutput(`IMAGE${outs().length + 1}`, "IMAGE");
  while (outs().length > wanted) {
    const last = outs().pop();
    if (last.links?.length) break;
    node.removeOutput(node.outputs.indexOf(last));
  }
}

function initSlots(node) {
  // Fresh nodes start minimal: image1 in, IMAGE1 out — everything grows on connect.
  if (app.configuringGraph) return;
  for (let n = 9; n >= 3; n--) {
    const idx = node.outputs?.findIndex((o) => o.name === `IMAGE${n}`) ?? -1;
    if (idx >= 0) node.removeOutput(idx);
  }
}

// After a workflow is deserialized the serialized outputs array is restored
// verbatim, so linked extras survive a load — collapse the unlinked tail once
// graph configuration is done (removing tail slots never shifts indices).
function syncWhenIdle(node) {
  const sync = () => { normalizeImageInputs(node); normalizeOutputs(node); syncImageOutputs(node); };
  if (!app.configuringGraph) return sync();
  let tries = 0;
  const t = setInterval(() => {
    if (!app.configuringGraph || ++tries > 600) {
      clearInterval(t);
      if (!app.configuringGraph) sync();
    }
  }, 50);
}

function setWidget(widget, value) {
  widget.value = value;
  widget.callback?.(value);
}

function aspectGlyph(aspect) {
  const m = /^(\d+)\s*:\s*(\d+)$/.exec(aspect);
  if (!m) return null;
  const w = Number(m[1]);
  const h = Number(m[2]);
  const scale = 14 / Math.max(w, h);
  const g = fxEl("span", "pvr-glyph");
  g.style.width = `${Math.max(4, Math.round(w * scale))}px`;
  g.style.height = `${Math.max(4, Math.round(h * scale))}px`;
  return g;
}

function buildForgePanel(node, widgets, config) {
  injectForgeTheme();
  const { modelWidget, aspectWidget, resWidget } = widgets;

  const panel = fxEl("div", "fx-panel pvr-panel");

  const models = fxEl("div", "pvr-models");
  for (const name of Object.keys(config)) {
    const b = fxEl("button", "pvr-seg", name);
    b.onclick = () => setWidget(modelWidget, name);
    b.dataset.model = name;
    models.append(b);
  }

  const aspects = fxEl("div", "pvr-aspects");
  const ress = fxEl("div", "pvr-ress");
  const readout = fxEl("div", "pvr-readout");

  panel.append(models, aspects, ress, readout);
  const syncMirrors = fxGroupWidgets(node, panel, "Advanced", ADVANCED_WIDGETS);
  panel.querySelector(".fx-section-head")?.append(fxAccentButton(node, panel));

  const refresh = () => {
    const model = modelWidget.value;
    const aspect = aspectWidget.value;
    const res = resWidget.value;

    for (const b of models.children) b.classList.toggle("on", b.dataset.model === model);

    aspects.replaceChildren();
    for (const a of aspectWidget.options?.values ?? []) {
      const chip = fxEl("button", "pvr-chip");
      chip.dataset.aspect = a;
      const g = aspectGlyph(a);
      if (g) chip.append(g);
      chip.append(fxEl("span", "", a));
      chip.classList.toggle("on", a === aspect);
      chip.onclick = () => setWidget(aspectWidget, a);
      aspects.append(chip);
    }

    ress.replaceChildren();
    for (const label of resWidget.options?.values ?? []) {
      const size = parseSize(label);
      const note = label.replace(/\s*—.*$/, "");
      const row = fxEl("button", "pvr-res");
      row.append(
        fxEl("span", "", note),
        fxEl("span", "pvr-res-dims", size ? `${size.w}×${size.h}` : label),
      );
      row.classList.toggle("on", label === res);
      row.onclick = () => { setWidget(resWidget, label); refresh(); };
      ress.append(row);
    }

    const size = parseSize(res);
    readout.replaceChildren();
    if (size) {
      readout.append(
        fxEl("span", "", `${size.w} × ${size.h}`),
        fxEl("span", "pvr-readout-note", res.replace(/\s*—.*$/, "")),
      );
    }
    syncMirrors();
  };

  node.__pvrRefresh = refresh;
  fxDOMPanel(node, "pvr_panel", panel);
  refresh();
}

app.registerExtension({
  name: "perfect_video_resolution.dynamic_lists",

  beforeRegisterNodeDef(nodeType, nodeData) {
    if (nodeData?.name !== "ComfyUI-PerfectVideoResolution") return;
    const origConn = nodeType.prototype.onConnectionsChange;
    nodeType.prototype.onConnectionsChange = function () {
      const ret = origConn?.apply(this, arguments);
      growImageSlots(this);
      return ret;
    };
  },

  async nodeCreated(node) {
    const config = configForNode(node);
    if (!config) return;

    const { modelWidget, aspectWidget, resWidget } = getWidgets(node);
    if (!modelWidget || !aspectWidget || !resWidget) return;

    const origModelCallback = modelWidget.callback;
    modelWidget.callback = (value) => {
      origModelCallback?.call(node, value);
      updateResolutionOptions(node, config, { model: value });
    };

    const origAspectCallback = aspectWidget.callback;
    aspectWidget.callback = (value) => {
      origAspectCallback?.call(node, value);
      updateResolutionOptions(node, config, { aspectRatio: value });
    };

    // Toggling a hidden boolean can leave a phantom widget-socket or slot
    // insertion that shifts imageN links (image2's wire lands on image3):
    // re-normalize after the frontend settles so the linked run is compacted
    // and every link's target_slot is rebuilt against live input indices.
    for (const name of ["use_image_aspect", "upscale"]) {
      const w = node.widgets?.find((w) => w.name === name);
      if (!w) continue;
      const orig = w.callback;
      w.callback = function () {
        const r = orig?.apply(this, arguments);
        setTimeout(() => { normalizeImageInputs(node); normalizeOutputs(node); syncImageOutputs(node); }, 0);
        return r;
      };
    }

    const onExecuted = node.onExecuted;
    node.onExecuted = function (output) {
      onExecuted?.call(this, output);
      const state = extractState(output);
      if (!state) return;
      const model = state.model;
      if (model && MODEL_CONFIGS[model]) {
        updateResolutionOptions(this, config, {
          model: model,
          aspectRatio: state.aspect_ratio,
          resolution: state.resolution,
        });
      }
    };

    updateResolutionOptions(node, config);
    fxHideWidget(modelWidget);
    fxHideWidget(aspectWidget);
    fxHideWidget(resWidget);
    buildForgePanel(node, { modelWidget, aspectWidget, resWidget }, config);
    growImageSlots(node);
    initSlots(node);
  },

  loadedGraphNode(node) {
    const config = configForNode(node);
    if (!config) return;
    updateResolutionOptions(node, config);
    syncWhenIdle(node);
  },
});
