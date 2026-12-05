# Oko Blachowni - lokalny serwer strony
# Uruchamiany przez uruchom-strone.bat. Serwuje strone pod http://localhost:8080/
# i zapisuje zgloszenia z okna "Wyslij informacje" do folderu News.

$ErrorActionPreference = 'Stop'
$port = 8080
$root = $PSScriptRoot
$news = Join-Path $root 'News'
if (-not (Test-Path $news)) { New-Item -ItemType Directory -Path $news | Out-Null }
$utf8 = New-Object System.Text.UTF8Encoding($false)

$types = @{
  '.html' = 'text/html; charset=utf-8'; '.css' = 'text/css; charset=utf-8'; '.js' = 'application/javascript; charset=utf-8'
  '.json' = 'application/json; charset=utf-8'; '.txt' = 'text/plain; charset=utf-8'; '.md' = 'text/plain; charset=utf-8'
  '.jpg' = 'image/jpeg'; '.jpeg' = 'image/jpeg'; '.png' = 'image/png'; '.gif' = 'image/gif'; '.webp' = 'image/webp'; '.svg' = 'image/svg+xml'; '.ico' = 'image/x-icon'
}

function Send($ctx, [int]$code, [string]$type, [byte[]]$bytes) {
  $ctx.Response.StatusCode = $code
  $ctx.Response.ContentType = $type
  $ctx.Response.ContentLength64 = $bytes.Length
  $ctx.Response.OutputStream.Write($bytes, 0, $bytes.Length)
  $ctx.Response.OutputStream.Close()
}
function SendText($ctx, [int]$code, [string]$text) { Send $ctx $code 'application/json; charset=utf-8' ($utf8.GetBytes($text)) }

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$port/")
try { $listener.Start() } catch {
  Write-Host "Nie udalo sie uruchomic serwera na porcie $port. Moze strona jest juz uruchomiona w innym oknie?" -ForegroundColor Red
  Read-Host 'Nacisnij Enter, aby zamknac'
  exit 1
}

Write-Host ''
Write-Host '  Oko Blachowni dziala pod adresem: http://localhost:8080/' -ForegroundColor Green
Write-Host "  Zgloszenia zapisuja sie w: $news"
Write-Host '  Aby zatrzymac strone, zamknij to okno.'
Write-Host ''
Start-Process "http://localhost:$port/"

while ($listener.IsListening) {
  $ctx = $listener.GetContext()
  try {
    $req = $ctx.Request
    $path = [System.Uri]::UnescapeDataString($req.Url.AbsolutePath)

    if ($path -eq '/api/zgloszenie') {
      if ($req.HttpMethod -ne 'POST') { SendText $ctx 405 '{"ok":false}'; continue }
      $reader = New-Object System.IO.StreamReader($req.InputStream, $utf8)
      $body = $reader.ReadToEnd(); $reader.Close()
      $dane = $body | ConvertFrom-Json
      $temat = ([string]$dane.temat).Trim()
      $opis = ([string]$dane.opis).Trim()
      if (-not $temat -or -not $opis) { SendText $ctx 400 '{"ok":false,"blad":"puste"}'; continue }
      if ($temat.Length -gt 200) { $temat = $temat.Substring(0, 200) }
      if ($opis.Length -gt 20000) { $opis = $opis.Substring(0, 20000) }

      $teraz = Get-Date
      $nazwa = ($temat -replace '[\\/:*?"<>|\r\n\t]', '' -replace '\s+', ' ').Trim()
      if ($nazwa.Length -gt 60) { $nazwa = $nazwa.Substring(0, 60).Trim() }
      if (-not $nazwa) { $nazwa = 'zgloszenie' }
      $plik = Join-Path $news ($teraz.ToString('yyyy-MM-dd_HH-mm-ss') + ' ' + $nazwa + '.txt')
      $tresc = "Data: " + $teraz.ToString('dd.MM.yyyy') + "`r`nGodzina: " + $teraz.ToString('HH:mm:ss') + "`r`nTemat: " + $temat + "`r`n`r`nOpis:`r`n" + ($opis -replace "`r?`n", "`r`n") + "`r`n"
      [System.IO.File]::WriteAllText($plik, $tresc, $utf8)
      Write-Host ("  Nowe zgloszenie: " + (Split-Path $plik -Leaf)) -ForegroundColor Cyan
      SendText $ctx 200 '{"ok":true}'
      continue
    }

    if ($path -eq '/') { $path = '/index.html' }
    $full = [System.IO.Path]::GetFullPath((Join-Path $root ($path.TrimStart('/'))))
    if (-not $full.StartsWith($root, [System.StringComparison]::OrdinalIgnoreCase) -or $full.StartsWith($news, [System.StringComparison]::OrdinalIgnoreCase) -or -not (Test-Path $full -PathType Leaf)) {
      Send $ctx 404 'text/plain; charset=utf-8' ($utf8.GetBytes('Nie znaleziono'))
      continue
    }
    $ext = [System.IO.Path]::GetExtension($full).ToLower()
    $type = $types[$ext]; if (-not $type) { $type = 'application/octet-stream' }
    Send $ctx 200 $type ([System.IO.File]::ReadAllBytes($full))
  } catch {
    Write-Host ("  Blad: " + $_.Exception.Message) -ForegroundColor Red
    try { SendText $ctx 500 '{"ok":false}' } catch {}
  }
}
