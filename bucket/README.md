# Scoop bucket

This directory is a Scoop bucket, so the repository can be added directly:

```
scoop bucket add fresh https://github.com/S42yt/FreSH
scoop install fresh            # the installer, registers FreSH as a shell
scoop install fresh-portable   # the single executable, nothing registered
```

Each stable release stamps new manifests here and opens a pull request with
them; Scoop sees the version once that is merged.

Scoop verifies the hash itself, so there is no SmartScreen prompt. See
[verifying a download](../docs/verifying.md).
