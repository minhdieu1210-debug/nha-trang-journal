# Nha Trang Journal — Color Science & Tone Specification

## Palette Alignment (`tokens.css`)

| Website Token | Hex | Role in Photo Grade |
| :--- | :--- | :--- |
| `--color-bg` | `#F5EFE4` | Highlight roll-off target (warm linen cream) |
| `--color-surface-deep` | `#241C14` | Shadow toe tint (warm espresso umber) |
| `--color-accent` | `#1E525C` | Blue/cyan hue shift anchor (coastal bay slate-teal) |
| `--color-cat-dining` | `#854627` | Terracotta / warm food & brick anchor |
| `--color-cat-shopping` | `#4E6145` | Green foliage desaturation & olive shift anchor |

## 7-Stage Pipeline Details

1. **Graphic/Logo Guard:** Skips files with >52% pure `#FFFFFF` pixels, >15% alpha transparency, or flat dark logo backgrounds.
2. **Idempotency Check:** Reads EXIF `UserComment` / TIFF `Software` for `NTJ-Graded:v1:<preset>`. Skips unless `--regrade` is passed (which reads from `assets/_originals/`).
3. **Web Resize:** Lanczos scale to `max-size` (default `1600px` longest edge) with EXIF orientation baked in.
4. **Adaptive Exposure & Highlight Recovery:** Gently nudges underexposed (`median < 0.34`) or overexposed (`median > 0.62`) images toward an editorial midtone baseline (`max ±0.40 EV`), plus soft highlight recovery when `p95 > 0.88`.
5. **Adaptive White Balance:** Measures midtone R-B warmth ratio and targets a warm-neutral editorial baseline (`R - B ≈ +0.055`). Cool daylight/fluorescent photos receive up to `+750K` warming; overly warm tungsten shots receive up to `-450K` normalization so they never turn orange.
6. **32×32×32 sRGB 3D LUT:** Applies selective HSL shaping (olive greens, coastal teal blues, controlled reds/magentas), filmic S-curve with lifted blacks (`+0.022..0.026`) and rolled highlights (`0.975..0.982`), and subtle highlight/shadow split-toning.
7. **Organic 35mm Grain:** Monochromatic `CIRandomGenerator` soft-light blend at `0.016` alpha.

## CLI Flag Reference

| Flag | Default | Notes |
| :--- | :--- | :--- |
| `--preset` | `editorial` | `editorial`, `dining`, `coastal`, `heritage` |
| `--strength` | `0.85` | `0.60–0.75` for already-edited pro photos; `0.85–1.0` for raw phone/mixed photos |
| `--grain` | `0.016` | `0` to disable; `0.025` for stronger vintage film feel |
| `--max-size` | `1600` | `2000` for hero banners, `1400–1600` for place galleries |
| `--quality` | `0.84` | JPEG compression quality (sRGB ICC profile embedded) |
| `--output-dir` | *(in-place)* | Write graded copies to a staging folder without touching originals |
| `--regrade` | `false` | Re-run from `assets/_originals/` with new preset/strength |
| `--force` | `false` | Force grading even if flagged as logo/graphic |
| `--dry-run` | `false` | Print analysis & planned adjustments without writing files |
| `--verbose` | `false` | Print luminance, WB shift, EV, and logo metrics |
