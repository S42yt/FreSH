# winget manifests

Two packages, one directory per version, in the layout
[microsoft/winget-pkgs](https://github.com/microsoft/winget-pkgs) expects:

| Package | What it installs |
| --- | --- |
| `S42yt.FreSH` | the installer, which registers FreSH as a shell |
| `S42yt.FreSH.Portable` | the single executable, nothing registered |

## Installing from here

Both packages are in Microsoft's community index, so `winget install
S42yt.FreSH` works. To install a version from a clone before it reaches the
index:

```powershell
winget install --manifest manifests\S42yt.FreSH\26.12.0
winget install --manifest manifests\S42yt.FreSH.Portable\26.12.0
```

Check a manifest before submitting it:

```powershell
winget validate --manifest manifests\S42yt.FreSH\26.12.0
```

## Getting into the community index

Every version needs a pull request against `microsoft/winget-pkgs`, one per
package. `tools/winget-submit.sh <version>` opens both:

```sh
bash tools/winget-submit.sh 26.12.0
```

The release workflow runs it on a stable tag if the `WINGET_TOKEN` secret is
set, a classic GitHub token with the `public_repo` scope.

A package whose first "New package" pull request is still open is skipped
rather than submitted twice.
