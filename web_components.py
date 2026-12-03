"""
WebParts Lab — Python Launcher & Component Study Helper
======================================================
Beginner-friendly Python script (standard library only, no extra packages needed).

Usage examples:
  python web_components.py                 # Start local web server & open in browser
  python web_components.py --port 8080     # Use a custom port
  python web_components.py --no-browser    # Start server without opening browser
  python web_components.py --list          # Print all components and style variants
  python web_components.py --export navbar # Export a standalone HTML file to study
"""

from __future__ import annotations

import argparse
import functools
import http.server
import pathlib
import re
import socket
import threading
import webbrowser
from dataclasses import dataclass, field

BASE_DIR = pathlib.Path(__file__).resolve().parent

DEFAULT_THEME_CSS = """/* Design tokens used by WebParts Lab components */
:root {
  --accent: #4f46e5;
  --accent-hover: #4338ca;
  --accent-soft: rgba(79, 70, 229, 0.11);
  --accent-text: #ffffff;
  --bg: #f8fafc;
  --surface: #ffffff;
  --surface-2: #f1f5f9;
  --text: #0f172a;
  --text-muted: #64748b;
  --border-color: #e2e8f0;
  --border-width: 1px;
  --radius: 12px;
  --font-size: 16px;
  --space: 1;
  --shadow: 0 4px 14px rgba(15, 23, 42, 0.08);
}"""


@dataclass
class ComponentVariant:
    """Represents one visual style variation of a UI component."""

    name: str
    note: str
    html: str
    css: str
    js: str = ""


@dataclass
class ComponentEntry:
    """Represents one website component in the WebParts Lab catalog."""

    id: str
    title: str
    category: str
    difficulty: str
    tagline: str
    variants: list[ComponentVariant] = field(default_factory=list)


def _extract_js_string(text: str, key: str, start_pos: int) -> tuple[str, int]:
    """Read a backtick (`...`) or single-quoted ('...') JS property value."""
    pattern = re.compile(rf"\b{key}:\s*(`|')")
    match = pattern.search(text, start_pos)
    if not match:
        return "", start_pos

    quote = match.group(1)
    idx = match.end()
    chars: list[str] = []

    while idx < len(text):
        ch = text[idx]
        if ch == "\\" and idx + 1 < len(text):
            nxt = text[idx + 1]
            if nxt == "n":
                chars.append("\n")
            else:
                chars.append(nxt)
            idx += 2
            continue
        if ch == quote:
            return "".join(chars), idx + 1
        chars.append(ch)
        idx += 1

    return "".join(chars), idx


def load_catalog(base_dir: pathlib.Path = BASE_DIR) -> list[ComponentEntry]:
    """Parse component definitions from js/data-components-*.js files."""
    catalog: list[ComponentEntry] = []
    data_files = sorted((base_dir / "js").glob("data-components-*.js"))

    id_pattern = re.compile(r"^\s{4}id:\s*'([^']+)'", re.MULTILINE)
    variant_pattern = re.compile(r"^\s{8}name:\s*'([^']+)'", re.MULTILINE)

    for file_path in data_files:
        text = file_path.read_text(encoding="utf-8")
        id_matches = list(id_pattern.finditer(text))

        for i, match in enumerate(id_matches):
            block_start = match.start()
            block_end = id_matches[i + 1].start() if i + 1 < len(id_matches) else len(text)
            block = text[block_start:block_end]

            comp_id = match.group(1)
            title, _ = _extract_js_string(block, "title", 0)
            category, _ = _extract_js_string(block, "category", 0)
            difficulty, _ = _extract_js_string(block, "difficulty", 0)
            tagline, _ = _extract_js_string(block, "tagline", 0)

            variants: list[ComponentVariant] = []
            var_matches = list(variant_pattern.finditer(block))
            for j, v_match in enumerate(var_matches):
                v_start = v_match.start()
                v_end = var_matches[j + 1].start() if j + 1 < len(var_matches) else len(block)
                v_block = block[v_start:v_end]

                v_name = v_match.group(1)
                v_note, pos = _extract_js_string(v_block, "note", 0)
                v_html, pos = _extract_js_string(v_block, "html", pos)
                v_css, pos = _extract_js_string(v_block, "css", pos)
                v_js, _ = _extract_js_string(v_block, "js", pos)
                variants.append(
                    ComponentVariant(
                        name=v_name,
                        note=v_note,
                        html=v_html,
                        css=v_css,
                        js=v_js,
                    )
                )

            catalog.append(
                ComponentEntry(
                    id=comp_id,
                    title=title,
                    category=category,
                    difficulty=difficulty,
                    tagline=tagline,
                    variants=variants,
                )
            )

    catalog.sort(key=lambda comp: comp.title.lower())
    return catalog


def list_components(catalog: list[ComponentEntry]) -> None:
    """Print a formatted table of all components and their style variations."""
    total_styles = sum(len(c.variants) for c in catalog)
    print(f"WebParts Lab Catalog ({len(catalog)} components, {total_styles} styles)\n")
    for comp in catalog:
        styles = ", ".join(v.name for v in comp.variants)
        print(f"- {comp.id:<12} | {comp.title:<26} | {comp.category:<12} | Styles: {styles}")


def build_standalone_html(comp: ComponentEntry, style_index: int = 0) -> str:
    """Build a complete, self-contained HTML file for one component style."""
    if style_index < 0 or style_index >= len(comp.variants):
        raise ValueError(f"Style index {style_index} out of range for '{comp.id}'.")

    variant = comp.variants[style_index]
    script_section = f"\n  <script>\n{variant.js}\n  </script>" if variant.js.strip() else ""

    return f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>{comp.title} — {variant.name}</title>
  <style>
{DEFAULT_THEME_CSS}

*, *::before, *::after {{ box-sizing: border-box; }}
html {{ font-size: var(--font-size); }}
body {{
  margin: 0;
  padding: 24px;
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
  background: var(--bg);
  color: var(--text);
  line-height: 1.5;
}}

{variant.css}
  </style>
</head>
<body>
{variant.html}{script_section}
</body>
</html>
"""


def export_component(
    catalog: list[ComponentEntry],
    component_id: str,
    style_index: int = 0,
    output_path: str | None = None,
) -> pathlib.Path:
    """Export one component style to a standalone HTML file."""
    match = next((c for c in catalog if c.id == component_id), None)
    if match is None:
        available = ", ".join(c.id for c in catalog)
        raise SystemExit(f"Component '{component_id}' not found. Available: {available}")

    html_content = build_standalone_html(match, style_index=style_index)
    target = pathlib.Path(output_path) if output_path else BASE_DIR / f"{match.id}_demo.html"
    target.write_text(html_content, encoding="utf-8")
    return target


def find_open_port(preferred_port: int) -> int:
    """Return preferred_port if free, otherwise pick the next available local port."""
    port = preferred_port
    while port < preferred_port + 50:
        with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as sock:
            if sock.connect_ex(("127.0.0.1", port)) != 0:
                return port
        port += 1
    return 0


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    """Serve static site files cleanly without noisy request stacktraces."""

    def log_message(self, format: str, *args: object) -> None:
        return


def serve_website(port: int = 8000, open_browser: bool = True) -> None:
    """Start the local WebParts Lab HTTP server."""
    if not (BASE_DIR / "index.html").exists():
        raise SystemExit(f"Could not find index.html in {BASE_DIR}")

    chosen_port = find_open_port(port)
    handler = functools.partial(QuietHandler, directory=str(BASE_DIR))

    with http.server.ThreadingHTTPServer(("127.0.0.1", chosen_port), handler) as server:
        url = f"http://127.0.0.1:{server.server_address[1]}/"
        print("WebParts Lab is running!")
        print(f"Open in your browser: {url}")
        print("Press Ctrl+C to stop the server.\n")

        if open_browser:
            threading.Timer(0.4, lambda: webbrowser.open(url)).start()

        try:
            server.serve_forever()
        except KeyboardInterrupt:
            print("\nServer stopped.")


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Run WebParts Lab locally or inspect/export components."
    )
    parser.add_argument(
        "--port",
        type=int,
        default=8000,
        help="Port for the local server (default: 8000)",
    )
    parser.add_argument(
        "--no-browser",
        action="store_true",
        help="Do not automatically open the browser",
    )
    parser.add_argument(
        "--list",
        action="store_true",
        help="List all components and styles in the terminal",
    )
    parser.add_argument(
        "--export",
        metavar="COMPONENT_ID",
        help="Export a standalone HTML demo file for a component (e.g. navbar)",
    )
    parser.add_argument(
        "--style",
        type=int,
        default=0,
        help="0-based style index to use with --export (default: 0)",
    )
    parser.add_argument(
        "--output",
        metavar="FILE",
        help="Output filename when using --export",
    )
    return parser.parse_args()


def main() -> None:
    args = parse_args()

    if args.list:
        list_components(load_catalog())
        return

    if args.export:
        out_file = export_component(
            load_catalog(),
            component_id=args.export,
            style_index=args.style,
            output_path=args.output,
        )
        print(f"Exported standalone demo to: {out_file}")
        return

    serve_website(port=args.port, open_browser=not args.no_browser)


if __name__ == "__main__":
    main()
