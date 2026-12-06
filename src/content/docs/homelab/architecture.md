---
title: Architecture
description: Decide what belongs on the public web and what belongs on the private network.
---

The public site has one job: serve documentation. It doesn’t need access to Proxmox, the metrics dashboards, or the backup datastore.

| Layer | What it does | Where it belongs |
| --- | --- | --- |
| Public publishing | Starlight turns Markdown into a static site served through Cloudflare Tunnel. | Public site only |
| Virtualization | Proxmox runs workloads and manages guests. | Private management network |
| Monitoring and security | Prometheus collects metrics, Grafana makes them readable, and Wazuh monitors host security. | Private services and authenticated dashboards |
| Recovery | Proxmox Backup Server keeps guest backups. An encrypted offsite copy adds another recovery path. | Restricted backup storage |

## Before adding a service

1. Decide whether the service needs a public audience at all. Start private if it doesn’t.
2. If you publish it, give it a dedicated origin. Don’t route the public hostname to an admin dashboard or a directory of private files.
3. Check the public URL from outside the LAN. The page you meant to share should load; private routes should not.
4. Document who owns the service, how it’s backed up, and how to reach it when DNS is down. Keep those details in the private runbook.

Next: [Separate public and local DNS](/homelab/dns/).
