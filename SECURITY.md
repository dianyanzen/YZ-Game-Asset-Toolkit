# Security policy

No supported production release exists yet. Treat all experimental tooling as development-only.

Do not post credentials, exploitable sensitive details, private assets or personal data in public issues. Use GitHub private vulnerability reporting if enabled; otherwise contact the repository maintainer privately via their GitHub profile before sharing details.

Process untrusted model files, Blender scripts and archives in isolated, least-privilege environments. Avoid executing embedded scripts or arbitrary plugins. Validate paths, limit input sizes and resource use, and keep dependencies pinned and reviewed.

Before publication: review secret scans, dependency audit, input handling, third-party licenses and all committed artifacts. Never claim a security review passed without evidence.
