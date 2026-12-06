---
title: Public and local DNS
description: Use a public hostname for docs and local names for private services.
---

Public and private names serve different audiences. The public docs hostname points to a dedicated [Cloudflare Tunnel](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/). Private service names belong in [home.arpa](https://www.rfc-editor.org/rfc/rfc8375.html) and resolve through a local DNS server.

## Test before changing the network

1. Query the local resolver directly from one client. Check a known private name, an ordinary public name, and a nonexistent private name.
2. Open the service using the private name. If it uses HTTPS, the certificate needs to cover that name too. A successful DNS lookup doesn’t guarantee the browser will trust the connection.
3. From outside the LAN, open the public docs and confirm the tunnel doesn’t serve private routes.
4. Keep the previous resolver settings handy. Roll back the pilot if name resolution or access to a critical service gets worse.

The local resolver here was set up as an opt-in pilot. It didn’t change the network’s default DHCP settings.
