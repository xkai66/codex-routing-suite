$ErrorActionPreference = "Stop"

$Repo = "https://github.com/xkai66/codex-routing-suite"
$RawBase = "https://raw.githubusercontent.com/xkai66/codex-routing-suite/main"

$SkillRoot = if ($env:CODEX_HOME) {
  Join-Path $env:CODEX_HOME "skills"
} else {
  Join-Path $env:USERPROFILE ".codex\skills"
}

$Dest = Join-Path $SkillRoot "codex-routing-suite"
New-Item -ItemType Directory -Force -Path $Dest | Out-Null

$LocalSkill = Join-Path $PSScriptRoot "SKILL.md"
$LocalRef = Join-Path $PSScriptRoot "reference.md"

if ((Test-Path $LocalSkill) -and (Test-Path $LocalRef)) {
  Copy-Item $LocalSkill -Destination $Dest -Force
  Copy-Item $LocalRef -Destination $Dest -Force
  Write-Host "Installed from local repo: $Dest"
} else {
  Invoke-WebRequest -UseBasicParsing "$RawBase/SKILL.md" -OutFile (Join-Path $Dest "SKILL.md")
  Invoke-WebRequest -UseBasicParsing "$RawBase/reference.md" -OutFile (Join-Path $Dest "reference.md")
  Write-Host "Installed from GitHub: $Dest"
}

Write-Host ""
Write-Host "Done. Start a new Codex session and mention @codex-routing-suite."
Write-Host "Repo: $Repo"
