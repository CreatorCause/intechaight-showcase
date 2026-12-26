document.addEventListener("DOMContentLoaded", () => {
  const bindTabs = (tabSel, attr, panelPrefix, panelSel) => {
    const tabs = document.querySelectorAll(tabSel);
    const panels = document.querySelectorAll(panelSel);
    tabs.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute(attr);
        tabs.forEach((t) => t.classList.remove("active"));
        panels.forEach((p) => p.classList.remove("active"));
        btn.classList.add("active");
        const activePanel = document.getElementById(`${panelPrefix}${target}`);
        if (activePanel) activePanel.classList.add("active");
      });
    });
  };
  bindTabs(".tab[data-tab]", "data-tab", "panel-", ".tab-panel");
  bindTabs(".spec-tab[data-spec]", "data-spec", "spec-", ".spec-panel");

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCap = document.getElementById("lightbox-caption");
  const closeBtn = document.getElementById("lightbox-close");
  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    if (lightboxImg) lightboxImg.src = "";
  };
  document.querySelectorAll("[data-lightbox]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const src = trigger.getAttribute("data-lightbox");
      const caption = trigger.getAttribute("data-caption") || "";
      if (lightbox && lightboxImg && src) {
        lightboxImg.src = src;
        lightboxImg.alt = caption;
        if (lightboxCap) lightboxCap.textContent = caption;
        lightbox.classList.add("open");
        lightbox.setAttribute("aria-hidden", "false");
      }
    });
  });
  if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });

  // Live WebCrypto SHA-256 Sorted-Pair Merkle Tree Simulator matching core/blockchain.py
  const selectEl = document.getElementById("sim-asset-select");
  const tamperEl = document.getElementById("sim-tamper-toggle");
  const leafOut = document.getElementById("sim-leaf");
  const rootOut = document.getElementById("sim-root");
  const proofOut = document.getElementById("sim-proof");
  const verdictOut = document.getElementById("sim-verdict");

  const sampleAssets = [
    "intechaight:v2:asset-1|fp:803f291f|wm:dwt-dct-svd-rs10",
    "intechaight:v2:asset-2|fp:a4c9e012|wm:dwt-dct-svd-rs10",
    "intechaight:v2:asset-3|fp:7b1109e4|wm:dct-hvs-v3-rs10",
    "intechaight:v2:asset-4|fp:5e882a7c|wm:dwt-dct-svd-rs10",
  ];

  const enc = new TextEncoder();
  const hex = (buf) => Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
  const sha256Hex = async (str) => hex(await crypto.subtle.digest("SHA-256", enc.encode(str)));
  const pairHash = async (aHex, bHex) => {
    const aBytes = Uint8Array.from(aHex.match(/.{2}/g).map((h) => parseInt(h, 16)));
    const bBytes = Uint8Array.from(bHex.match(/.{2}/g).map((h) => parseInt(h, 16)));
    const first = aHex <= bHex ? aBytes : bBytes;
    const second = aHex <= bHex ? bBytes : aBytes;
    const joined = new Uint8Array(64);
    joined.set(first, 0);
    joined.set(second, 32);
    return hex(await crypto.subtle.digest("SHA-256", joined));
  };

  async function runSim() {
    if (!selectEl || !tamperEl || !leafOut || !rootOut || !proofOut || !verdictOut) return;
    const idx = parseInt(selectEl.value, 10) || 0;
    const tampered = tamperEl.checked;
    const leaves = await Promise.all(sampleAssets.map(sha256Hex));
    const n01 = await pairHash(leaves[0], leaves[1]);
    const n23 = await pairHash(leaves[2], leaves[3]);
    const anchoredRoot = await pairHash(n01, n23);

    const candidateLeaf = tampered ? await sha256Hex(sampleAssets[idx] + "|1-bit-flip") : leaves[idx];
    const sib0 = leaves[idx ^ 1];
    const sib1 = idx < 2 ? n23 : n01;
    const step1 = await pairHash(candidateLeaf, sib0);
    const computedRoot = await pairHash(step1, sib1);
    const ok = computedRoot === anchoredRoot;

    leafOut.textContent = "0x" + candidateLeaf;
    rootOut.textContent = "0x" + anchoredRoot;
    proofOut.textContent = `[0x${sib0.slice(0, 12)}..., 0x${sib1.slice(0, 12)}...]`;
    verdictOut.textContent = ok
      ? "VALID INCLUSION (Computed root == Anchored root)"
      : "TAMPER DETECTED (Root mismatch -> Rejected)";
    verdictOut.className = ok ? "sim-ok" : "sim-bad";
  }

  if (selectEl && tamperEl) {
    selectEl.addEventListener("change", () => void runSim());
    tamperEl.addEventListener("change", () => void runSim());
    void runSim();
  }
});
