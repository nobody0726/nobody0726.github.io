# Architecture atlas

This gallery contains 16 Archify 3.3.2 architecture diagrams, generated from the pinned commits in `specs/*.json`. Each diagram is a standalone HTML artifact under `diagrams/`. Four source repositories are private; the owner approved publication of their architecture diagrams. Their source references use `local-only` links.

To regenerate one diagram, clone its repository at the pinned `meta.repository.revision`, then run:

```sh
node path/to/archify/bin/archify.mjs finalize architecture specs/REPO.json diagrams/REPO.html --repo-root path/to/REPO --quality showcase --json
```

The diagram is a scoped view, not an assertion that every documented plan has been implemented. `mygodis` currently has only a README, so its view has one node. Forks are labeled in the gallery.
