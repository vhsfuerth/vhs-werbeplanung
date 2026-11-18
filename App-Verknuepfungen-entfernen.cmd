@echo off
rem vhs Fuerth - Werbeplanung: entfernt die App-Verknuepfungen wieder.
rem Autor: Tobias Goetz - Version 0.5 - Lizenz: MIT
powershell -NoProfile -ExecutionPolicy Bypass -Command "$f='%~f0'; iex ((Get-Content -LiteralPath $f -Raw -Encoding UTF8) -split ('#PS'+'-START#'),2)[1]"
echo.
pause
exit /b
#PS-START#
$ErrorActionPreference = 'Stop'
$shell = New-Object -ComObject WScript.Shell
$namen = 'Werbeanfragen (vhs).lnk', 'Marketing-Planung (vhs).lnk'
# Desktop, Startmenue und an die Taskleiste angeheftete Verknuepfungen
$orte = @(
  [Environment]::GetFolderPath('Desktop'),
  [Environment]::GetFolderPath('Programs'),
  (Join-Path $env:APPDATA 'Microsoft\Internet Explorer\Quick Launch\User Pinned\TaskBar')
)
$gefunden = 0
foreach ($ort in $orte) {
  foreach ($name in $namen) {
    $pfad = Join-Path $ort $name
    if (-not (Test-Path -LiteralPath $pfad)) { continue }
    # Sicherheitspruefung: nur Verknuepfungen loeschen, die wirklich auf die Werbeplanung zeigen
    $arg = $shell.CreateShortcut($pfad).Arguments
    if ($arg -notmatch '--app=.*(Werbeanfragen|Marketing-Planung)\.html') {
      Write-Host ('Uebersprungen (zeigt nicht auf die Werbeplanung): ' + $pfad) -ForegroundColor Yellow
      continue
    }
    Remove-Item -LiteralPath $pfad -Force
    Write-Host ('Entfernt: ' + $pfad) -ForegroundColor Green
    $gefunden++
  }
}
# Lokal abgelegte Symbole entfernen
$iconDir = Join-Path $env:LOCALAPPDATA 'vhs-Werbeplanung'
if (Test-Path -LiteralPath $iconDir) { Remove-Item -LiteralPath $iconDir -Recurse -Force; Write-Host ('Entfernt: ' + $iconDir) -ForegroundColor Green }
Write-Host ''
if ($gefunden -eq 0) { Write-Host 'Keine Verknuepfungen der Werbeplanung gefunden.' }
else { Write-Host ('Fertig: ' + $gefunden + ' Verknuepfung(en) entfernt. Daten und Programmdateien bleiben unveraendert.') }
Write-Host 'Hinweis: Ein angeheftetes Taskleisten-Symbol verschwindet ggf. erst nach Abmelden/Neustart.'
