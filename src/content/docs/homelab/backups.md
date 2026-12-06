---
title: Backups and recovery
description: Practice restoring a guest before you need to recover one.
---

A green backup job tells you a copy was written. A restore drill tells you whether you can use it.

## Run an isolated restore drill

1. Pick a recent backup of a representative guest. Record its date and what you expect to find in it.
2. Restore to a new guest ID on isolated storage and networking. Don’t overwrite the original or let the restored guest start production jobs.
3. Boot the copy. Check that the service starts, the expected data is there, and a normal read or health check works.
4. Record how long it took, what failed, and what you needed that wasn’t in the backup. Remove the test guest only after recording the result.

## Keep the offsite path separate

Store an encrypted copy offsite and keep the recovery credentials separately. If the original host is gone, you need both the data and the means to decrypt it. Test the offsite recovery independently; a local restore doesn’t prove the offsite path works.

**Status in this lab:** An isolated guest restore from a local backup passed. A full recovery from the R2 copy hasn’t been verified yet.
