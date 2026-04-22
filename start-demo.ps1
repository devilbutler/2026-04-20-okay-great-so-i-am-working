$ErrorActionPreference = "Stop"

$repoRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$bundledNode = Join-Path $env:USERPROFILE ".cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe"
$nodeExe = $null

if (Test-Path $bundledNode) {
  $nodeExe = $bundledNode
} else {
  $nodeCommand = Get-Command node -ErrorAction SilentlyContinue
  if ($nodeCommand) {
    $nodeExe = $nodeCommand.Source
  }
}

if (-not $nodeExe) {
  throw "Node.js was not found. Install Node.js or run this from the Codex desktop environment."
}

Push-Location $repoRoot
try {
  if (-not (Test-Path ".\node_modules")) {
    throw @"
Dependencies are missing in this workspace.

Expected folder:
$repoRoot

This project normally includes node_modules already. If another thread says they are missing,
it is probably attached to the wrong folder or a different copy of the repo.
"@
  }

  if (-not (Test-Path ".\node_modules\vite\bin\vite.js")) {
    throw @"
Vite was not found in node_modules for this workspace.

Expected file:
$repoRoot\node_modules\vite\bin\vite.js

This usually means the thread is attached to the wrong project copy.
"@
  }

  Write-Host ""
Write-Host "Lumo Vite app starting..." -ForegroundColor Cyan
  Write-Host "Project: $repoRoot" -ForegroundColor DarkGray
  Write-Host "URL: http://127.0.0.1:4173" -ForegroundColor Green
  Write-Host "Press Ctrl+C to stop the dev server." -ForegroundColor DarkGray
  Write-Host ""

  & $nodeExe ".\node_modules\vite\bin\vite.js" --host 127.0.0.1 --port 4173
} finally {
  Pop-Location
}
