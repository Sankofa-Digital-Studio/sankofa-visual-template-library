# Security Policy

## Supported Branches

| Branch / Version | Supported |
| --- | :---: |
| `main` | :white_check_mark: |
| `preview` | Release candidate; not a production supported release |
| `dev` | Integration testing only |
| `< 1.0.0` | :x: |

## Reporting a Vulnerability

If you discover a security vulnerability, XSS/injection flaw, CSP bypass, or unsafe dependency in the Sankofa Visual Template Library:

1. **Do not open a public GitHub issue.**
2. Report privately via GitHub Security Advisories or email **security@sankofadigital.co.za**.
3. Include affected files/components, reproduction steps, and potential downstream impact.

### Response SLA
- **Initial Acknowledgement**: Within 24 hours.
- **Triage & Assessment**: Within 72 hours.
- **Remediation**: Patched on `dev`, verified on `preview`, then promoted with an owner-approved annotated tag on `main` and release notes for downstream consumers. Do not publish credentials or exploit details.
