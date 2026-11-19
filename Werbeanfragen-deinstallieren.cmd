@echo off
rem vhs Fuerth - Werbeplanung: entfernt die Desktop-Verknuepfung fuer Werbeanfragen.
rem Autor: Tobias Goetz - Version 0.6.5 - Lizenz: MIT
powershell -NoProfile -ExecutionPolicy Bypass -Command "$f='%~f0'; iex ((Get-Content -LiteralPath $f -Raw -Encoding UTF8) -split ('#PS'+'-START#'),2)[1]"
echo.
pause
exit /b
#PS-START#
$ErrorActionPreference = 'Stop'
$shell = New-Object -ComObject WScript.Shell
$name = 'Werbeanfragen (vhs).lnk'
# Desktop, Startmenue und an die Taskleiste angeheftete Verknuepfung
$orte = @(
  [Environment]::GetFolderPath('Desktop'),
  [Environment]::GetFolderPath('Programs'),
  (Join-Path $env:APPDATA 'Microsoft\Internet Explorer\Quick Launch\User Pinned\TaskBar')
)
$gefunden = 0
foreach ($ort in $orte) {
  $pfad = Join-Path $ort $name
  if (-not (Test-Path -LiteralPath $pfad)) { continue }
  # Sicherheitspruefung: nur eine Verknuepfung loeschen, die wirklich auf dieses Tool zeigt
  if ($shell.CreateShortcut($pfad).Arguments -notmatch '--app=.*Werbeanfragen\.html') {
    Write-Host ('Uebersprungen (zeigt nicht auf Werbeanfragen.html): ' + $pfad) -ForegroundColor Yellow
    continue
  }
  Remove-Item -LiteralPath $pfad -Force
  Write-Host ('Entfernt: ' + $pfad) -ForegroundColor Green
  $gefunden++
}
# Lokal abgelegtes Symbol entfernen (den Ordner nur, wenn er danach leer ist)
$iconDir = Join-Path $env:LOCALAPPDATA 'vhs-Werbeplanung'
$icon = Join-Path $iconDir 'anfragen.ico'
if (Test-Path -LiteralPath $icon) { Remove-Item -LiteralPath $icon -Force }
if ((Test-Path -LiteralPath $iconDir) -and -not (Get-ChildItem -LiteralPath $iconDir -Force)) { Remove-Item -LiteralPath $iconDir -Force }
Write-Host ''
if ($gefunden -eq 0) { Write-Host 'Keine Verknuepfung fuer Werbeanfragen gefunden.' }
else { Write-Host ('Fertig: ' + $gefunden + ' Verknuepfung(en) entfernt. Daten und Programmdateien bleiben unveraendert.') }
Write-Host 'Hinweis: Ein angeheftetes Taskleisten-Symbol verschwindet ggf. erst nach Abmelden/Neustart.'
