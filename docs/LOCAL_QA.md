# Manual local QA (no hosted Actions required)

Run the committed candidate on a trusted Windows/Linux/macOS QA computer with Git, Node and Python plus the reviewed Pillow dependency. Do not run untrusted external pull requests on a shared machine. The worker is a manual alternative for core verification; it does not override branch protection or represent a hosted GitHub Actions run.

```text
python scripts/qa_gate.py --output ../yz-qa-evidence-unique
```

Choose a new output directory outside the checkout. The command refuses a dirty source tree, records the exact SHA and runtime versions, executes the actual Node and Python suites, installer parity, portable packaging and archive checksums. The report separates core QA from unverified release gates and explicitly records whether the installed Pillow version matches requirements. Review raw logs before sharing; never publish secrets or host/private paths.

Run the same command on each available supported OS using the pinned dependencies. Separately perform Rust, full browser/device, native engine, security and human visual/novice review gates where applicable. A skipped test and a missing platform remain unverified. The local report is evidence, not an external CI verdict. Treat any failed core check as a blocker and resolve it before promotion. GitHub Actions can remain unavailable while local development continues; changes to public branch protection or replacement required checks need owner approval and independent validation.
