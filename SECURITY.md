# Security & Data Integrity Policy

## Post-Quantum Cryptographic Dataset Verification (`ML-DSA-65` + `SHA3-256`)

Every dataset published by **HealthCoverCompare Australia** (`https://healthcovercompare.com.au`) is cryptographically hashed with **NIST FIPS 202 `SHA3-256`** and signed with **NIST FIPS 204 `ML-DSA-65`**.

- Live signed manifest (35 files): https://healthcovercompare.com.au/.well-known/pq-integrity.json
- Machine-readable security contact (`RFC 9116`): https://healthcovercompare.com.au/.well-known/security.txt

## Supported Versions

| Component | Version | Supported |
|---|---|---|
| Daily CC BY 3.0 AU Datasets (`open-data/`) | Rolling daily (`2:00 AM AEST`) | Yes |
| Stateless Remote MCP Server (`/api/mcp`) | `2025-06-18` JSON-RPC 2.0 | Yes |
| MIT Web Components (`widgets/aus-health-widgets.js`) | `1.x` | Yes |

## Reporting a Vulnerability or Data Discrepancy

Please report any security issue or statutory calculation discrepancy via a GitHub Security Advisory on `https://github.com/healthcovercompare/australian-health-insurance-open-data/security/advisories/new` or the contact listed in `https://healthcovercompare.com.au/.well-known/security.txt`.

- Target acknowledgement: within **48 hours**
- Target resolution for verified statutory or security bugs: within **7 days**
