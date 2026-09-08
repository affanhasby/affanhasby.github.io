# Run after editing quest-world-3d.js or updating vendor/three*.js.
$ErrorActionPreference = 'Stop'
Push-Location (Join-Path $PSScriptRoot '..')
try {
  & npm.cmd exec --yes --package=esbuild@0.25.10 -- esbuild quest-world-3d.js --bundle --format=iife --target=es2020 --minify --legal-comments=inline --outfile=quest-world.bundle.js
  if ($LASTEXITCODE -ne 0) { throw 'Could not build the 3D bundle.' }
} finally {
  Pop-Location
}
