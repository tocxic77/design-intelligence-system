# Image Optimization Pipeline — Reference Guide

## Overview

Automated pipeline to transform **source images → optimized, responsive, multi-format assets** with metadata and attribution tracking.

## Pipeline Stages

```
Source Download
      ↓
Integrity Check
      ↓
Color Profile Normalization (sRGB)
      ↓
Responsive Resize (640, 1024, 1920, 2560)
      ↓
Multi-Format Encode (WebP, AVIF, JPEG)
      ↓
Metadata Injection (EXIF/XMP)
      ↓
Metadata JSON Generation
      ↓
Attribution Registration
      ↓
Manifest Update
```

## Tool Requirements

| Tool              | Purpose             | Install                                                        |
| ----------------- | ------------------- | -------------------------------------------------------------- |
| `cwebp`           | WebP encoding       | `apt install webp` / `brew install webp`                       |
| `avifenc`         | AVIF encoding       | `apt install libavif-bin` / `brew install libavif`             |
| `cjpeg` (mozjpeg) | Optimized JPEG      | `apt install mozjpeg` / `brew install mozjpeg`                 |
| `exiftool`        | Metadata read/write | `apt install libimage-exiftool-perl` / `brew install exiftool` |
| `imagemagick`     | Resize, convert     | `apt install imagemagick` / `brew install imagemagick`         |
| `pngquant`        | PNG optimization    | `apt install pngquant` / `brew install pngquant`               |
| `svgo`            | SVG optimization    | `npm install -g svgo`                                          |

## Encoding Settings

### WebP (Primary)

```bash
# Lossy photographic
cwebp -q 80 -mt -sharp_yuv -metadata all input.jpg -o output.webp

# Lossless (illustrations, UI)
cwebp -lossless -mt -metadata all input.png -o output.webp

# Near-lossless (high quality photos)
cwebp -q 95 -mt -sharp_yuv -near_lossless 50 input.jpg -o output.webp
```

### AVIF (Modern)

```bash
# Photographic
avifenc --quality 50 --speed 6 --yuv 420 input.jpg output.avif

# Lossless
avifenc --lossless --speed 8 input.png output.avif

# High quality
avifenc --quality 60 --speed 4 --yuv 444 input.jpg output.avif
```

### JPEG (Fallback)

```bash
# Optimized progressive
cjpeg -quality 80 -optimize -progressive -outfile output.jpg input.jpg

# MozJPEG specific
cjpeg -quality 85 -optimize -progressive -scans scans.txt -outfile output.jpg input.jpg
```

### PNG (Illustrations)

```bash
# Lossy PNG (smaller)
pngquant --quality=80-90 --speed=1 --strip --output output.png input.png

# Lossless
optipng -o7 -strip all -out output.png input.png
```

### SVG (Icons, Illustrations)

```bash
# Optimize
svgo input.svg -o output.svg --config='{
  "plugins": [
    "cleanupAttrs",
    "removeDoctype",
    "removeXMLProcInst",
    "removeComments",
    "removeMetadata",
    "removeTitle",
    "removeDesc",
    "removeUselessDefs",
    "removeEditorsNSData",
    "removeEmptyAttrs",
    "removeHiddenElems",
    "removeEmptyText",
    "removeEmptyContainers",
    "cleanupEnableBackground",
    "convertStyleToAttrs",
    "convertColors",
    "convertPathData",
    "convertTransform",
    "removeUnknownsAndDefaults",
    "removeNonInheritableGroupAttrs",
    "removeUselessStrokeAndFill",
    "cleanupNumericValues",
    "moveElemsAttrsToGroup",
    "moveGroupAttrsToElems",
    "collapseGroups",
    "removeRasterImages",
    "mergePaths",
    "convertShapeToPath",
    "sortAttrs",
    "removeDimensions",
    { "name": "removeAttrs", "params": { "attrs": "(fill|stroke)" } }
  ]
}'
```

## Responsive Breakpoints

| Width | Use Case                    | Naming  |
| ----- | --------------------------- | ------- |
| 320   | Mobile small                | `-320`  |
| 640   | Mobile large / Tablet small | `-640`  |
| 1024  | Tablet / Desktop small      | `-1024` |
| 1920  | Desktop standard            | `-1920` |
| 2560  | Desktop large / 2K          | `-2560` |
| 3840  | 4K (hero only)              | `-3840` |

### Resize Command

```bash
# Maintain aspect ratio, max width
convert input.jpg -resize "1920x>" -quality 80 output-1920.jpg

# Exact dimensions (crop)
convert input.jpg -resize "1920x1080^" -gravity center -crop 1920x1080+0+0 output-1920.jpg
```

## Color Profile Normalization

```bash
# Convert to sRGB, strip profiles
convert input.jpg -profile /path/to/sRGB.icc -strip output.jpg

# Or with ImageMagick auto
convert input.jpg -colorspace sRGB -strip output.jpg

# Verify
exiftool -ColorSpace output.jpg
# ColorSpace: sRGB
```

## Metadata Injection

### EXIF/XMP for Attribution

```bash
# Add attribution to EXIF
exiftool \
  -Artist="John Doe" \
  -Copyright="Photo by John Doe on Unsplash" \
  -XMP-dc:Creator="John Doe" \
  -XMP-dc:Source="https://unsplash.com/photos/abc123" \
  -XMP-dc:Rights="Free to use under Unsplash License" \
  -XMP-xmpRights:WebStatement="https://unsplash.com/license" \
  input.jpg -o output.jpg
```

### Custom XMP Namespace

```bash
# Project-specific metadata
exiftool \
  -XMP-dc:Subject="hero-dashboard" \
  -XMP-dc:Description="Dashboard hero image for example-saas" \
  -XMP-xmp:CreateDate="2024-01-15T10:30:00Z" \
  -XMP-photoshop:Credit="John Doe" \
  -XMP-photoshop:Source="Unsplash" \
  input.jpg -o output.jpg
```

## Batch Processing Script

```bash
#!/bin/bash
# scripts/optimize-images.sh

set -e

SOURCE_DIR="assets/raw"
OUTPUT_DIR="assets/optimized"
METADATA_DIR="assets/metadata"
MANIFEST="assets/manifest.json"
ATTRIBUTIONS="ATTRIBUTIONS.md"
LICENSES="LICENSES.md"

mkdir -p "$OUTPUT_DIR" "$METADATA_DIR"

# Initialize manifest
echo '{"images": {}}' > "$MANIFEST"

process_image() {
  local input="$1"
  local id=$(basename "$input" | sed 's/\.[^.]*$//')
  local meta_file="$METADATA_DIR/$id.json"

  if [ ! -f "$meta_file" ]; then
    echo "⚠ No metadata for $id, skipping"
    return
  fi

  echo "Processing $id..."

  # Read metadata
  local source=$(jq -r '.source' "$meta_file")
  local license=$(jq -r '.license' "$meta_file")
  local attribution=$(jq -r '.attribution.text' "$meta_file")
  local attribution_url=$(jq -r '.attribution.url' "$meta_file")

  # Normalize color profile
  local normalized="$OUTPUT_DIR/${id}-normalized.jpg"
  convert "$input" -colorspace sRGB -strip "$normalized"

  # Generate responsive sizes
  for width in 640 1024 1920 2560; do
    local base="$OUTPUT_DIR/${id}-${width}"

    # WebP
    cwebp -q 80 -mt -sharp_yuv -resize $width 0 "$normalized" -o "${base}.webp"

    # AVIF
    avifenc --quality 50 --speed 6 "$normalized" "${base}.avif" 2>/dev/null || true

    # JPEG fallback
    cjpeg -quality 80 -optimize -progressive -outfile "${base}.jpg" "$normalized"
  done

  # Generate srcset entries
  local webp_srcset=""
  local avif_srcset=""
  local jpg_srcset=""
  for width in 640 1024 1920 2560; do
    webp_srcset+="/${id}-${width}.webp ${width}w, "
    avif_srcset+="/${id}-${width}.avif ${width}w, "
    jpg_srcset+="/${id}-${width}.jpg ${width}w, "
  done
  webp_srcset=${webp_srcset%, }
  avif_srcset=${avif_srcset%, }
  jpg_srcset=${jpg_srcset%, }

  # Update manifest
  jq --arg id "$id" \
     --arg webp "$webp_srcset" \
     --arg avif "$avif_srcset" \
     --arg jpg "$jpg_srcset" \
     --arg alt "$(jq -r '.evaluation.notes // ""' "$meta_file")" \
     '.images[$id] = {
       webp: $webp,
       avif: $avif,
       jpeg: $jpg,
       alt: $alt,
       license: "Unsplash License"
     }' "$MANIFEST" > "$MANIFEST.tmp" && mv "$MANIFEST.tmp" "$MANIFEST"

  # Clean up
  rm "$normalized"

  echo "✓ $id complete"
}

# Process all images with metadata
for meta in "$METADATA_DIR"/*.json; do
  id=$(basename "$meta" .json)
  input="$SOURCE_DIR/${id}.jpg"

  if [ -f "$input" ]; then
    process_image "$input"
  else
    # Try other extensions
    for ext in png webp avif; do
      input="$SOURCE_DIR/${id}.${ext}"
      if [ -f "$input" ]; then
        process_image "$input"
        break
      fi
    done
  fi
done

echo "Optimization complete. Manifest: $MANIFEST"
```

## Picture Element Generation

```blade
{{-- components/ui/optimized-image.blade.php --}}
@props([
    'id',           // Asset ID from manifest
    'alt',
    'sizes' => '(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw',
    'class' => '',
    'loading' => 'lazy',
    'priority' => false,
])

<?php
$manifest = json_decode(file_get_contents(public_path('assets/manifest.json')), true);
$asset = $manifest['images'][$id] ?? null;

if (!$asset) {
    throw new \Exception("Asset not found: $id");
}

$webpSrcset = $asset['webp'];
$avifSrcset = $asset['avif'];
$jpgSrcset = $asset['jpeg'];
$alt = $alt ?? $asset['alt'];
?>

<picture>
    <source type="image/avif" srcset="{{ $avifSrcset }}" sizes="{{ $sizes }}">
    <source type="image/webp" srcset="{{ $webpSrcset }}" sizes="{{ $sizes }}">
    <img
        src="{{ $jpgSrcset }}"  // Will use first entry as fallback
        srcset="{{ $jpgSrcset }}"
        sizes="{{ $sizes }}"
        alt="{{ $alt }}"
        class="{{ $class }}"
        loading="{{ $loading }}"
        {{ $priority ? 'fetchpriority="high"' : '' }}
        decoding="async"
    >
</picture>
```

## Manifest Structure

```json
{
  "version": "1.0",
  "generated": "2024-01-15T10:30:00Z",
  "images": {
    "hero-dashboard": {
      "webp": "/assets/optimized/hero-dashboard-640.webp 640w, /assets/optimized/hero-dashboard-1024.webp 1024w, /assets/optimized/hero-dashboard-1920.webp 1920w",
      "avif": "/assets/optimized/hero-dashboard-640.avif 640w, /assets/optimized/hero-dashboard-1024.avif 1024w, /assets/optimized/hero-dashboard-1920.avif 1920w",
      "jpeg": "/assets/optimized/hero-dashboard-640.jpg 640w, /assets/optimized/hero-dashboard-1024.jpg 1024w, /assets/optimized/hero-dashboard-1920.jpg 1920w",
      "alt": "Clean minimal desk setup with laptop and notebook",
      "license": "Unsplash License",
      "attribution": "Photo by John Doe on Unsplash",
      "attributionUrl": "https://unsplash.com/photos/abc123"
    }
  }
}
```

## Quality Assurance

### Automated Checks

```bash
# 1. File size limits
# Hero: < 500KB (WebP 1920)
# UI: < 100KB (WebP 1024)
# Icons: < 20KB (SVG)

# 2. Dimension verification
identify -format "%w x %h" assets/optimized/hero-dashboard-1920.webp
# 1920 x 1280

# 3. Format verification
file assets/optimized/hero-dashboard-1920.webp
# RIFF (little-endian) data, WebP image data

# 4. Color space
exiftool -ColorSpace assets/optimized/hero-dashboard-1920.webp
# ColorSpace: sRGB

# 5. Compression quality (visual)
# Compare SSIM with original
```

### Visual QA Integration

```javascript
// Visual QA checks optimized images
const imageChecks = [
  'No visible compression artifacts',
  'Correct dimensions per breakpoint',
  'Color fidelity maintained',
  'No upscaling artifacts',
  'Progressive JPEG loads correctly',
  'WebP/AVIF decode in all target browsers',
];
```

## Anti-Patterns

| Anti-Pattern        | Problem          | Fix                       |
| ------------------- | ---------------- | ------------------------- |
| Single format       | Browser gaps     | WebP + AVIF + JPEG        |
| Single size         | CLS, bandwidth   | Responsive srcset         |
| No optimization     | Slow LCP         | Quality 80 WebP/AVIF      |
| Keeping EXIF GPS    | Privacy leak     | Strip all metadata        |
| No color profile    | Color shift      | Normalize to sRGB         |
| Manual optimization | Inconsistent     | Automated pipeline        |
| No manifest         | Hard to use      | JSON manifest + component |
| Skipping AVIF       | Miss 30% savings | Add AVIF encoding         |
