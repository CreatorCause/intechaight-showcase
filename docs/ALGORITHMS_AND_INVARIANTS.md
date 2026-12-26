# INTECHAIGHT V2 — Algorithms, Mathematics & Systems Invariants

## 1. DWT-DCT-SVD v4 Watermarking & Forward Error Correction
- **Domain Decomposition:** Image luminance $Y$ is extracted in `YCrCb` space and decomposed via 1-level **2D Haar Discrete Wavelet Transform** (`LL1`, `LH1`, `HL1`, `HH1`), scaling `LL1` coefficients by $2\times$ relative to spatial pixels.
- **Transform Modulation:** Each `4x4` block in `LL1` undergoes 2D orthonormal Type-II DCT (`scipy.fftpack.dct`). An adaptive step size $\Delta_{\text{eff}}$ is derived from the dominant singular value $s_0$ of the `3x3` AC submatrix $B_{1:,1:} = U \Sigma V^T$:
  $$\Delta_{\text{eff}} = (1.15 \cdot \text{strength}) \cdot \left(0.90 + 0.30 \cdot \min\left(1.0, \frac{s_0}{120.0}\right)\right)$$
- **Header & Tile Error Correction:** An 80-bit header (`"I4" || len || reps` + 6-byte `RSCodec` parity) precedes $r \in \{1, 3, 5\}$ spatial payload tiles (`RSCodec(10)` over payload + 2-byte checksum). Extraction attempts `soft-combined` log-margin averaging across tiles before per-tile fallback and validates legacy `v1..v4` encodings alongside standard `CRC-16/CCITT-FALSE` (`0x1021`).

## 2. Multi-Signal Similarity & Geometric Homography
- **$D_4$ Dihedral Hashing (`O(1)` per hash pair):** Evaluates Hamming similarity over all `8` symmetries (`4` rotations $\times$ `2` reflections) via weighted fusion $0.50 \cdot S_{\text{pHash}} + 0.25 \cdot S_{\text{dHash}} + 0.25 \cdot S_{\text{wHash}}$.
- **Deep Region Matrices:** Computes L2-normalized cosine similarity matrices $M_{\text{clip}} \in \mathbb{R}^{2\times 2}$ (`CLIP ViT-B/32` `512-D` projected visual features) and $M_{\text{eff}} \in \mathbb{R}^{6\times 6}$ (`EfficientNet-B0` global + center + 4 quadrants), detecting cropped sub-regions whenever off-diagonal cross-region similarity exceeds global similarity by $> 0.035$.
- **Geometric & Color Signals:** `RootSIFT` ($L_1 \rightarrow \sqrt{\cdot} \rightarrow L_2$) keypoints (`max 800`, Lowe ratio $0.75$) across normal and horizontally mirrored orientations verified by `USAC_MAGSAC` (`4.0 px`), combined with `HSV` histogram Bhattacharyya distance ($1 - d_B$).
- **Calibration (`realistic_v2` & `synthetic_v1`):** Evaluates `Precision`, `Recall`, `F1`, `FPR`, `FNR`, exact Mann-Whitney $U$ `ROC-AUC`, and threshold calibration sweeps (`55..85`).

## 3. Canonical Hashing & Sorted-Pair SHA-256 Merkle Trees
- **Unified Leaf Digest (`O(1)` per asset):** Both single-asset registration and batch anchoring compute $\text{leaf} = \text{SHA256}(\text{imageHash}_{32} \parallel \text{fpHash}_{32} \parallel \text{wmHash}_{32})$.
- **Tree Construction & Proof Verification:** Sorted-pair hashing $\text{SHA256}(\min(a,b) \parallel \max(a,b))$ runs in `O(N)` time/space and produces deterministic `O(log2 N)` sibling proofs compatible with `ImageRegistry.verifyMerkleProof`.
