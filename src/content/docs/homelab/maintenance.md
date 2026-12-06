---
title: Maintenance
description: Check system health before and after a homelab change.
---

Change one thing at a time. If an update breaks a service, you want to know which change did it and what state to go back to.

## Before you change anything

- Check for recent backups and know how to restore the service.
- Record the current version, resource use, and any alerts already firing. Leave enough disk space for the update to finish.
- Make sure you have a way back in that doesn’t depend on the service you’re changing.

## After the change

- Check that the service comes up and do one thing a real user depends on.
- Compare the health check and resource use to your baseline. Check that metrics and alerts are still arriving.
- Record the new version, the result, and anything you’d do differently. If the service is worse and you can’t explain why, use the rollback you prepared.

If disk space is the problem, start with disposable caches. Don’t treat snapshots, logs, or backups as safe to delete just because they’re large.
