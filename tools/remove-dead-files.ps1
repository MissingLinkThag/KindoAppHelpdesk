# Run once from the repo root (PowerShell):  ./tools/remove-dead-files.ps1
# Removes files the redesigned Help Center no longer uses. Nothing links to them.
# In a git clone, `git rm` the same paths instead so the deletions are committed.
$dead = @(
  'compliance-setup/compliance.html',          # duplicate of compliance-setup/index.html
  'docs',                                      # outdated copy of mentor-setup
  'HR Walkthrough', 'Legal Wlakthrough', 'Mentor Walkthrough', 'Waldo Walkthrough', 'KindoChange walkthrough',  # unused screenshots
  'Training session with Coach (2).pdf'        # 18 MB, unlinked
)
foreach ($p in $dead) {
  if (Test-Path -LiteralPath $p) { Remove-Item -LiteralPath $p -Recurse -Force; Write-Host "removed $p" }
  else { Write-Host "already gone: $p" }
}
