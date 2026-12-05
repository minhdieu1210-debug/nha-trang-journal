# Nha Trang Journal — Workspace Rules

## Automatic Image Color Grading & Visual Consistency

Every photographic image added or updated in `assets/` (including `assets/places/**`, `assets/notes/**`, and new editorial chapter/hero photos) MUST be color-graded before publishing so the entire website maintains a single cohesive **Editorial Warm Linen & Coastal Film** aesthetic.

### Mandatory Procedure

1. **Activate the `nha-trang-color-grade` skill** whenever new photos are added to `assets/` or when updating place galleries in `data.js`.
2. **Run the grading tool** on all newly added or replaced photos:
   - `assets/places/dining/` → `--preset dining`
   - `assets/places/art/` → `--preset heritage`
   - `assets/places/shopping/` & `assets/notes/` → `--preset editorial`
   - Hero / coastal panoramas → `--preset coastal --max-size 2000`
3. **Never double-grade:** The tool automatically skips files already tagged `NTJ-Graded` and backs up untouched originals into `assets/_originals/`. To adjust a previously graded photo, always pass `--regrade` (which reads from `assets/_originals/`).
4. **Never grade logos, icons, or watercolor illustrations:** Logos (`barrique.jpg`, brand marks), PWA icons (`icon-192.png`, `icon-512.png`), and transparent PNG graphics must remain untouched (auto-skipped by default).
5. **Visual check:** Inspect at least 1–2 newly graded photos to confirm natural skin/food tones and consistent warm-linen highlights before finishing the task.
