# Startet die automatischen Tests der App in einem unsichtbaren Chrome und meldet, was nicht stimmt.
# Aufruf: powershell -File tests\pruefen.ps1   (läuft auch automatisch beim Veröffentlichen)
# Rückgabe: 0 = alles in Ordnung (oder Chrome nicht gefunden → übersprungen), 1 = Test fehlgeschlagen
$ErrorActionPreference = "Stop"
$wurzel = Split-Path $PSScriptRoot -Parent
$chrome = @("$env:ProgramFiles\Google\Chrome\Application\chrome.exe", "${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe", "$env:LOCALAPPDATA\Google\Chrome\Application\chrome.exe") | Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $chrome) { Write-Host "Tests übersprungen: Chrome wurde nicht gefunden." -ForegroundColor Yellow; exit 0 }

$ordner = Join-Path ([IO.Path]::GetTempPath()) ("italienisch-tests-" + [guid]::NewGuid().ToString("N").Substring(0, 8))
New-Item -ItemType Directory -Path $ordner | Out-Null
try {
  $utf8 = New-Object System.Text.UTF8Encoding($false)
  $basis = "file:///" + ($wurzel -replace "\\", "/") + "/"
  $html = [IO.File]::ReadAllText((Join-Path $wurzel "index.html"), $utf8)
  # Alle Dateien der App über ihren vollen Pfad laden (die Testseite liegt im Temp-Ordner, nicht im Projekt)
  $html = [regex]::Replace($html, '(src|href)="((?:data/|js/|app\.js|styles\.css)[^"]*)"', { param($m) $m.Groups[1].Value + '="' + $basis + $m.Groups[2].Value + '"' })
  $zusatz = '<pre id="res"></pre><script>window.__f=[];addEventListener("error",function(e){window.__f.push(e.message+" @"+e.lineno)});</script><script src="' + $basis + 'tests/tests.js"></script>'
  $html = $html.Replace("</body>", $zusatz + "</body>")
  $seite = Join-Path $ordner "seite.html"
  [IO.File]::WriteAllText($seite, $html, $utf8)

  Write-Host "Teste die App (unsichtbarer Chrome, ca. 1 Minute) ..."
  $profil = Join-Path $ordner "profil"
  $alt = $ErrorActionPreference; $ErrorActionPreference = "Continue" # Chrome schreibt harmlose Meldungen auf die Fehlerausgabe
  $ausgabe = & $chrome --headless=new --disable-gpu --no-sandbox "--user-data-dir=$profil" --virtual-time-budget=180000 --dump-dom ("file:///" + ($seite -replace "\\", "/")) 2>$null | Out-String
  $ErrorActionPreference = $alt
  $m = [regex]::Match($ausgabe, '<pre id="res">(.*?)</pre>', 'Singleline')
  if (-not $m.Success -or -not $m.Groups[1].Value.Trim()) { Write-Host "Die Tests haben kein Ergebnis geliefert (die App lässt sich nicht laden?)." -ForegroundColor Red; exit 1 }
  $r = [System.Net.WebUtility]::HtmlDecode($m.Groups[1].Value) | ConvertFrom-Json
  $fehler = @($r.fehler); $js = @($r.jsFehler)
  Write-Host ("{0} von {1} Tests bestanden." -f $r.ok, $r.gesamt)
  if ($fehler.Count -gt 0 -or $js.Count -gt 0) {
    foreach ($f in $fehler) { Write-Host "  FEHLER: $f" -ForegroundColor Red }
    foreach ($j in ($js | Select-Object -Unique)) { Write-Host "  JavaScript-Fehler: $j" -ForegroundColor Red }
    exit 1
  }
  Write-Host "Alle Tests in Ordnung." -ForegroundColor Green
  exit 0
} finally {
  Remove-Item -Recurse -Force $ordner -ErrorAction SilentlyContinue
}
