"""Telegram kanalidagi postlarni saytning "Yangiliklar" bo'limiga yig'adi.

Ochiq kanal sahifasini (t.me/s/<kanal>) o'qiydi, CUTOFF sanadan keyingi postlarni
data/yangiliklar.json ga yozadi va rasmlarini uploads/tg/ ga siqib saqlaydi.
Faqat yangi postlarni qo'shadi (mavjudlarini qayta yuklamaydi).

    python tools/telegram_sync.py            # oddiy ishga tushirish (GitHub Actions ham shuni ishlatadi)
    python tools/telegram_sync.py --dry-run  # hech narsa yozmaydi

Qayta yuborilgan (forward) postlar olinmaydi — faqat shu'baning o'z postlari.
"""
from __future__ import annotations

import html
import io
import json
import re
import sys
import time
import urllib.request
from pathlib import Path

CHANNEL = "biznesombudsmanandijan"
CUTOFF = "2026-07-28"                 # shu sanadan (shu kun ham) keyingi postlar
ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data" / "yangiliklar.json"
IMG_DIR = ROOT / "uploads" / "tg"
UA = {"User-Agent": "Mozilla/5.0 (portfolio-sync)"}
DRY = "--dry-run" in sys.argv


def get(url: str, binary: bool = False, tries: int = 4):
    for i in range(tries):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60) as r:
                data = r.read()
                return data if binary else data.decode("utf-8", "replace")
        except Exception as e:  # tarmoq uzilishlari
            if i == tries - 1:
                raise
            time.sleep(3 * (i + 1))


def clean_text(fragment: str) -> str:
    s = re.sub(r"<i class=\"emoji\"[^>]*><b>(.*?)</b></i>", r"\1", fragment)
    s = re.sub(r"<br\s*/?>", "\n", s)
    s = re.sub(r"<[^>]+>", "", s)
    s = html.unescape(s).replace("\xa0", " ")
    s = re.sub(r"[ \t]+", " ", s)
    s = re.sub(r"\n{3,}", "\n\n", s)
    return s.strip()


def parse_page(page: str) -> list[dict]:
    posts = []
    parts = page.split('class="tgme_widget_message_wrap')[1:]
    for chunk in parts:
        m = re.search(rf'data-post="{CHANNEL}/(\d+)"', chunk)
        if not m:
            continue
        pid = int(m.group(1))
        dt = re.search(r'<time datetime="([^"]+)"', chunk)
        text = re.search(r'<div class="tgme_widget_message_text js-message_text"[^>]*>(.*?)</div>', chunk, re.S)
        photos = re.findall(r"tgme_widget_message_photo_wrap[^>]*background-image:url\('([^']+)'\)", chunk)
        vthumb = re.findall(r"tgme_widget_message_video_thumb\"[^>]*background-image:url\('([^']+)'\)", chunk)
        vdur = re.search(r'message_video_duration[^>]*>([^<]+)<', chunk)
        posts.append({
            "id": pid,
            "sana": dt.group(1) if dt else "",
            "matn": clean_text(text.group(1)) if text else "",
            "rasmlar": photos,
            "video_muqova": vthumb[0] if vthumb else "",
            "video": bool(vthumb),
            "davomiylik": vdur.group(1).strip() if vdur else "",
            "forward": "tgme_widget_message_forwarded_from" in chunk,
            "service": "service_message" in chunk[:600],
        })
    return posts


def save_image(url: str, pid: int) -> str:
    IMG_DIR.mkdir(parents=True, exist_ok=True)
    out = IMG_DIR / f"{pid}.jpg"
    if out.exists():
        return f"uploads/tg/{pid}.jpg"
    raw = get(url if url.startswith("http") else "https:" + url, binary=True)
    try:
        from PIL import Image
        im = Image.open(io.BytesIO(raw)).convert("RGB")
        im.thumbnail((960, 960))
        im.save(out, "JPEG", quality=80, optimize=True, progressive=True)
    except ImportError:
        out.write_bytes(raw)
    return f"uploads/tg/{pid}.jpg"


def title_of(text: str) -> str:
    first = next((l.strip() for l in text.split("\n") if len(l.strip()) > 3), "")
    first = re.sub(r"^[\W_]+", "", first)            # boshidagi emoji/belgilar
    if len(first) > 110:
        cut = first[:110].rsplit(" ", 1)[0]
        first = cut + "…"
    return first or "Yangilik"


def main() -> None:
    existing = [] if "--rebuild" in sys.argv or not DATA.exists() else json.loads(DATA.read_text(encoding="utf-8"))
    known = {p["id"] for p in existing}
    collected: dict[int, dict] = {}
    url = f"https://t.me/s/{CHANNEL}"
    for _ in range(60):  # ko'pi bilan 60 sahifa (~1200 post)
        posts = parse_page(get(url))
        if not posts:
            break
        stop = False
        for p in posts:
            if p["sana"][:10] < CUTOFF:
                stop = True
                continue
            collected[p["id"]] = p
        oldest = min(p["id"] for p in posts)
        if stop or oldest <= 1 or all(p["id"] in known for p in posts):
            break
        url = f"https://t.me/s/{CHANNEL}?before={oldest}"
        time.sleep(1.0)

    new_items = []
    skipped_fwd = 0
    for pid in sorted(collected):
        p = collected[pid]
        if pid in known:
            continue
        if p["forward"]:
            skipped_fwd += 1
            continue
        if not p["matn"] and not p["rasmlar"] and not p["video"]:
            continue
        # xizmat xabarlari (kanal yaratildi, nomi o'zgardi, pin) va faqat havoladan iborat postlar
        if p["service"] or re.search(r"(pinned|Channel (created|name was changed|photo updated))", p["matn"]):
            continue
        if re.fullmatch(r"\s*https?://\S+\s*", p["matn"]) and not p["rasmlar"] and not p["video"]:
            continue
        img_src = (p["rasmlar"] or [p["video_muqova"]])[0] if (p["rasmlar"] or p["video_muqova"]) else ""
        rasm = ""
        if img_src and not DRY:
            try:
                rasm = save_image(img_src, pid)
            except Exception as e:
                print("  rasm yuklanmadi", pid, e)
        new_items.append({
            "id": pid,
            "sana": p["sana"],
            "sarlavha": title_of(p["matn"]) if p["matn"] else ("Video lavha" if p["video"] else "Fotolavha"),
            "matn": p["matn"],
            "rasm": rasm,
            "rasmlar_soni": len(p["rasmlar"]),
            "video": p["video"],
            "davomiylik": p["davomiylik"],
            "havola": f"https://t.me/{CHANNEL}/{pid}",
        })

    allp = sorted(existing + new_items, key=lambda x: x["id"], reverse=True)
    print(f"Topildi: {len(collected)} ta post (>= {CUTOFF}); yangi: {len(new_items)}; "
          f"forward o'tkazib yuborildi: {skipped_fwd}; jami saytda: {len(allp)}")
    if not DRY and new_items:
        DATA.write_text(json.dumps(allp, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
