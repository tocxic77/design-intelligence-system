<#
.SYNOPSIS
    Windows OCR using Windows.Media.Ocr (no external dependencies).
    Returns extracted text to stdout.

.PARAMETER Path
    Path to image file.

.OUTPUTS
    Extracted text lines. First line starts with "# motor OCR:" indicating engine used.
#>

param(
    [Parameter(Mandatory=$true)]
    [string]$Path
)

$ErrorActionPreference = "Stop"

# Check if running in an environment that supports Windows Runtime
try {
    # Try to load Windows Runtime assembly
    $null = [System.Reflection.Assembly]::LoadWithPartialName("System.Runtime.WindowsRuntime")
} catch {
    Write-Host "(Windows Runtime not available in this PowerShell host)"
    exit 1
}

try {
    Add-Type -AssemblyName System.Runtime.WindowsRuntime
    $asTaskGeneric = ([System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1' })[0]

    $file = [Windows.Storage.StorageFile]::GetFileFromPathAsync((Resolve-Path $Path).Path).AsTask().GetAwaiter().GetResult()
    $stream = $file.OpenAsync([Windows.Storage.FileAccessMode]::Read).AsTask().GetAwaiter().GetResult()

    $decoder = [Windows.Graphics.Imaging.BitmapDecoder]::CreateAsync($stream).AsTask().GetAwaiter().GetResult()
    $softwareBitmap = $decoder.GetSoftwareBitmapAsync().AsTask().GetAwaiter().GetResult()

    # Convert to supported format if needed
    if ($softwareBitmap.BitmapPixelFormat -ne [Windows.Graphics.Imaging.BitmapPixelFormat]::Gray8 -and
        $softwareBitmap.BitmapPixelFormat -ne [Windows.Graphics.Imaging.BitmapPixelFormat]::Bgra8) {
        $softwareBitmap = [Windows.Graphics.Imaging.SoftwareBitmap]::Convert($softwareBitmap, [Windows.Graphics.Imaging.BitmapPixelFormat]::Bgra8)
    }

    $ocrEngine = [Windows.Media.Ocr.OcrEngine]::TryCreateFromUserProfileLanguages()
    if (-not $ocrEngine) {
        # Fallback to Spanish + English
        $ocrEngine = [Windows.Media.Ocr.OcrEngine]::TryCreateFromLanguage([Windows.Globalization.Language]::new("es-ES"))
        if (-not $ocrEngine) {
            $ocrEngine = [Windows.Media.Ocr.OcrEngine]::TryCreateFromLanguage([Windows.Globalization.Language]::new("en-US"))
        }
    }

    if (-not $ocrEngine) {
        Write-Error "No OCR engine available for any language"
        exit 1
    }

    $result = $ocrEngine.RecognizeAsync($softwareBitmap).AsTask().GetAwaiter().GetResult()

    $lines = @()
    foreach ($line in $result.Lines) {
        $lines += $line.Text
    }

    Write-Host "# motor OCR: Windows.Media.Ocr ($($ocrEngine.RecognizerLanguage.DisplayName))"
    $lines -join "`n"

} catch {
    Write-Error "Windows OCR failed: $_"
    exit 1
}