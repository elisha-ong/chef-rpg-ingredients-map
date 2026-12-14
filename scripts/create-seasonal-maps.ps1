param(
    [string]$Source = (Join-Path $PSScriptRoot "..\src\assets\game-map.png"),
    [string]$OutputDirectory = (Join-Path $PSScriptRoot "..\src\assets"),
    [string[]]$Seasons = @("summer", "autumn", "winter")
)

Add-Type -AssemblyName System.Drawing

function Convert-RgbToHsl([int]$red, [int]$green, [int]$blue) {
    $r = $red / 255.0
    $g = $green / 255.0
    $b = $blue / 255.0
    $max = [Math]::Max($r, [Math]::Max($g, $b))
    $min = [Math]::Min($r, [Math]::Min($g, $b))
    $lightness = ($max + $min) / 2.0
    $delta = $max - $min

    if ($delta -eq 0) { return @(0.0, 0.0, $lightness) }

    $saturation = if ($lightness -gt 0.5) {
        $delta / (2.0 - $max - $min)
    } else {
        $delta / ($max + $min)
    }

    $hue = if ($max -eq $r) {
        (($g - $b) / $delta + $(if ($g -lt $b) { 6 } else { 0 })) / 6.0
    } elseif ($max -eq $g) {
        (($b - $r) / $delta + 2) / 6.0
    } else {
        (($r - $g) / $delta + 4) / 6.0
    }

    return @($hue, $saturation, $lightness)
}

function Convert-HueToRgb([double]$p, [double]$q, [double]$t) {
    if ($t -lt 0) { $t += 1 }
    if ($t -gt 1) { $t -= 1 }
    if ($t -lt (1.0 / 6.0)) { return $p + ($q - $p) * 6 * $t }
    if ($t -lt 0.5) { return $q }
    if ($t -lt (2.0 / 3.0)) { return $p + ($q - $p) * ((2.0 / 3.0) - $t) * 6 }
    return $p
}

function Convert-HslToColor([double]$hue, [double]$saturation, [double]$lightness, [int]$alpha) {
    $hue = (($hue % 1.0) + 1.0) % 1.0
    $saturation = [Math]::Clamp([double]$saturation, 0.0, 1.0)
    $lightness = [Math]::Clamp([double]$lightness, 0.0, 1.0)

    if ($saturation -eq 0) {
        $value = [int][Math]::Round($lightness * 255)
        return [Drawing.Color]::FromArgb($alpha, $value, $value, $value)
    }

    $q = if ($lightness -lt 0.5) {
        $lightness * (1 + $saturation)
    } else {
        $lightness + $saturation - $lightness * $saturation
    }
    $p = 2 * $lightness - $q
    $red = Convert-HueToRgb $p $q ($hue + 1.0 / 3.0)
    $green = Convert-HueToRgb $p $q $hue
    $blue = Convert-HueToRgb $p $q ($hue - 1.0 / 3.0)
    return [Drawing.Color]::FromArgb(
        $alpha,
        [int][Math]::Round($red * 255),
        [int][Math]::Round($green * 255),
        [int][Math]::Round($blue * 255)
    )
}

function New-SeasonMap([string]$Season, [scriptblock]$Transform) {
    $sourceImage = [Drawing.Bitmap]::FromFile((Resolve-Path $Source))
    $outputImage = New-Object Drawing.Bitmap $sourceImage.Width, $sourceImage.Height

    try {
        for ($y = 0; $y -lt $sourceImage.Height; $y++) {
            for ($x = 0; $x -lt $sourceImage.Width; $x++) {
                $color = $sourceImage.GetPixel($x, $y)
                $hsl = Convert-RgbToHsl $color.R $color.G $color.B
                $mapped = & $Transform $hsl[0] $hsl[1] $hsl[2] $x $y
                $outputImage.SetPixel($x, $y, (Convert-HslToColor $mapped[0] $mapped[1] $mapped[2] $color.A))
            }
        }

        $outputPath = Join-Path $OutputDirectory "game-map-$Season.png"
        $outputImage.Save($outputPath, [Drawing.Imaging.ImageFormat]::Png)
        Write-Output "$Season $($outputImage.Width)x$($outputImage.Height) -> $outputPath"
    } finally {
        $outputImage.Dispose()
        $sourceImage.Dispose()
    }
}

if ($Seasons -contains "summer") { New-SeasonMap "summer" {
    param($h, $s, $l, $x, $y)
    if ($h -ge 0.12 -and $h -le 0.48 -and $s -gt 0.12) {
        return @(($h - 0.025), ([Math]::Min(1.0, $s * 1.12)), ([Math]::Min(1.0, $l + 0.055)))
    }
    return @($h, $s, $l)
} }

if ($Seasons -contains "autumn") { New-SeasonMap "autumn" {
    param($h, $s, $l, $x, $y)
    $isShopDistrict = $x -ge 285 -and $x -le 475 -and $y -ge 230 -and $y -le 310
    $isBuildingOrPlazaColor = $h -lt 0.12 -or $h -ge 0.44
    if ($isShopDistrict -and $isBuildingOrPlazaColor) {
        return @($h, $s, $l)
    }
    if ($h -ge 0.08 -and $h -le 0.14 -and $s -ge 0.20 -and $s -le 0.60 -and $l -ge 0.58) {
        return @($h, $s, $l)
    }
    if ($h -ge 0.12 -and $h -lt 0.44 -and $s -gt 0.12) {
        $warmHue = 0.045 + (($h - 0.12) / 0.32) * 0.055
        return @($warmHue, ([Math]::Min(1.0, $s * 1.08)), ([Math]::Min(1.0, $l + 0.09)))
    }
    if ($h -ge 0.03 -and $h -lt 0.12 -and $s -gt 0.15) {
        return @(0.055, ([Math]::Min(1.0, $s * 1.04)), ([Math]::Min(1.0, $l + 0.09)))
    }
    return @($h, $s, $l)
} }

if ($Seasons -contains "winter") { New-SeasonMap "winter" {
    param($h, $s, $l, $x, $y)
    if ($h -ge 0.45 -and $h -le 0.60 -and $s -gt 0.20) {
        return @($h, $s, $l)
    }
    if ($h -ge 0.12 -and $h -le 0.48 -and $s -gt 0.12) {
        return @(0.54, ($s * 0.20), ([Math]::Min(1.0, $l + 0.24)))
    }
    return @($h, $s, $l)
} }
