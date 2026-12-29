# Veröffentlicht die App: holt Änderungen vom anderen PC, erhöht die Versionsnummer,
# speichert alles in Git und lädt es zu GitHub hoch. Danach wartet es, bis die neue Version online ist.
# Start: Doppelklick auf "Veröffentlichen.cmd"
param([string]$Nachricht = "", [switch]$OhnePause, [switch]$OhneTests)

$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot
$utf8 = New-Object System.Text.UTF8Encoding($false)
$adresse = "https://stefanreinhart.github.io/italienisch/"

function Ende([int]$code) {
  if (-not $OhnePause) { Write-Host ""; Read-Host "Fertig - Enter drücken zum Schließen" | Out-Null }
  exit $code
}
function Fehler([string]$text) {
  Write-Host ""
  Write-Host "FEHLER: $text" -ForegroundColor Red
  Ende 1
}
function GitOk { & git @args; if ($LASTEXITCODE -ne 0) { throw "git $($args -join ' ') ist fehlgeschlagen." } }

try {
  Write-Host "=== Italienisch-App veröffentlichen ===" -ForegroundColor Green

  # Anonyme GitHub-Adresse sicherstellen (wichtig auf einem neu eingerichteten PC)
  if ((git config --local user.email) -notlike "*noreply.github.com") {
    git config --local user.name "StefanReinhart"
    git config --local user.email "154806245+StefanReinhart@users.noreply.github.com"
  }

  Write-Host "1/5 Hole den neuesten Stand von GitHub (z. B. vom anderen PC) ..."
  GitOk pull --rebase --autostash --quiet

  if (-not (git status --porcelain)) {
    Write-Host ""
    Write-Host "Es gibt keine Änderungen - nichts zu veröffentlichen." -ForegroundColor Yellow
    Ende 0
  }
  Write-Host "    Geänderte Dateien:"
  git status --short | ForEach-Object { Write-Host "      $_" }

  Write-Host "2/5 Prüfe die Datendateien ..."
  # Kam beim Holen ein Konflikt heraus (z. B. neue Fragen aus der App während der Bearbeitung)? Dann NICHT hochladen.
  $konflikt = git diff --name-only --diff-filter=U
  if ($konflikt) { Fehler "Beim Holen von GitHub gab es einen Konflikt in: $konflikt`nBitte Claude Bescheid sagen - nichts wurde hochgeladen." }
  foreach ($datei in Get-ChildItem "*.js","*.html","*.css","data\*.js","data\*.json") {
    if ([IO.File]::ReadAllText($datei.FullName, $utf8) -match '(?m)^(<<<<<<<|>>>>>>>) ') { Fehler "In $($datei.Name) stehen Konfliktmarkierungen (<<<<<<<). Bitte Claude Bescheid sagen - nichts wurde hochgeladen." }
  }
  try { [IO.File]::ReadAllText("$PSScriptRoot\data\wuensche.json", $utf8) | ConvertFrom-Json | Out-Null } catch { Fehler "data\wuensche.json ist kein gültiges JSON." }
  foreach ($datei in Get-ChildItem "data\*.js") {
    $inhalt = [IO.File]::ReadAllText($datei.FullName, $utf8)
    $backticks = ([regex]::Matches($inhalt, '`')).Count
    if ($backticks % 2 -ne 0) { Fehler ("In $($datei.Name) fehlt ein Backtick " + '(`)' + " - ein Themenblock ist nicht richtig geschlossen.") }
    $ohneTexte = ($inhalt -replace '`[^`]*`', '') -replace '"(?:[^"\\]|\\.)*"', '' -replace '(?m)//.*$', ''
    foreach ($paar in @(@('{', '}'), @('[', ']'), @('(', ')'))) {
      $auf = ([regex]::Matches($ohneTexte, [regex]::Escape($paar[0]))).Count
      $zu  = ([regex]::Matches($ohneTexte, [regex]::Escape($paar[1]))).Count
      if ($auf -ne $zu) { Fehler "In $($datei.Name) passen die Klammern $($paar[0]) $($paar[1]) nicht zusammen ($auf öffnende, $zu schließende)." }
    }
  }

  # Karten und Themen: Kennungen eindeutig, jede Karte zeigt auf ein vorhandenes Thema, Niveau und Art gültig
  $uuid = '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
  $themenText = [IO.File]::ReadAllText("$PSScriptRoot\data\themen.js", $utf8)
  $themen = @([regex]::Matches($themenText, '(?m)^\s*\{ id: "([^"]*)"') | ForEach-Object { $_.Groups[1].Value })
  $probleme = New-Object System.Collections.Generic.List[string]
  if ($themen.Count -eq 0) { $probleme.Add("In data\themen.js wurden keine Themen gefunden.") }
  foreach ($t in $themen) { if ($t -notmatch $uuid) { $probleme.Add("Themen-Kennung ist keine UUID: $t") } }
  foreach ($g in ($themen | Group-Object | Where-Object { $_.Count -gt 1 })) { $probleme.Add("Doppelte Themen-Kennung in data\themen.js: $($g.Name)") }
  if (@([regex]::Matches($themenText, 'auffang: true')).Count -ne 1) { $probleme.Add("In data\themen.js muss genau ein Thema 'auffang: true' haben.") }
  $gesehen = @{}; $nr = 0; $anzahl = 0
  foreach ($zeile in ([IO.File]::ReadAllText("$PSScriptRoot\data\karten.js", $utf8) -split "`n")) {
    $nr++; $z = $zeile.Trim()
    if ($z -eq '' -or $z.StartsWith('#') -or $z.StartsWith('//') -or $z.StartsWith('window.') -or $z.StartsWith('`') -or -not $z.Contains(' | ')) { continue }
    $anzahl++; $f = $z -split ' \| ', 6; $kurz = "Zeile ${nr} in data\karten.js"
    if ($f.Count -ne 6) { $probleme.Add("$kurz hat nicht 6 Spalten: " + $z.Substring(0, [Math]::Min(40, $z.Length))); continue }
    if ($f[0] -notmatch $uuid) { $probleme.Add("$kurz : Kennung ist keine UUID ($($f[0]))") }
    elseif ($gesehen.ContainsKey($f[0])) { $probleme.Add("$kurz : Kennung kommt doppelt vor ($($f[0]), erste Zeile $($gesehen[$f[0]]))") }
    else { $gesehen[$f[0]] = $nr }
    if ($themen -notcontains $f[1]) { $probleme.Add("$kurz : Thema gibt es nicht ($($f[1]))") }
    if ($f[2] -ne 'A1' -and $f[2] -ne 'A2') { $probleme.Add("$kurz : Niveau muss A1 oder A2 sein ($($f[2]))") }
    if ($f[3] -ne 'W' -and $f[3] -ne 'P') { $probleme.Add("$kurz : Art muss W oder P sein ($($f[3]))") }
    if ($f[4] -eq '' -or $f[5] -eq '') { $probleme.Add("$kurz : Italienisch oder Deutsch fehlt") }
  }
  if ($anzahl -eq 0) { $probleme.Add("In data\karten.js wurden keine Karten gefunden.") }
  # Übungsaufgaben (Lückensätze, Verben im Satz, c'è / ci sono, Satzbau, Fragen): jede hat eine UUID, die im ganzen Projekt nur einmal vorkommt
  $aufgaben = 0
  foreach ($datei in "data\grammatik.js", "data\grammatik-a1.js", "data\grammatik-pron.js", "data\gespraech.js") {
    foreach ($m in [regex]::Matches([IO.File]::ReadAllText("$PSScriptRoot\$datei", $utf8), '(?m)^\s*\{ id: "([^"]*)", (?:k|s|f): "')) {
      $aufgaben++; $k = $m.Groups[1].Value
      if ($k -notmatch $uuid) { $probleme.Add("In $datei ist eine Aufgaben-Kennung keine UUID: $k") }
      elseif ($gesehen.ContainsKey($k)) { $probleme.Add("In $datei kommt die Kennung $k doppelt vor.") }
      else { $gesehen[$k] = $datei }
    }
  }
  foreach ($z in ([IO.File]::ReadAllText("$PSScriptRoot\data\saetze.js", $utf8) -split "`n")) {
    $f = $z.Trim() -split ' \| '
    if ($f.Count -ne 3 -or $z.Trim().StartsWith('//') -or $z.Trim().StartsWith('window.')) { continue }
    $aufgaben++; $k = $f[2]
    if ($k -notmatch $uuid) { $probleme.Add("In data\saetze.js ist eine Kennung keine UUID: $k") }
    elseif ($gesehen.ContainsKey($k)) { $probleme.Add("In data\saetze.js kommt die Kennung $k doppelt vor.") }
    else { $gesehen[$k] = "data\saetze.js" }
  }
  if ($aufgaben -eq 0) { $probleme.Add("Es wurden keine Übungsaufgaben mit Kennung gefunden.") }
  foreach ($datei in "data\postfach.js", "data\rueckmeldungen.js", "data\grammatik.js", "data\grammatik-a1.js", "data\grammatik-pron.js") {
    foreach ($m in [regex]::Matches([IO.File]::ReadAllText("$PSScriptRoot\$datei", $utf8), '\bthema: "([^"]*)"')) {
      if ($themen -notcontains $m.Groups[1].Value) { $probleme.Add("In $datei steht ein Thema, das es nicht gibt: $($m.Groups[1].Value)") }
    }
  }
  if ($probleme.Count -gt 0) { Fehler ("Die Karten oder Themen sind nicht in Ordnung - nichts wurde hochgeladen:`n  " + (($probleme | Select-Object -First 8) -join "`n  ") + $(if ($probleme.Count -gt 8) { "`n  ... und $($probleme.Count - 8) weitere" } else { "" })) }
  Write-Host "      $anzahl Karten, $($themen.Count) Themen und $aufgaben Übungsaufgaben geprüft: alles in Ordnung."
  # Dateiliste: jede Datei in js\ muss in index.html (in der Reihenfolge der Nummern) und im Offline-Speicher (sw.js) stehen
  if (Test-Path "$PSScriptRoot\js") {
    $jsDateien = @(Get-ChildItem "$PSScriptRoot\js" -Filter "*.js" | Sort-Object Name | ForEach-Object { $_.Name })
    $indexText = [IO.File]::ReadAllText("$PSScriptRoot\index.html", $utf8)
    $swText = [IO.File]::ReadAllText("$PSScriptRoot\sw.js", $utf8)
    $imIndex = @([regex]::Matches($indexText, '<script src="js/([^"]+)"') | ForEach-Object { $_.Groups[1].Value })
    if (($imIndex -join "|") -ne ($jsDateien -join "|")) { Fehler ("Die Dateien in js\ stehen nicht in index.html oder nicht in der Reihenfolge der Nummern - nichts wurde hochgeladen.`n  Ordner:     " + ($jsDateien -join ", ") + "`n  index.html: " + ($imIndex -join ", ")) }
    $fehlenSw = @($jsDateien | Where-Object { $swText -notmatch [regex]::Escape("./js/$_") })
    if ($fehlenSw.Count -gt 0) { Fehler ("Diese Dateien fehlen im Offline-Speicher (sw.js, Liste DATEIEN) - nichts wurde hochgeladen: " + ($fehlenSw -join ", ")) }
    Write-Host "      $($jsDateien.Count) Programmdateien in js\ sind in index.html und sw.js eingetragen."
    # Längenprüfung (Regel 3 in UMBAU-DATEIEN.md): keine Funktion länger als 90 Zeilen - längere in Zusammenstellen / Zeichnen / Verdrahten teilen
    $zuLang = @()
    foreach ($jf in (Get-ChildItem "$PSScriptRoot\js" -Filter "*.js")) {
      $zl = [IO.File]::ReadAllLines($jf.FullName, $utf8); $start = -1; $fname = ""
      for ($i = 0; $i -lt $zl.Count; $i++) {
        if ($start -lt 0 -and $zl[$i] -match '^(?:async )?function\s+([\w$]+)' -and $zl[$i] -notmatch '\}\s*(//.*)?$') { $start = $i; $fname = $Matches[1] }
        elseif ($start -ge 0 -and $zl[$i] -eq '}') { if (($i - $start + 1) -gt 90) { $zuLang += "$($jf.Name): $fname ($($i - $start + 1) Zeilen)" }; $start = -1 }
      }
    }
    if ($zuLang.Count -gt 0) { Fehler ("Diese Funktionen sind länger als 90 Zeilen - bitte teilen (Zeichnen / Verdrahten), nichts wurde hochgeladen:`n  " + ($zuLang -join "`n  ")) }
    Write-Host "      Keine Funktion ist länger als 90 Zeilen."
  }
  if (-not $OhneTests) {
    Write-Host "      Starte die automatischen Tests (ca. 1 Minute) ..."
    & powershell.exe -NoProfile -ExecutionPolicy Bypass -File "$PSScriptRoot\tests\pruefen.ps1" | ForEach-Object { Write-Host "      $_" }
    if ($LASTEXITCODE -ne 0) { Fehler "Die automatischen Tests sind fehlgeschlagen - nichts wurde hochgeladen. (Nur im Notfall: -OhneTests)" }
  }

  Write-Host "3/5 Erhöhe die Versionsnummer ..."
  $sw = [IO.File]::ReadAllText("$PSScriptRoot\sw.js", $utf8)
  $m = [regex]::Match($sw, 'italienisch-v(\d+)')
  if (-not $m.Success) { Fehler "Versionsnummer in sw.js nicht gefunden." }
  $neu = [int]$m.Groups[1].Value + 1
  [IO.File]::WriteAllText("$PSScriptRoot\sw.js", ($sw -replace 'italienisch-v\d+', "italienisch-v$neu"), $utf8)
  # (Die Versionsnummer, die in der App unter Einstellungen steht, kommt aus dem Offline-Speicher von sw.js – in den Programmdateien muss nichts geändert werden.)
  Write-Host "    Neue Version: $neu"

  if (-not $Nachricht) { $Nachricht = Read-Host "4/5 Was hast du geändert? (kurz, oder einfach Enter)" } else { Write-Host "4/5 Beschreibung: $Nachricht" }
  if (-not $Nachricht) { $Nachricht = "Inhalte aktualisiert" }
  GitOk add -A
  GitOk commit --quiet -m "Version ${neu}: $Nachricht"

  Write-Host "5/5 Lade zu GitHub hoch ..."
  GitOk push --quiet

  Write-Host ""
  Write-Host "Hochgeladen. Warte, bis die neue Version online ist (meist 1-2 Minuten) ..."
  $online = $false
  for ($i = 0; $i -lt 30 -and -not $online; $i++) {
    Start-Sleep -Seconds 10
    try {
      $r = Invoke-WebRequest -Uri "${adresse}sw.js?t=$(Get-Random)" -UseBasicParsing -TimeoutSec 15
      if ($r.Content -match "italienisch-v$neu\b") { $online = $true }
    } catch { }
    Write-Host "." -NoNewline
  }
  Write-Host ""
  if ($online) {
    Write-Host "FERTIG: Version $neu ist online." -ForegroundColor Green
    Write-Host "Auf dem Handy: App öffnen, ganz schließen, wieder öffnen."
  } else {
    Write-Host "Hochgeladen, aber noch nicht online sichtbar. Das kann ein paar Minuten dauern - einfach später auf dem Handy prüfen." -ForegroundColor Yellow
  }
  Ende 0
}
catch {
  Fehler "$($_.Exception.Message)`nTipp: Wenn es um Anmeldung geht, öffnet sich evtl. ein GitHub-Anmeldefenster. Sonst Claude fragen."
}
