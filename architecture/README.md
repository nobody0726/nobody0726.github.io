# Architecture atlas

This public gallery has six selected repositories, each with Chinese and English Archify 3.3.2 diagrams. Ten of the source repositories are intentionally omitted from the portfolio as requested; the remaining set includes one private repository whose architecture diagram may be public.

Specs are in `specs/` and `../en/architecture/specs/`. Each spec pins a 40-character repository commit and source references. Regenerate a diagram from a checkout at that commit with:

```sh
node path/to/archify/bin/archify.mjs finalize architecture specs/REPO.json diagrams/REPO.html --repo-root path/to/REPO --quality showcase --json
```

After regeneration, run `python3 architecture/apply-time-theme.py` from the site root to restore the time-based theme bootstrap. The diagrams are scoped views of the pinned source, not an inventory of every module.
