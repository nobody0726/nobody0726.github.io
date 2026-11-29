"""Add the portfolio's time theme bootstrap to generated Archify HTML."""
from pathlib import Path

root = Path(__file__).resolve().parents[1]
marker = '  <script>\n    // Resolve the theme before first paint'
bootstrap = '  <script src="/theme.js"></script>\n'
for folder in (root / 'architecture/diagrams', root / 'en/architecture/diagrams'):
    for path in folder.glob('*.html'):
        html = path.read_text()
        if bootstrap in html:
            continue
        if marker not in html:
            raise ValueError(f'Archify bootstrap not found: {path}')
        path.write_text(html.replace(marker, bootstrap + marker, 1))
