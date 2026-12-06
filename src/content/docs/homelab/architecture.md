---
title: Architecture
description: Separate public publishing from private administration.
---

Proxmox VE runs the lab workloads. Prometheus and Grafana track health, and Wazuh adds host security monitoring.

Keep these administrative tools on the private network. Publish a dedicated static site instead of exposing a dashboard. Keep passwords, private network details, and operational recovery notes out of the public repository.
