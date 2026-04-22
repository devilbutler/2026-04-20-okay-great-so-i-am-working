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
    throw "Dependencies are missing. Run 'pnpm install' or 'npm install' first."
  }

  & $nodeExe ".\node_modules\vite\bin\vite.js" --host 127.0.0.1 --port 4173
} finally {
  Pop-Location
}
