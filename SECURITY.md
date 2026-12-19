# Security Policy

## Reporting a Vulnerability

Please **do not** open a public GitHub issue for security vulnerabilities.

Instead, report security findings privately to:
- **Email:** `[YOUR_SECURITY_EMAIL]`

Please include:
- A clear description of the issue and affected SDK version / surface
- Steps to reproduce (using test accounts only)
- Impact assessment and any suggested remediation

We aim to acknowledge reports promptly and keep you updated throughout investigation and resolution.

## Scope

In scope for this repository:
- `https://simiwallets.sincenetwork.com/sdk.js` integration behavior
- Documentation accuracy and example code
- Approval origin checks and relay encryption protocol behavior

Out of scope:
- Denial of service against third-party public RPC endpoints
- Phishing sites or unofficial wallet clones
- Social engineering attacks against users

## Core Security Guarantees

- Private keys and recovery phrases never leave the Simi Wallet window.
- Every sensitive request (connection, signature, transaction) requires explicit user approval via PIN or biometrics.
- Mobile SDK relay payloads are end-to-end encrypted with a one-time AES-GCM key carried only in the URL fragment.
