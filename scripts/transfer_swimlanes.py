#!/usr/bin/env python3
"""Draw the transfer swimlanes: SVGs with solid boxes, white text and grey lanes
on an opaque white card. No grey reaches 4.5:1 against both a light and a dark
page, so the card keeps every text at WCAG AA contrast in both themes.

generate_transfer_pages.py draws one per transfer pattern. Run this file to
redraw the one drawn by hand, the connected transfer:

    python scripts/transfer_swimlanes.py scalar/content/assets/images
"""

from __future__ import annotations

import sys
from pathlib import Path

BLUE, AMBER, TEAL, PURPLE = "#2547c9", "#9a5c00", "#0e7c78", "#6d3fc0"
GREY, LANE, CARD = "#5f6370", "#eef0f4", "#ffffff"
FONT = "-apple-system, BlinkMacSystemFont, &apos;Segoe UI&apos;, Helvetica, Arial, sans-serif"
LANE_Y = {"reg": 70, "ry": 156, "op": 242}
LANE_H = 80
BW, BH = 80, 52
R = 8  # corner radius of the connectors
LANES = [("reg", ["Your current", "registrar"]), ("ry", ["Registry"]), ("op", ["OpusDNS"])]


# The swimlane drawn by hand, its footer and its text alternative, which the page that shows it uses too.
CONNECTED_FOOTER = "Where OpusDNS can't take a step at your registrar, you take it there yourself."
CONNECTED_ALT = ("Swimlane in three lanes: your current registrar, the registry and OpusDNS. You send the transfer request. "
                 "OpusDNS then checks the statuses, removes the transfer lock and gets the auth code at your current "
                 "registrar, requests the transfer at the registry and approves it at your current registrar. The "
                 "registry transfers the domain, and it is in your OpusDNS account. " + CONNECTED_FOOTER)


def connector(x1: float, y1: float, x2: float, y2: float) -> str:
    """From the right edge of a box at (x1, y1) to the box at (x2, y2):
    straight within a lane, otherwise right, then down or up into its edge."""
    if y1 == y2:
        return f'<path d="M{x1 + BW / 2},{y1} H{x2 - BW / 2 - 3}" fill="none" stroke="{GREY}" stroke-width="1.8" marker-end="url(#a)"/>'
    d = 1 if y2 > y1 else -1
    end = y2 - d * (BH / 2 + 3)
    return (f'<path d="M{x1 + BW / 2},{y1} H{x2 - R} Q{x2},{y1} {x2},{y1 + d * R} V{end}" '
            f'fill="none" stroke="{GREY}" stroke-width="1.8" marker-end="url(#a)"/>')


def svg(title: str, desc: str, lanes: list, steps: list, legend: list, footer: str | None, labels: dict | None = None) -> str:
    """steps: (lane, colour, [two lines of text]) each; labels: a note right of a step, by its index."""
    x0, dx = 168, 104
    W, H = int(x0 + dx * (len(steps) - 1) + BW / 2 + 18), (360 if footer else 330)
    o = [f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}" role="img" aria-labelledby="t d" font-family="{FONT}">',
         f'<title id="t">{title}</title>', f'<desc id="d">{desc}</desc>',
         f'<defs><marker id="a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="{GREY}"/></marker></defs>',
         f'<rect width="{W}" height="{H}" rx="12" fill="{CARD}"/>']
    for key, name in lanes:
        y = LANE_Y[key]
        o.append(f'<rect x="2" y="{y - LANE_H / 2}" width="{W - 4}" height="{LANE_H}" rx="10" fill="{LANE}"/>')
        if len(name) == 2:
            o.append(f'<text x="16" y="{y - 3}" font-size="14" font-weight="600" fill="{GREY}">{name[0]}</text>')
            o.append(f'<text x="16" y="{y + 15}" font-size="14" font-weight="600" fill="{GREY}">{name[1]}</text>')
        else:
            o.append(f'<text x="16" y="{y + 5}" font-size="14" font-weight="600" fill="{GREY}">{name[0]}</text>')
    centers = [(x0 + dx * i, LANE_Y[lane]) for i, (lane, _, _) in enumerate(steps)]
    # connectors first, so the boxes sit on top of them
    for (x1, y1), (x2, y2) in zip(centers, centers[1:]):
        o.append(connector(x1, y1, x2, y2))
    for i, ((lane, colour, text), (cx, cy)) in enumerate(zip(steps, centers)):
        o.append(f'<text x="{cx}" y="20" text-anchor="middle" font-size="13" font-weight="600" fill="{GREY}">{i + 1}</text>')
        o.append(f'<rect x="{cx - BW / 2}" y="{cy - BH / 2}" width="{BW}" height="{BH}" rx="8" fill="{colour}"/>')
        o.append(f'<text x="{cx}" y="{cy - 3}" text-anchor="middle" font-size="13" font-weight="600" fill="#ffffff">{text[0]}</text>')
        o.append(f'<text x="{cx}" y="{cy + 14}" text-anchor="middle" font-size="13" font-weight="600" fill="#ffffff">{text[1]}</text>')
    for index, label in (labels or {}).items():
        cx, cy = centers[index]
        o.append(f'<text x="{cx + BW / 2 + 8}" y="{cy - BH / 2 + 4}" font-size="12" font-weight="600" fill="{GREY}">{label}</text>')
    ly, x = 314, 16
    for colour, label in legend:
        o.append(f'<rect x="{x}" y="{ly - 11}" width="15" height="15" rx="3" fill="{colour}"/>')
        o.append(f'<text x="{x + 22}" y="{ly + 1}" font-size="13" fill="{GREY}">{label}</text>')
        x += 22 + len(label) * 7.4 + 26
    if footer:
        o.append(f'<text x="16" y="{ly + 30}" font-size="13" fill="{GREY}">{footer}</text>')
    o.append("</svg>")
    return "\n".join(o) + "\n"


CONNECTED_SVG = "connected-domain-transfer.svg"


def connected_svg() -> str:
    return svg(
        "Transferring a connected domain to OpusDNS",
        CONNECTED_ALT,
        LANES,
        [("op", AMBER, ["Your", "request"]), ("reg", BLUE, ["Check", "statuses"]), ("reg", BLUE, ["Remove", "the lock"]),
         ("reg", BLUE, ["Get the", "auth code"]), ("ry", BLUE, ["Request", "transfer"]), ("reg", BLUE, ["Approve", "transfer"]),
         ("ry", TEAL, ["Transfer", "the domain"]), ("op", BLUE, ["In your", "account"])],
        [(BLUE, "OpusDNS"), (AMBER, "You"), (TEAL, "The registry")],
        CONNECTED_FOOTER)


def main(images: Path) -> None:
    (images / CONNECTED_SVG).write_text(connected_svg(), encoding="utf-8")


if __name__ == "__main__":
    main(Path(sys.argv[1]))
