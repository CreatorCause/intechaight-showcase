# INTECHAIGHT V2 — Algorithms, Mathematics &amp; Systems Invariants

## 1. `DWT-DCT-SVD v4` Watermarking &amp; Forward Error Correction
- **Complexity:** `O(H * W)` pixel pass for DWT + blockwise `4x4` DCT + SVD decomposition + closed-loop verification.
- **Domain Decomposition:** Image luminance $Y$ is isolated in `YCrCb` space and decomposed via 1-level **2D Haar Discrete Wavelet Transform** (`LL1`, `LH1`, `HL1`, `HH1`), scaling `LL1` coefficients by $2\times$ relative to spatial pixels.
- **Transform Modulation:** Each `4x4` block in `LL1` undergoes 2D orthonormal Type-II DCT (`scipy.fftpack.dct`). Adaptive quantization step $\Delta_{\text{eff}}$ scales with the dominant singular value $s_0$ of the `3x3` AC submatrix $B_{1:,1:} = U \Sigma V^T$:
  $$\Delta_{\text{eff}} = (1.15 \cdot \text{strength}) \cdot \left(0.90 + 0.30 \cdot \min\left(1.0, \frac{s_0}{120.0}\right)\right)$$
- **Header &amp; Tile Error Correction:** An `80-bit` header (`"I4" || len || reps` + 6-byte `RSCodec` parity, correcting `<= 3` header byte errors) precedes $r \in \{1, 3, 5\}$ spatial payload tiles (`RSCodec(10)`, correcting `<= 5` tile byte errors, wrapping UTF-8 payload + 2-byte integrity tag). Extraction applies `soft-combined` log-margin averaging before per-tile fallback, validates `CRC-16/CCITT-FALSE` (`0x1021`), and preserves legacy `v1..v4` decoders.

## 2. Multi-Signal Similarity, `CLIP 512-D` Projection &amp; Geometric Homography
- **$D_4$ Dihedral Hashing (`O(1)` per hash pair):** Evaluates Hamming similarity across all `8` dihedral symmetries (`4` rotations &times; `2` reflections) via weighted fusion $0.50 \cdot S_{\text{pHash}} + 0.25 \cdot S_{\text{dHash}} + 0.25 \cdot S_{\text{wHash}}$.
- **Deep Region Matrices:** Computes L2-normalized cosine similarity matrices $M_{\text{clip}} \in \mathbb{R}^{2\times 2}$ (`CLIP ViT-B/32` **`512-D` `visual_projection`** fixed from raw `768-D` vision pooler output in `DEF-012`) and $M_{\text{eff}} \in \mathbb{R}^{6\times 6}$ (`EfficientNet-B0` `1280-D` across global + center + 4 quadrants), flagging sub-region cropping whenever $\max_{\text{sub}} - \text{global} > 0.035$.
- **Geometric &amp; Color Signals:** `RootSIFT` ($L_1 \rightarrow \sqrt{\cdot} \rightarrow L_2$) keypoints (`max 800`, Lowe ratio `0.75`) across normal and mirrored orientations verified by `USAC_MAGSAC` (`4.0 px`), combined with `HSV` histogram Bhattacharyya similarity ($1 - d_B$).
- **Calibration (`realistic_v2` &amp; `synthetic_v1`):** Computes `Precision`, `Recall`, `F1`, `FPR`, `FNR`, exact **Mann-Whitney $U$ `ROC-AUC`**, and threshold sweeps (`55..85`).

## 3. Adversarial Cloak &amp; Localized Forensics
- **HVS-PGD Cloak:** Generates bounded $L_\infty \le \epsilon / 255$ perturbations under Sobel edge saliency masking and persists measured feature cosine drift on `EfficientNet-B0` and `CLIP ViT-B/32`.
- **Forensic Map Indicators:** Computes `8x8` Median Absolute Deviation (MAD) z-score (`z >= 1.6`) heatmaps across JPEG `ELA (Q=90)`, homography-aligned `SSIM` tamper delta, Laplacian noise inconsistency, and `ORB` (`400` keypoints) shift clustering.

## 4. Canonical Hashing &amp; Sorted-Pair SHA-256 Merkle Trees
- **Unified Leaf Digest (`O(1)`):** Both single-asset registration and batch anchoring compute $\text{leaf} = \text{SHA256}(\text{imageHash}_{32} \parallel \text{fpHash}_{32} \parallel \text{wmHash}_{32})$.
- **Tree Construction &amp; Inclusion Proof:** Sorted-pair hashing $\text{SHA256}(\min(a,b) \parallel \max(a,b))$ executes in `O(N)` time/space and generates deterministic `O(log2 N)` sibling proofs compatible with `ImageRegistry.verifyMerkleProof`.
