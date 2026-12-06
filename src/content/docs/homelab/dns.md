---
title: Public and local DNS
description: Use separate names for public and private resources.
---

Use Cloudflare Tunnel for the public documentation hostname. Run a separate local resolver for private names in `home.arpa`.

Test on one client before changing DHCP, and keep the previous DNS configuration ready as a rollback.
