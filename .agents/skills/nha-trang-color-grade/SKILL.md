---
name: nha-trang-color-grade
description: >-
  Automatically color-grade and normalize photography for the Nha Trang Journal
  website so images from diverse cameras and sources share a unified Editorial
  Warm Linen & Coastal Film aesthetic. Use whenever adding, replacing, or
  updating photos in assets/ (places, chapters, hero, notes) or when the user
  asks to match photo tones, batch-edit images, or unify visual consistency.
---

# Nha Trang Journal — Editorial Color Grading Skill

Unifies photography from mixed sources (smartphones, restaurant press kits, DSLR, stock) into a single signature Nha Trang Journal look: **Editorial Warm Linen & Coastal Film** (matching `hero-bay.jpg` and `chapter-*.jpg` against the `#F5EFE4` warm linen surface and `#2A2017` deep umber ink).

## Signature Aesthetic Summary

- **Adaptive Normalization First:** Automatically balances white balance (warms cool fluorescent/daylight shots, prevents already-warm tungsten shots from turning orange) and gently normalizes exposure before applying the grade.
- **Warm Linen Highlights (`#F5EFE4`):** Soft filmic highlight roll-off — eliminates harsh clinical blue-white highlights.
- **Deep Espresso Shadows (`#241C14`):** Gently lifted blacks with rich warm umber depth.
- **Selective Color Harmony:**
  - Neon greens → earthy olive-sage (`#4E6145`)
  - Electric blues → Nha Trang coastal bay teal-slate (`#1E525C`)
  - Reds/oranges → appetizing natural terracotta (`#854627`), never neon magenta
- **Organic 35mm Film Grain:** Subtle monochromatic grain (`0.016`) to unify sharp phone shots with softer editorial photography.
- **Safe & Idempotent:**
  - Automatically backs up untouched originals to `assets/_originals/<relative-path>` (git-ignored).
  - Embeds an EXIF/TIFF marker (`NTJ-Graded:v1:<preset>`) so already-graded photos are automatically skipped on subsequent runs (no double-grading).
  - Automatically detects and skips logos, transparent PNGs, and flat-background graphics (`[SKIP-GRAPHIC]`).

## Tool Location

- Compiled binary (fast, zero dependencies): `./scripts/ntj-grade`
- Swift source (macOS CoreImage): `./scripts/ntj-grade.swift`

If the binary is missing or you edited `ntj-grade.swift`, recompile with:
```bash
swiftc -O .agents/skills/nha-trang-color-grade/scripts/ntj-grade.swift -o .agents/skills/nha-trang-color-grade/scripts/ntj-grade
```

## Standard Workflow

### 1. Choose the Right Preset by Folder / Subject

All presets share the exact same base tone curve, warm linen highlights, and espresso shadows so every photo on the site feels shot by one photographer:

| Preset | Best For | Folder |
| :--- | :--- | :--- |
| `editorial` *(default)* | General scenes, interiors, lifestyle, mixed folders | `assets/notes/`, `assets/places/shopping/` |
| `dining` | Food, seafood, cafés, restaurants (protects appetizing meat/seafood tones) | `assets/places/dining/` |
| `coastal` | Bay views, beaches, boats, outdoor daylight (enhances `#1E525C` teal-slate) | `assets/hero-*.jpg`, beach spots |
| `heritage` | Cham brick, architecture, ceramics, craft, galleries | `assets/places/art/` |

### 2. Dry-Run First (Optional, Recommended for Large Batches)

```bash
.agents/skills/nha-trang-color-grade/scripts/ntj-grade --dry-run --verbose --preset dining assets/places/dining/
```

Check which files will be `[DRY-RUN]` graded vs `[SKIP-GRADED]` vs `[SKIP-GRAPHIC]`.

### 3. Run Color Grading

**Single photo or specific new photos:**
```bash
.agents/skills/nha-trang-color-grade/scripts/ntj-grade --preset dining assets/places/dining/new-spot.jpg
```

**Whole category folder (safe to re-run — already-graded files are skipped):**
```bash
.agents/skills/nha-trang-color-grade/scripts/ntj-grade --preset dining assets/places/dining/
.agents/skills/nha-trang-color-grade/scripts/ntj-grade --preset heritage assets/places/art/
.agents/skills/nha-trang-color-grade/scripts/ntj-grade --preset editorial assets/places/shopping/
```

**Hero / full-bleed images (higher max resolution):**
```bash
.agents/skills/nha-trang-color-grade/scripts/ntj-grade --preset coastal --max-size 2000 assets/hero-bay.jpg
```

**Re-tuning an already-graded photo (always reads from `assets/_originals/`):**
```bash
.agents/skills/nha-trang-color-grade/scripts/ntj-grade --regrade --preset dining --strength 0.70 assets/places/dining/spot.jpg
```

### 4. Visual QA Verification (Mandatory)

After grading new photos:
1. Open 1–2 representative graded images (and compare against their backup in `assets/_originals/` if unsure) using `read_file`.
2. Verify:
   - Skin tones and food look natural and appetizing (not overly yellow/orange or muddy).
   - White plates/surfaces have a gentle warm linen cast, not clinical blue-grey.
   - Logos, icons, and watercolor illustrations were NOT graded (skipped automatically).
3. If any single photo looks too strong or too muted, re-run with `--regrade --strength 0.65` (or restore from `assets/_originals/`).

## Do NOT Grade

- Brand logos (e.g., `barrique.jpg`) — auto-skipped via logo detection.
- Watercolor icons / illustrations (`assets/icons/`, `icon-192.png`, `icon-512.png`).
- Already-curated reference hero/chapter shots unless intentionally replacing them.

For detailed color-science parameters and tuning flags, see [tone-spec.md](./references/tone-spec.md).
