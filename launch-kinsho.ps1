$ErrorActionPreference = "Stop"

$repoRoot = Split-Path -Parent $MyInvocation.MyCommand.Path

Push-Location $repoRoot
try {
  & ".\start-demo.ps1"
} finally {
  Pop-Location
}
