import { app } from "/scripts/app.js";

// PerfectVideoResolution node branding — Forge family look (ForgeHub accent).

const THEME = { nodeColor: "#4D4091", nodeBgColor: "#1A1632", width: 340 };

app.registerExtension({
    name: "PerfectVideoResolution.BrandColors",

    beforeRegisterNodeDef(nodeType, nodeData) {
        if (nodeData?.name !== "ComfyUI-PerfectVideoResolution") return;
        const orig = nodeType.prototype.onNodeCreated;
        nodeType.prototype.onNodeCreated = function () {
            const ret = orig?.apply(this, arguments);
            if (!this.color) this.color = THEME.nodeColor;
            if (!this.bgcolor) this.bgcolor = THEME.nodeBgColor;
            this.size = this.size || [THEME.width, 80];
            this.size[0] = Math.max(this.size[0], THEME.width);
            return ret;
        };
    },
});

const STYLE_ID = "pvr-node-styles";
if (!document.getElementById(STYLE_ID)) {
    const link = document.createElement("link");
    link.id = STYLE_ID;
    link.rel = "stylesheet";
    link.href = new URL("../css/pvr_nodes.css", import.meta.url).href;
    document.head.appendChild(link);
}
