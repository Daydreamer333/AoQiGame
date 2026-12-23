# -*- coding: utf-8 -*-
"""把所有我方默认立绘统一为朝右，并记录翻转状态。

规则：
- 我方所有界面（战斗我方、图鉴、详情、初始选择、编队、商店/契约预览、成长弹窗等）默认朝右。
- 敌方在战斗、战前敌方九宫格、超杀切入、残影里由 CSS 统一镜像（scale: -1 1）朝左，面向战场中央。
- 少数原图本身朝左的形态，在这里做一次水平翻转，并在 assets/pets/manifest.json 标记 flipped=true。
  再次运行会跳过已标记的条目，不会翻回去。

用法：python tools/normalize_facing.py [--dry-run]
"""
import json
import sys
from pathlib import Path

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parents[1]
PET_DIR = ROOT / "assets" / "pets"
MANIFEST = PET_DIR / "manifest.json"

# 原图朝左、需要翻转为朝右的形态（审计见 log/facing_audit.md）。
# 这些条目只包含“明显朝左”的立绘；正面/对称的形态保持原样（视为朝右/正向）。
FLIP_KEYS = [
    "rexue_evolved",
    "anhei_base",
    "duola_evolved",
    "baihu_base",
    "huolima_base",
    "huolima_evolved",
    "jibingniao_evolved",
    "longyan_evolved",
]


def main():
    dry = "--dry-run" in sys.argv
    manifest = json.loads(MANIFEST.read_text(encoding="utf-8"))
    changed = []
    skipped = []
    missing = []
    for key in FLIP_KEYS:
        line_id, form = key.rsplit("_", 1)
        entry = manifest.get(line_id)
        if not entry or not entry.get(form):
            missing.append(key)
            continue
        path = ROOT / entry[form]
        if not path.exists():
            missing.append(key)
            continue
        flipped_forms = entry.get("flippedForms") or []
        if form in flipped_forms:
            skipped.append(key)
            continue
        if dry:
            changed.append(key)
            continue
        im = Image.open(path)
        if im.mode != "RGBA":
            im = im.convert("RGBA")
        out = ImageOps.mirror(im)
        out.save(path, "PNG", optimize=True)
        flipped_forms.append(form)
        entry["flippedForms"] = flipped_forms
        entry["flipped"] = True
        entry["facing"] = "right"
        note = entry.get("note", "")
        if "已水平翻转" not in note:
            entry["note"] = (note + "；已水平翻转，使默认朝向统一朝右。").lstrip("；")
        changed.append(key)

    # 所有形态的默认朝向统一记为 right（正面/对称形态也按正向朝右展示）。
    for entry in manifest.values():
        if isinstance(entry, dict):
            entry["facing"] = "right"
            if not entry.get("flippedForms"):
                entry.pop("flipped", None)

    if not dry and changed:
        MANIFEST.write_text(json.dumps(manifest, ensure_ascii=False, indent=1), encoding="utf-8")
    elif not dry:
        MANIFEST.write_text(json.dumps(manifest, ensure_ascii=False, indent=1), encoding="utf-8")

    report = {
        "rule": "所有我方默认立绘朝右；敌方由 CSS 在战斗/战前/切入/残影中统一镜像",
        "flippedKeys": FLIP_KEYS,
        "changedThisRun": changed,
        "alreadyFlipped": skipped,
        "missing": missing,
    }
    out_dir = ROOT / "log" / "facing"
    out_dir.mkdir(parents=True, exist_ok=True)
    (out_dir / "normalized.json").write_text(json.dumps(report, ensure_ascii=False, indent=1), encoding="utf-8")
    print(json.dumps(report, ensure_ascii=False, indent=1))


if __name__ == "__main__":
    main()
