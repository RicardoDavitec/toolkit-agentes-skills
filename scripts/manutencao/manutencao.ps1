param(
    [Parameter(Position = 0)]
    [string]$Comando,
    [Parameter(ValueFromRemainingArguments = $true)]
    [string[]]$Resto
)

$ErrorActionPreference = "Stop"
$Dir = Split-Path -Parent $MyInvocation.MyCommand.Path
if ($null -eq $Resto) { $Resto = @() }

$Python = $null
foreach ($nome in @("python3", "python")) {
    $achado = Get-Command $nome -ErrorAction SilentlyContinue
    if ($achado) { $Python = $achado.Source; break }
}
if (-not $Python) {
    Write-Error "Python 3 nao encontrado. Instale Python 3 e tente de novo."
    exit 127
}

switch ($Comando) {
    "varrer" { & $Python (Join-Path $Dir "varrer_codigos.py") @Resto; exit $LASTEXITCODE }
    "validar" { & $Python (Join-Path $Dir "validar_registro.py") @Resto; exit $LASTEXITCODE }
    "tabela" { & $Python (Join-Path $Dir "gerar_tabela.py") @Resto; exit $LASTEXITCODE }
    "inventar" { & $Python (Join-Path $Dir "inventar_candidatos.py") @Resto; exit $LASTEXITCODE }
    "colocar" { & $Python (Join-Path $Dir "conferir_colocacao.py") @Resto; exit $LASTEXITCODE }
    "migrar" { & $Python (Join-Path $Dir "migrar_legado.py") @Resto; exit $LASTEXITCODE }
    "prever" {
        $Root = Split-Path -Parent (Split-Path -Parent $Dir)
        $Probe = $null
        foreach ($candidato in @(
            (Join-Path $Root "vendor/maintenance-kit/src/probe-disk.mjs"),
            (Join-Path $Root "packages/maintenance-kit/src/probe-disk.mjs")
        )) {
            if (Test-Path -LiteralPath $candidato) { $Probe = $candidato; break }
        }
        if (-not $Probe) {
            Write-Error "Sonda preditiva nao encontrada."
            exit 1
        }
        $Node = Get-Command node -ErrorAction SilentlyContinue
        if (-not $Node) {
            Write-Error "Node nao encontrado. Instale Node 22 e tente de novo."
            exit 127
        }
        & $Node.Source $Probe @Resto
        exit $LASTEXITCODE
    }
    "radar" {
        $Root = Split-Path -Parent (Split-Path -Parent $Dir)
        $Radar = $null
        foreach ($candidato in @(
            (Join-Path $Root "vendor/maintenance-kit/src/radar-dependencias.mjs"),
            (Join-Path $Root "packages/maintenance-kit/src/radar-dependencias.mjs")
        )) {
            if (Test-Path -LiteralPath $candidato) { $Radar = $candidato; break }
        }
        if (-not $Radar) {
            Write-Error "Radar adaptativo nao encontrado."
            exit 1
        }
        $Node = Get-Command node -ErrorAction SilentlyContinue
        if (-not $Node) {
            Write-Error "Node nao encontrado. Instale Node 22 e tente de novo."
            exit 127
        }
        & $Node.Source $Radar @Resto
        exit $LASTEXITCODE
    }
    default {
        Write-Error "Uso: manutencao.ps1 varrer|validar|tabela|inventar|colocar|migrar|prever|radar [argumentos]"
        exit 2
    }
}
