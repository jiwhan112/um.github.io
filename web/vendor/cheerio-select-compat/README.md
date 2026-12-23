# Atlas Note Cheerio selector compatibility

Based on the ESM distribution of `cheerio-select@2.1.0` (BSD-2-Clause; LICENSE retained). December 23, 2026: the upstream dependency graph was flagged by npm audit for vulnerable css-what/domutils/parse5 versions. Cheerio 1.2.0 expects the older selector API. This adapter uses the patched css-select 7 / css-what 8.1 / domutils 4.1 / domhandler 6 APIs, keeping the original positional selector implementation.

Changes: use css-select's _compileUnsafe for pre-parsed selectors, import isTag from domhandler (no longer re-exported by domutils), remove obsolete pseudo-registry reexports (custom pseudos are configured in Options). Remove source-map references to files not included. The module requires the project's existing Node 22.12+ baseline (ESM including require(ESM)). Keep dependency versions pinned until official Cheerio releases support these patched packages; remove adapter then. No audit/test exemptions.
