@echo off
rem vhs Fuerth - Werbeplanung: legt App-Verknuepfungen auf dem Desktop an.
rem Autor: Tobias Goetz - Version 0.5 - Lizenz: MIT
powershell -NoProfile -ExecutionPolicy Bypass -Command "$f='%~f0'; iex ((Get-Content -LiteralPath $f -Raw -Encoding UTF8) -split ('#PS'+'-START#'),2)[1]"
echo.
pause
exit /b
#PS-START#
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $f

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

$desktop = [Environment]::GetFolderPath('Desktop')
# Symbole lokal ablegen: Windows zeigt Symbole vom Netzlaufwerk oft nicht an
# (langsames/getrenntes Laufwerk, Sicherheitszone) - lokal sind sie immer da.
$iconDir = Join-Path $env:LOCALAPPDATA 'vhs-Werbeplanung'
New-Item -ItemType Directory -Force -Path $iconDir | Out-Null
$shell = New-Object -ComObject WScript.Shell
$apps = @(
  @{ Name = 'Werbeanfragen (vhs)';     Datei = 'Werbeanfragen.html';     Icon = 'anfragen.ico'; Text = 'Werbeanfragen der Fachbereiche' },
  @{ Name = 'Marketing-Planung (vhs)'; Datei = 'Marketing-Planung.html'; Icon = 'planung.ico';  Text = 'Werbeplanung für das Marketing' }
)
foreach ($a in $apps) {
  $html = Join-Path $root $a.Datei
  if (-not (Test-Path $html)) { continue }
  $url = ([Uri]$html).AbsoluteUri
  $lnk = $shell.CreateShortcut((Join-Path $desktop ($a.Name + '.lnk')))
  $lnk.TargetPath = $browser
  $lnk.Arguments = "--app=`"$url`""
  $icon = Join-Path $iconDir $a.Icon
  Copy-Item -LiteralPath (Join-Path $root ('app\icons\' + $a.Icon)) -Destination $icon -Force
  $lnk.IconLocation = $icon + ',0'
  $lnk.WorkingDirectory = $root
  $lnk.Description = $a.Text
  $lnk.Save()
  Write-Host ('Angelegt: ' + $a.Name) -ForegroundColor Green
}
Write-Host ''
Write-Host 'Fertig. Tipp: Verknuepfung per Rechtsklick -> "An Taskleiste anheften".'
