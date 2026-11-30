Add-Type -AssemblyName System.Drawing

function New-GradientBitmap {
    param([int]$w, [int]$h, [string]$c1, [string]$c2, [string]$c3)
    $bmp = New-Object System.Drawing.Bitmap($w, $h)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
    $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
    $rect = New-Object System.Drawing.Rectangle(0, 0, $w, $h)
    $b1 = New-Object System.Drawing.Drawing2D.LinearGradientBrush($rect, [System.Drawing.ColorTranslator]::FromHtml($c1), [System.Drawing.ColorTranslator]::FromHtml($c2), 45.0)
    $g.FillRectangle($b1, $rect)
    $b1.Dispose()

    # decorative translucent circles
    $t1 = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(40, 255, 255, 255))
    $g.FillEllipse($t1, ($w - 300), -100, 420, 420)
    $t1.Dispose()
    $t2 = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(30, 255, 255, 255))
    $g.FillEllipse($t2, -120, ($h - 260), 380, 380)
    $t2.Dispose()

    return $bmp, $g
}

# ---- OG image 1200x630 ----
$og = New-GradientBitmap 1200 630 "#2563eb" "#7c3aed" "#0ea5e9"
$bmp = $og[0]; $g = $og[1]

$fontName = "Segoe UI"
$nameFont = New-Object System.Drawing.Font($fontName, 88, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
$subFont  = New-Object System.Drawing.Font($fontName, 40, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
$tagFont  = New-Object System.Drawing.Font($fontName, 26, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
$white = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::White)
$soft  = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(230, 255, 255, 255))

$sf = New-Object System.Drawing.StringFormat
$sf.Alignment = [System.Drawing.StringAlignment]::Center
$sf.LineAlignment = [System.Drawing.StringAlignment]::Center

$sfLeft = New-Object System.Drawing.StringFormat
$sfLeft.Alignment = [System.Drawing.StringAlignment]::Near
$sfLeft.LineAlignment = [System.Drawing.StringAlignment]::Near

$rectName = New-Object System.Drawing.RectangleF(0, 150, 1200, 130)
$rectSub  = New-Object System.Drawing.RectangleF(0, 300, 1200, 70)
$rectTag  = New-Object System.Drawing.RectangleF(0, 430, 1200, 50)

$g.DrawString("Mohamed Aflan", $nameFont, $white, $rectName, $sf)
$g.DrawString("Full Stack Developer & UI/UX Designer", $subFont, $soft, $rectSub, $sf)
$g.DrawString("Sri Lanka", $tagFont, $soft, $rectTag, $sf)

$bmp.Save("G:\Portfolio-Aflan\assets\og-image.png", [System.Drawing.Imaging.ImageFormat]::Png)
$nameFont.Dispose(); $subFont.Dispose(); $tagFont.Dispose()
$white.Dispose(); $soft.Dispose(); $sf.Dispose(); $sfLeft.Dispose()
$g.Dispose(); $bmp.Dispose()

Write-Host "og-image.png created"

# ---- Favicon 64 (primary) ----
$fav = New-GradientBitmap 64 64 "#2563eb" "#7c3aed" "#0ea5e9"
$bmp = $fav[0]; $g = $fav[1]
$g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit

$mkFont = New-Object System.Drawing.Font($fontName, 30, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
$white = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::White)
$rect = New-Object System.Drawing.RectangleF(0, 4, 64, 48)
$sf = New-Object System.Drawing.StringFormat
$sf.Alignment = [System.Drawing.StringAlignment]::Center
$sf.LineAlignment = [System.Drawing.StringAlignment]::Center
$g.DrawString("MA", $mkFont, $white, $rect, $sf)

$bmp.Save("G:\Portfolio-Aflan\assets\favicon.png", [System.Drawing.Imaging.ImageFormat]::Png)
$mkFont.Dispose(); $white.Dispose(); $sf.Dispose()
$g.Dispose(); $bmp.Dispose()
Write-Host "favicon.png created"

# ---- Apple touch icon 180 ----
$at = New-GradientBitmap 180 180 "#2563eb" "#7c3aed" "#0ea5e9"
$bmp = $at[0]; $g = $at[1]
$g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
$mkFont = New-Object System.Drawing.Font($fontName, 84, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
$white = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::White)
$rect = New-Object System.Drawing.RectangleF(0, 14, 180, 120)
$sf = New-Object System.Drawing.StringFormat
$sf.Alignment = [System.Drawing.StringAlignment]::Center
$sf.LineAlignment = [System.Drawing.StringAlignment]::Center
$g.DrawString("MA", $mkFont, $white, $rect, $sf)
$bmp.Save("G:\Portfolio-Aflan\assets\apple-touch-icon.png", [System.Drawing.Imaging.ImageFormat]::Png)
$mkFont.Dispose(); $white.Dispose(); $sf.Dispose()
$g.Dispose(); $bmp.Dispose()
Write-Host "apple-touch-icon.png created"

# ---- image dimensions report ----
$files = @(
    "G:\Portfolio-Aflan\me new2.png",
    "G:\Portfolio-Aflan\me new.jpg",
    "G:\Portfolio-Aflan\E-mail.png",
    "G:\Portfolio-Aflan\react1.png",
    "G:\Portfolio-Aflan\AhamedStore.png",
    "G:\Portfolio-Aflan\uiux.png",
    "G:\Portfolio-Aflan\afala.png",
    "G:\Portfolio-Aflan\alma.png",
    "G:\Portfolio-Aflan\python.png",
    "G:\Portfolio-Aflan\saloon.png",
    "G:\Portfolio-Aflan\complaint.png"
)
foreach ($f in $files) {
    if (Test-Path $f) {
        $im = [System.Drawing.Image]::FromFile($f)
        Write-Host ("{0} = {1}x{2}" -f (Split-Path $f -Leaf), $im.Width, $im.Height)
        $im.Dispose()
    }
}
