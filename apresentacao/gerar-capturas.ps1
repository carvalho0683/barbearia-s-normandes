<#
  Gera as imagens usadas na apresentação executiva.

  USO
    .\apresentacao\gerar-capturas.ps1          # seções da landing -> apresentacao/img/*.png + *.jpg
    .\apresentacao\gerar-capturas.ps1 -Deck    # slides do deck    -> apresentacao/_validacao/sNN.png

  PRÉ-REQUISITO
    Servidor local rodando na raiz do projeto:   npx serve -l 4173

  COMO FUNCIONA
    O Chrome headless não aplica scroll de âncora de forma confiável, então cada seção vira um
    HTML provisório que esconde as demais (isolamento por CSS). Sem JS, sem reveal pendente.
    As capturas saem em PNG e são convertidas em JPG (o deck usa os .jpg).
#>
[CmdletBinding()]
param(
  [switch]$Deck,
  [string]$Chrome = "C:\Program Files\Google\Chrome\Application\chrome.exe"
)

# "Continue": o stderr do Chrome vira ErrorRecord no PS 5.1 e com Stop a execucao aborta.
# A confianca nos resultados vem das checagens de arquivo, nao nesta preferencia.
$ErrorActionPreference = "Continue"
$raizProjeto = Split-Path -Parent $PSScriptRoot          # ...\NORMANDES
$pastaImg = Join-Path $PSScriptRoot "img"
$pastaValid = Join-Path $PSScriptRoot "_validacao"
$perfil = Join-Path $env:TEMP "oc-shot-profile"
$base = "http://localhost:4173"
$tamanho = "1440,810"

if (-not (Test-Path $Chrome)) { throw "Chrome nao encontrado em: $Chrome" }
if (-not (Test-Path $pastaImg)) { New-Item -ItemType Directory -Path $pastaImg | Out-Null }

# --- resposta do servidor local -------------------------------------------
try {
  $r = Invoke-WebRequest -Uri "$base/" -UseBasicParsing -TimeoutSec 5
  if ($r.StatusCode -ne 200) { throw "status $($r.StatusCode)" }
} catch {
  throw "Servidor local indisponivel em $base. Rode: npx serve -l 4173"
}

# --- encerra zumbis do Chrome headless ------------------------------------
Get-CimInstance Win32_Process -Filter "Name='chrome.exe'" |
  Where-Object { $_.CommandLine -like "*oc-shot-profile*" } |
  ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }
Start-Sleep -Milliseconds 800

function Capturar {
  param([string]$Url, [string]$ArquivoSaida)
  # stderr do Chrome vai para $null: com 2>&1 o PowerShell 5.1 vira NativeCommandError
  & $Chrome --headless=new --disable-gpu --user-data-dir="$perfil" --hide-scrollbars `
    --force-prefers-reduced-motion --window-size=$tamanho --virtual-time-budget=9000 `
    --screenshot="$ArquivoSaida" $Url 2>$null | Out-Null
  if (-not (Test-Path $ArquivoSaida)) { throw "Falha ao capturar: $Url" }
  $f = Get-Item $ArquivoSaida
  "{0} : {1} bytes" -f (Split-Path -Leaf $ArquivoSaida), $f.Length
}

# ===========================================================================
# MODO DECK — valida o render de cada slide do apresentacao/index.html
# ===========================================================================
if ($Deck) {
  if (-not (Test-Path $pastaValid)) { New-Item -ItemType Directory -Path $pastaValid | Out-Null }
  1..11 | ForEach-Object {
    $n = "{0:d2}" -f $_
    $cache = [DateTime]::Now.Ticks          # quebra cache do serve
    Capturar -Url "$base/apresentacao/?r=$cache#$_" -ArquivoSaida (Join-Path $pastaValid "s$n.png")
  }
  return
}

# ===========================================================================
# MODO PADRAO — secoes da landing
# ===========================================================================
$alvos = [ordered]@{
  "hero"        = "main > section:nth-of-type(1)"
  "pilares"     = "main > section:nth-of-type(2)"
  "experiencia" = "#experiencia"
  "servicos"    = "#servicos"
  "bastidores"  = "#bastidores"
  "avaliacoes"  = "#avaliacoes"
  "agendar"     = "#agendar"
}

$baseHtml = Get-Content (Join-Path $raizProjeto "index.html") -Raw -Encoding UTF8
$baseHtml = $baseHtml -replace '<script[^>]*assets/js/main\.js[^>]*></script>', ''
$baseHtml = $baseHtml -replace '<head>', "<head>`n    <base href=`"/`">"
$baseHtml = $baseHtml -replace '</head>', "<style>.reveal{opacity:1!important;transform:none!important}</style>`n  </head>"

$pastaCap = Join-Path $PSScriptRoot "_cap"
if (Test-Path $pastaCap) { Remove-Item $pastaCap -Recurse -Force }
New-Item -ItemType Directory -Path $pastaCap | Out-Null

foreach ($nome in $alvos.Keys) {
  $seletor = $alvos[$nome]
  $css = "<style>main > section:not($seletor){display:none!important}</style>`n  </head>"
  $html = $baseHtml -replace '</head>', $css
  $arquivoCap = Join-Path $pastaCap "cap-$nome.html"
  Set-Content -Path $arquivoCap -Value $html -Encoding UTF8 -NoNewline

  $png = Join-Path $pastaImg "$nome.png"
  Capturar -Url "$base/apresentacao/_cap/cap-$nome.html" -ArquivoSaida $png

  # PNG -> JPG (o deck carrega os .jpg)
  Add-Type -AssemblyName System.Drawing
  $img = [System.Drawing.Image]::FromFile($png)
  $bmp = New-Object System.Drawing.Bitmap($img)
  $bmp.Save((Join-Path $pastaImg "$nome.jpg"), [System.Drawing.Imaging.ImageFormat]::Jpeg)
  $bmp.Dispose(); $img.Dispose()
}

Remove-Item $pastaCap -Recurse -Force
"Concluido. Capturas em: $pastaImg"
