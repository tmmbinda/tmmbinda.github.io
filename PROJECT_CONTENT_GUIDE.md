# Project content guide

## Add a case study

1. Copy a representative HTML file from `projects/` and give it a descriptive kebab-case filename.
2. Update its title, meta description, Open Graph title and description, and main heading. Keep the relative stylesheet and script links.
3. Start with the challenge and scope. Describe your role, architecture, implementation, troubleshooting, safeguards, validation, outcome, and lessons. Clearly identify team deliverables and your individual contribution.
4. Use technology badges only for technologies involved. For lab work, label it as a lab. Keep planned projects in drafts outside the published portfolio.
5. Add the card to the correct homepage category and update the previous and next links on adjacent case studies. Confirm the entire card opens the right page and the link is usable with the keyboard.

## Evidence and diagrams

Use approved implementation material and distinguish an illustrative reconstruction from a documented architecture. Remove customer data, credentials, internal hostnames and addresses, precise banking topology, vendor arrangements, and private configuration values. Use a conceptual numbered flow if accurate deployment evidence is unavailable. For statistics, record the source and timeframe before publishing them.

For certifications, link the tile to a public badge or holder-specific verification URL after confirming its current status. Use the issuer verification portal if only the general verifier is available, and label the individual status appropriately.

## Local review

Use a local static HTTP server to check links and downloads before publishing. Review the layout at the widest and narrowest supported widths, test the menu and project links with the keyboard, and check that page titles and descriptions are unique. Verify that drafts, backups, and QA screenshots are excluded from public deployment.

## Phase 2 draft template

Keep new lab plans in this document until there is implementation evidence. For each lab record the objective, environment, topology, assumptions, implementation, troubleshooting, validation, safeguards, results, and evidence. Use the numbered relationship legend and a text transcript for diagrams. Label simulation and production evidence separately.

| Draft | Planned work | Evidence to capture |
|---|---|---|
| Enterprise Windows Server Infrastructure | AD DS, DNS, DHCP, Group Policy, file services and recovery | Identity flow, GPO test, DNS/DHCP checks, and backup restore result |
| Microsoft Azure Infrastructure Administration | VMs, virtual networks, NSGs, storage, Azure Monitor, RBAC, Entra and backup | Sanitized topology, access validation, and restore test |
| Advanced Cisco Enterprise Networking | Multi-area OSPF, BGP, redistribution, VLANs, STP, EtherChannel and redundancy | Lab routing table excerpts, failover timing, and troubleshooting record |
| Ansible Network Automation | Inventory, playbooks, validation, backup and reporting | Dry-run or lab play output, idempotence check, and compliance report |
| Microsoft Intune Endpoint Management | Enrollment, configuration, compliance, app deployment and Entra integration | Lab enrollment, policy conflict resolution, and compliance evidence |

Network automation demos should always have a local, safe-to-run mock option. Use the example guide in `automation-demo/` and keep authorized lab inventories and backups out of Git.
