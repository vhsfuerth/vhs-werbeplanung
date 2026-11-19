@echo off
rem vhs Fuerth - Werbeplanung: legt die Desktop-Verknuepfung fuer Marketing-Planung an.
rem Autor: Tobias Goetz - Version 0.6.5 - Lizenz: MIT
powershell -NoProfile -ExecutionPolicy Bypass -Command "$f='%~f0'; iex ((Get-Content -LiteralPath $f -Raw -Encoding UTF8) -split ('#PS'+'-START#'),2)[1]"
echo.
pause
exit /b
#PS-START#
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $f
$app = @{ Name = 'Marketing-Planung (vhs)'; Datei = 'Marketing-Planung.html'; Icon = 'planung.ico'; Text = 'Werbeplanung für das Marketing' }
$html = Join-Path $root $app.Datei
if (-not (Test-Path -LiteralPath $html)) { Write-Host ($app.Datei + ' nicht gefunden. Das Skript muss im Ordner der Werbeplanung liegen.') -ForegroundColor Red; return }

# Chrome suchen (Edge als Ersatz – beide unterstützen den Ordnerzugriff)
$browser = $null
foreach ($exe in 'chrome.exe', 'msedge.exe') {
  foreach ($hive in 'HKCU:', 'HKLM:') {
    $key = "$hive\SOFTWARE\Microsoft\Windows\CurrentVersion\App Paths\$exe"
    if (-not $browser -and (Test-Path $key)) {
      $p = (Get-ItemProperty $key).'(default)'
      if ($p -and (Test-Path $p)) { $browser = $p }
    }
  }
}
if (-not $browser) { Write-Host 'Weder Chrome noch Edge gefunden. Bitte Chrome installieren.' -ForegroundColor Red; return }

# Symbol lokal ablegen: Windows zeigt Symbole vom Netzlaufwerk oft nicht an
# (langsames/getrenntes Laufwerk, Sicherheitszone) - lokal ist es immer da.
$iconDir = Join-Path $env:LOCALAPPDATA 'vhs-Werbeplanung'
New-Item -ItemType Directory -Force -Path $iconDir | Out-Null
$icon = Join-Path $iconDir $app.Icon
Copy-Item -LiteralPath (Join-Path $root ('app\icons\' + $app.Icon)) -Destination $icon -Force

$shell = New-Object -ComObject WScript.Shell
$lnk = $shell.CreateShortcut((Join-Path ([Environment]::GetFolderPath('Desktop')) ($app.Name + '.lnk')))
$lnk.TargetPath = $browser
$lnk.Arguments = "--app=`"$(([Uri]$html).AbsoluteUri)`""
$lnk.IconLocation = $icon + ',0'
$lnk.WorkingDirectory = $root
$lnk.Description = $app.Text
$lnk.Save()
Write-Host ('Angelegt: ' + $app.Name) -ForegroundColor Green
Write-Host ''
Write-Host 'Fertig. Tipp: Verknuepfung per Rechtsklick -> "An Taskleiste anheften".'
