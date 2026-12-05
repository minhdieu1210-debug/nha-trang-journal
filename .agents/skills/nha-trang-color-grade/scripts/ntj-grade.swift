#!/usr/bin/env swift
// ntj-grade.swift — Nha Trang Journal Editorial Color Grading CLI
// Native macOS CoreImage + 3D LUT engine (zero external dependencies)
// Aesthetic: Editorial Warm Linen & Coastal Film (matching hero-bay.jpg & chapter-*.jpg)

import Foundation
import CoreImage
import CoreGraphics
import ImageIO
import UniformTypeIdentifiers

// MARK: - CLI Options

enum Preset: String, CaseIterable {
    case editorial = "editorial"
    case dining    = "dining"
    case coastal   = "coastal"
    case heritage  = "heritage"
}

struct Options {
    var inputs: [String] = []
    var preset: Preset = .editorial
    var strength: Float = 0.85
    var grain: Float = 0.016
    var maxSize: Int = 1600
    var quality: Float = 0.84
    var backupRoot: String? = nil
    var projectRoot: String? = nil
    var outputDir: String? = nil
    var force: Bool = false
    var regrade: Bool = false
    var skipLogos: Bool = true
    var dryRun: Bool = false
    var verbose: Bool = false
}

func printUsage() {
    let usage = """
    ntj-grade — Nha Trang Journal Editorial Color Grading Tool

    USAGE:
      ntj-grade [options] <file-or-dir> [...]

    OPTIONS:
      --preset <name>       editorial (default) | dining | coastal | heritage
      --strength <0.0-1.0>  Grade intensity (default: 0.85)
      --grain <0.0-0.08>    35mm film grain amount (default: 0.016, 0 to disable)
      --max-size <px>       Max longest edge in pixels (default: 1600, 0 = keep original)
      --quality <0.5-1.0>   JPEG export quality (default: 0.84)
      --project-root <dir>  Project root for assets/_originals/ backup mapping
      --backup-dir <dir>    Explicit backup directory (default: <project-root>/assets/_originals)
      --output-dir <dir>    Write graded images to a separate folder instead of in-place
      --regrade             Re-grade already graded images (reads from _originals if available)
      --force               Grade even if detected as logo/graphic
      --no-skip-logos       Disable automatic logo/graphic skip
      --dry-run             Analyze images and report actions without modifying files
      --verbose             Print detailed color analysis metrics
      -h, --help            Show this help
    """
    print(usage)
}

func parseArgs() -> Options {
    var opts = Options()
    let args = Array(CommandLine.arguments.dropFirst())
    var i = 0
    while i < args.count {
        let arg = args[i]
        switch arg {
        case "-h", "--help":
            printUsage()
            exit(0)
        case "--preset":
            i += 1
            if i < args.count, let p = Preset(rawValue: args[i].lowercased()) {
                opts.preset = p
            } else {
                fputs("Error: invalid preset. Choose from: editorial, dining, coastal, heritage\n", stderr)
                exit(1)
            }
        case "--strength":
            i += 1
            if i < args.count, let v = Float(args[i]) { opts.strength = max(0, min(1, v)) }
        case "--grain":
            i += 1
            if i < args.count, let v = Float(args[i]) { opts.grain = max(0, min(0.08, v)) }
        case "--max-size":
            i += 1
            if i < args.count, let v = Int(args[i]) { opts.maxSize = max(0, v) }
        case "--quality":
            i += 1
            if i < args.count, let v = Float(args[i]) { opts.quality = max(0.5, min(1.0, v)) }
        case "--project-root":
            i += 1
            if i < args.count { opts.projectRoot = args[i] }
        case "--backup-dir":
            i += 1
            if i < args.count { opts.backupRoot = args[i] }
        case "--output-dir":
            i += 1
            if i < args.count { opts.outputDir = args[i] }
        case "--regrade":
            opts.regrade = true
        case "--force":
            opts.force = true
            opts.skipLogos = false
        case "--no-skip-logos":
            opts.skipLogos = false
        case "--dry-run":
            opts.dryRun = true
        case "--verbose":
            opts.verbose = true
        default:
            if arg.hasPrefix("-") {
                fputs("Unknown option: \(arg)\n", stderr)
                exit(1)
            }
            opts.inputs.append(arg)
        }
        i += 1
    }
    if opts.inputs.isEmpty {
        printUsage()
        exit(1)
    }
    return opts
}

// MARK: - Color Math Helpers

@inline(__always)
func clamp01(_ x: Float) -> Float {
    return max(0.0, min(1.0, x))
}

@inline(__always)
func lerp(_ a: Float, _ b: Float, _ t: Float) -> Float {
    return a + (b - a) * t
}

@inline(__always)
func smoothstep(_ edge0: Float, _ edge1: Float, _ x: Float) -> Float {
    let t = clamp01((x - edge0) / (edge1 - edge0))
    return t * t * (3.0 - 2.0 * t)
}

func rgbToHsl(_ r: Float, _ g: Float, _ b: Float) -> (h: Float, s: Float, l: Float) {
    let maxV = max(r, max(g, b))
    let minV = min(r, min(g, b))
    let l = (maxV + minV) * 0.5
    let d = maxV - minV
    if d < 1e-6 {
        return (0, 0, l)
    }
    let s = l > 0.5 ? d / (2.0 - maxV - minV) : d / (maxV + minV)
    var h: Float = 0
    if maxV == r {
        h = (g - b) / d + (g < b ? 6.0 : 0.0)
    } else if maxV == g {
        h = (b - r) / d + 2.0
    } else {
        h = (r - g) / d + 4.0
    }
    h *= 60.0 // degrees 0..360
    return (h, s, l)
}

func hslToRgb(_ hDeg: Float, _ s: Float, _ l: Float) -> (r: Float, g: Float, b: Float) {
    if s < 1e-6 { return (l, l, l) }
    var h = hDeg.truncatingRemainder(dividingBy: 360.0)
    if h < 0 { h += 360.0 }
    h /= 360.0
    let q = l < 0.5 ? l * (1.0 + s) : l + s - l * s
    let p = 2.0 * l - q
    func hue2rgb(_ tIn: Float) -> Float {
        var t = tIn
        if t < 0 { t += 1 }
        if t > 1 { t -= 1 }
        if t < 1.0 / 6.0 { return p + (q - p) * 6.0 * t }
        if t < 1.0 / 2.0 { return q }
        if t < 2.0 / 3.0 { return p + (q - p) * (2.0 / 3.0 - t) * 6.0 }
        return p
    }
    return (hue2rgb(h + 1.0 / 3.0), hue2rgb(h), hue2rgb(h - 1.0 / 3.0))
}

/// Shortest angular distance in degrees
func hueDistance(_ h: Float, _ target: Float) -> Float {
    var d = abs(h - target).truncatingRemainder(dividingBy: 360.0)
    if d > 180.0 { d = 360.0 - d }
    return d
}

/// Gaussian-like bell weight around a target hue
func hueWeight(_ h: Float, center: Float, width: Float) -> Float {
    let d = hueDistance(h, center)
    if d >= width { return 0 }
    let n = d / width
    return (1.0 - n * n) * (1.0 - n * n)
}

// MARK: - 3D LUT Generator (Nha Trang Journal — Warm Linen & Coastal Film)

struct PresetParams {
    let blackLift: Float
    let highlightCap: Float
    let contrastS: Float
    let linenWarmth: Float     // Warm linen tint in highlights (#F5EFE4)
    let shadowUmber: Float     // Warm espresso tint in shadows (#241C14)
    let greenDesat: Float      // Tame neon greens toward olive (#4E6145)
    let greenHueShift: Float   // Negative shifts green toward warm olive
    let blueDesat: Float       // Calm electric blue toward coastal slate (#1E525C)
    let blueHueShift: Float    // Negative shifts blue slightly toward coastal teal
    let redDesat: Float        // Gentle control of digital red/magenta
    let yellowDesat: Float     // Creamy yellow instead of acidic yellow
    let globalSat: Float       // Subtle filmic saturation multiplier
}

func paramsForPreset(_ preset: Preset) -> PresetParams {
    switch preset {
    case .editorial:
        return PresetParams(
            blackLift: 0.026,
            highlightCap: 0.974,
            contrastS: 0.16,
            linenWarmth: 1.0,
            shadowUmber: 1.0,
            greenDesat: 0.30,
            greenHueShift: -15.0,
            blueDesat: 0.16,
            blueHueShift: -9.0,
            redDesat: 0.08,
            yellowDesat: 0.12,
            globalSat: 0.92
        )
    case .dining:
        return PresetParams(
            blackLift: 0.024,
            highlightCap: 0.976,
            contrastS: 0.17,
            linenWarmth: 1.08,
            shadowUmber: 1.08,
            greenDesat: 0.28,
            greenHueShift: -14.0,
            blueDesat: 0.22,
            blueHueShift: -7.0,
            redDesat: 0.05,      // Keep grilled seafood / meat appetizing
            yellowDesat: 0.10,
            globalSat: 0.94
        )
    case .coastal:
        return PresetParams(
            blackLift: 0.020,
            highlightCap: 0.982,
            contrastS: 0.12,
            linenWarmth: 0.95,
            shadowUmber: 0.85,
            greenDesat: 0.18,
            greenHueShift: -10.0,
            blueDesat: 0.10,     // Preserve rich bay teal #1E525C
            blueHueShift: -11.0,
            redDesat: 0.08,
            yellowDesat: 0.10,
            globalSat: 0.95
        )
    case .heritage:
        return PresetParams(
            blackLift: 0.026,
            highlightCap: 0.975,
            contrastS: 0.17,
            linenWarmth: 1.10,
            shadowUmber: 1.12,
            greenDesat: 0.24,
            greenHueShift: -14.0,
            blueDesat: 0.16,
            blueHueShift: -8.0,
            redDesat: 0.05,      // Rich Cham brick / terracotta
            yellowDesat: 0.09,
            globalSat: 0.94
        )
    }
}

func buildNhaTrangLUT(size: Int = 32, preset: Preset, strength: Float) -> Data {
    let p = paramsForPreset(preset)
    var cube = [Float](repeating: 0, count: size * size * size * 4)
    var offset = 0

    for bIdx in 0..<size {
        let bIn = Float(bIdx) / Float(size - 1)
        for gIdx in 0..<size {
            let gIn = Float(gIdx) / Float(size - 1)
            for rIdx in 0..<size {
                let rIn = Float(rIdx) / Float(size - 1)

                // 1. Selective HSL shaping (Nha Trang editorial palette harmony)
                var (h, s, l) = rgbToHsl(rIn, gIn, bIn)

                let wGreen   = hueWeight(h, center: 118, width: 52)
                let wBlue    = hueWeight(h, center: 215, width: 48)
                let wCyan    = hueWeight(h, center: 185, width: 35)
                let wRed     = hueWeight(h, center: 358, width: 26)
                let wYellow  = hueWeight(h, center: 54, width: 26)
                let wMagenta = hueWeight(h, center: 310, width: 45)

                // Shift neon greens -> earthy olive (#4E6145)
                h += p.greenHueShift * wGreen
                s *= (1.0 - p.greenDesat * wGreen)
                l *= (1.0 - 0.04 * wGreen * s)

                // Shift electric blues -> bay teal-slate (#1E525C)
                h += p.blueHueShift * wBlue
                s *= (1.0 - p.blueDesat * wBlue - 0.08 * wCyan)

                // Tame harsh digital reds/magentas & warm slightly toward terracotta
                if wRed > 0 && h > 330 {
                    h += 4.0 * wRed // Pull cool magenta-red slightly warmer
                }
                s *= (1.0 - p.redDesat * wRed * smoothstep(0.35, 0.9, s))
                s *= (1.0 - p.yellowDesat * wYellow)
                s *= (1.0 - 0.22 * wMagenta)

                // Global subtle filmic saturation control
                s = clamp01(s * p.globalSat)

                var (r, g, b) = hslToRgb(h, s, l)

                // 2. Filmic S-curve (soft shoulder + lifted toe)
                func filmCurve(_ v: Float) -> Float {
                    // Gentle S-curve around 0.5
                    let sCurve = v + p.contrastS * sin(Float.pi * 2.0 * v) * (-0.28)
                    // Soft highlight roll-off above 0.78
                    let rolled: Float
                    if sCurve > 0.78 {
                        let t = (sCurve - 0.78) / 0.22
                        rolled = 0.78 + 0.22 * (1.0 - pow(1.0 - clamp01(t), 1.35)) * 0.94
                    } else {
                        rolled = sCurve
                    }
                    // Lift blacks & cap highlights
                    return clamp01(p.blackLift + rolled * (p.highlightCap - p.blackLift))
                }

                r = filmCurve(r)
                g = filmCurve(g)
                b = filmCurve(b)

                // 3. Split Toning — Warm Linen Highlights (#F5EFE4) & Deep Espresso Shadows (#241C14)
                let lum = 0.2126 * r + 0.7152 * g + 0.0722 * b
                let hiWeight = smoothstep(0.45, 0.95, lum)
                let shWeight = 1.0 - smoothstep(0.02, 0.42, lum)

                // Warm linen highlight tint (creamy linen paper tone #F5EFE4)
                r = clamp01(r + 0.026 * hiWeight * p.linenWarmth)
                g = clamp01(g + 0.011 * hiWeight * p.linenWarmth)
                b = clamp01(b - 0.036 * hiWeight * p.linenWarmth)

                // Warm espresso shadow grounding (#241C14)
                r = clamp01(r + 0.018 * shWeight * p.shadowUmber)
                g = clamp01(g + 0.007 * shWeight * p.shadowUmber)
                b = clamp01(b - 0.015 * shWeight * p.shadowUmber)

                // 4. Blend with original by strength
                cube[offset + 0] = clamp01(lerp(rIn, r, strength))
                cube[offset + 1] = clamp01(lerp(gIn, g, strength))
                cube[offset + 2] = clamp01(lerp(bIn, b, strength))
                cube[offset + 3] = 1.0
                offset += 4
            }
        }
    }

    return Data(bytes: cube, count: cube.count * MemoryLayout<Float>.size)
}

// MARK: - Image Analysis (Logo Detection + Adaptive WB + Exposure)

struct ImageMetrics {
    let meanLuma: Float
    let medianLuma: Float
    let p95Luma: Float
    let whiteFraction: Float
    let blackFraction: Float
    let meanR: Float
    let meanG: Float
    let meanB: Float
    let hasTransparency: Bool
    let isLikelyLogo: Bool
    let suggestedTempShift: Float   // Kelvin shift toward neutral-warm
    let suggestedTintShift: Float
    let suggestedEV: Float
}

func analyzeImage(_ ciImage: CIImage, context: CIContext, hasAlpha: Bool) -> ImageMetrics {
    // Downsample to ~128px wide for fast statistical analysis
    let extent = ciImage.extent
    let scale = min(1.0, 128.0 / max(extent.width, extent.height))
    let small = ciImage.transformed(by: CGAffineTransform(scaleX: scale, y: scale))
    let w = max(1, Int(small.extent.width))
    let h = max(1, Int(small.extent.height))

    var pixels = [UInt8](repeating: 0, count: w * h * 4)
    let colorSpace = CGColorSpace(name: CGColorSpace.sRGB)!
    context.render(
        small,
        toBitmap: &pixels,
        rowBytes: w * 4,
        bounds: small.extent,
        format: .RGBA8,
        colorSpace: colorSpace
    )

    let total = w * h
    var lumas = [Float]()
    lumas.reserveCapacity(total)
    var sumLuma: Float = 0
    var whiteCount = 0
    var blackCount = 0
    var transparentCount = 0
    var flatWhiteCount = 0

    // For true neutral white balance estimation: prefer near-neutral greys/whites (sat < 0.18)
    // so warm wood tables or blue skies don't bias the illuminant estimate.
    var strictR: Float = 0, strictG: Float = 0, strictB: Float = 0, strictN: Float = 0
    var wideR: Float = 0, wideG: Float = 0, wideB: Float = 0, wideN: Float = 0

    for i in 0..<total {
        let base = i * 4
        let r = Float(pixels[base]) / 255.0
        let g = Float(pixels[base + 1]) / 255.0
        let b = Float(pixels[base + 2]) / 255.0
        let a = Float(pixels[base + 3]) / 255.0

        if a < 0.95 { transparentCount += 1 }
        let luma = 0.2126 * r + 0.7152 * g + 0.0722 * b
        lumas.append(luma)
        sumLuma += luma

        if luma > 0.96 { whiteCount += 1 }
        if r > 0.97 && g > 0.97 && b > 0.97 { flatWhiteCount += 1 }
        if luma < 0.04 { blackCount += 1 }

        let maxC = max(r, max(g, b))
        let minC = min(r, min(g, b))
        let sat = maxC > 0.05 ? (maxC - minC) / maxC : 0
        if luma > 0.22 && luma < 0.93 && sat < 0.18 {
            strictR += r; strictG += g; strictB += b; strictN += 1
        }
        if luma > 0.18 && luma < 0.88 && sat < 0.35 {
            wideR += r; wideG += g; wideB += b; wideN += 1
        }
    }

    let useStrict = strictN > Float(total) * 0.025
    let wbSumR = useStrict ? strictR : wideR
    let wbSumG = useStrict ? strictG : wideG
    let wbSumB = useStrict ? strictB : wideB
    let wbCount = useStrict ? strictN : wideN

    lumas.sort()
    let meanLuma = sumLuma / Float(total)
    let medianLuma = lumas[total / 2]
    let p95Luma = lumas[min(total - 1, Int(Float(total) * 0.95))]
    let whiteFrac = Float(whiteCount) / Float(total)
    let flatWhiteFrac = Float(flatWhiteCount) / Float(total)
    let blackFrac = Float(blackCount) / Float(total)
    let transFrac = Float(transparentCount) / Float(total)

    let isLogo = (flatWhiteFrac > 0.52) || (transFrac > 0.15) || (blackFrac > 0.72 && whiteFrac > 0.05)

    let meanR = wbCount > 10 ? wbSumR / wbCount : 0.5
    let meanG = wbCount > 10 ? wbSumG / wbCount : 0.5
    let meanB = wbCount > 10 ? wbSumB / wbCount : 0.5

    // Adaptive White Balance:
    // On near-neutral pixels, target subtle warm editorial daylight (R - B ≈ +0.042).
    // Cool fluorescent/daylight photos (R - B <= 0) get warmed; overly warm tungsten shots
    // are gently normalized so they don't turn orange.
    let currentWarmth = meanR - meanB
    let targetWarmth: Float = 0.042
    let warmthDiff = targetWarmth - currentWarmth
    let rawTempShift = warmthDiff * 5500.0
    let clampedTempShift = max(-380.0, min(850.0, rawTempShift))

    // Gentle green-magenta tint correction (target G close to avg of R and B)
    let greenBias = meanG - (meanR + meanB) * 0.5
    let clampedTintShift = max(-12.0, min(12.0, -greenBias * 85.0))

    // Adaptive Exposure:
    // Target editorial median luma around 0.45, but respect intentionally moody/bright scenes
    var ev: Float = 0.0
    if medianLuma < 0.34 {
        ev = min(0.40, (0.38 - medianLuma) * 1.4)
    } else if medianLuma > 0.62 && p95Luma > 0.93 {
        ev = max(-0.35, (0.58 - medianLuma) * 1.1)
    }

    return ImageMetrics(
        meanLuma: meanLuma,
        medianLuma: medianLuma,
        p95Luma: p95Luma,
        whiteFraction: whiteFrac,
        blackFraction: blackFrac,
        meanR: meanR,
        meanG: meanG,
        meanB: meanB,
        hasTransparency: transFrac > 0.01 || hasAlpha,
        isLikelyLogo: isLogo,
        suggestedTempShift: clampedTempShift,
        suggestedTintShift: clampedTintShift,
        suggestedEV: ev
    )
}

// MARK: - CoreImage Grading Pipeline

func gradeImage(
    _ input: CIImage,
    metrics: ImageMetrics,
    lutData: Data,
    lutSize: Int,
    opts: Options,
    context: CIContext
) -> CIImage {
    var img = input

    // Step 1: Resize if larger than maxSize
    if opts.maxSize > 0 {
        let maxDim = max(img.extent.width, img.extent.height)
        if maxDim > CGFloat(opts.maxSize) {
            let scale = CGFloat(opts.maxSize) / maxDim
            if let lanczos = CIFilter(name: "CILanczosScaleTransform") {
                lanczos.setValue(img, forKey: kCIInputImageKey)
                lanczos.setValue(scale, forKey: kCIInputScaleKey)
                lanczos.setValue(1.0, forKey: kCIInputAspectRatioKey)
                if let out = lanczos.outputImage {
                    img = out
                }
            }
        }
    }

    // Step 2: Adaptive Exposure + Gentle Highlight Recovery
    if abs(metrics.suggestedEV) > 0.03 {
        if let exp = CIFilter(name: "CIExposureAdjust") {
            exp.setValue(img, forKey: kCIInputImageKey)
            exp.setValue(metrics.suggestedEV * opts.strength, forKey: kCIInputEVKey)
            if let out = exp.outputImage { img = out }
        }
    }

    // Soft highlight roll-off for harsh bright spots (phone HDR / noon sun)
    if metrics.p95Luma > 0.88 {
        if let hs = CIFilter(name: "CIHighlightShadowAdjust") {
            hs.setValue(img, forKey: kCIInputImageKey)
            hs.setValue(0.84, forKey: "inputHighlightAmount") // 1.0 = default, lower recovers highlights
            hs.setValue(0.06, forKey: "inputShadowAmount")    // Slight shadow detail lift
            if let out = hs.outputImage { img = out }
        }
    }

    // Step 3: Adaptive White Balance Normalization
    if let wb = CIFilter(name: "CITemperatureAndTint") {
        let neutralTemp = 6500.0 + Double(metrics.suggestedTempShift * opts.strength)
        let neutralTint = Double(metrics.suggestedTintShift * opts.strength)
        wb.setValue(img, forKey: kCIInputImageKey)
        wb.setValue(CIVector(x: CGFloat(neutralTemp), y: CGFloat(neutralTint)), forKey: "inputNeutral")
        wb.setValue(CIVector(x: 6500, y: 0), forKey: "inputTargetNeutral")
        if let out = wb.outputImage { img = out }
    }

    // Step 4: Nha Trang Journal 3D LUT (sRGB space)
    if let cubeFilter = CIFilter(name: "CIColorCubeWithColorSpace") {
        cubeFilter.setValue(img, forKey: kCIInputImageKey)
        cubeFilter.setValue(lutSize, forKey: "inputCubeDimension")
        cubeFilter.setValue(lutData, forKey: "inputCubeData")
        cubeFilter.setValue(CGColorSpace(name: CGColorSpace.sRGB)!, forKey: "inputColorSpace")
        if let out = cubeFilter.outputImage { img = out }
    }

    // Step 5: Subtle 35mm Organic Film Grain (monochromatic luminance grain)
    if opts.grain > 0.001 {
        let extent = img.extent
        if let noise = CIFilter(name: "CIRandomGenerator")?.outputImage {
            // Convert RGB noise to fine monochromatic grain
            let monoNoise = noise
                .applyingFilter("CIColorMatrix", parameters: [
                    "inputRVector": CIVector(x: 0.33, y: 0.33, z: 0.33, w: 0),
                    "inputGVector": CIVector(x: 0.33, y: 0.33, z: 0.33, w: 0),
                    "inputBVector": CIVector(x: 0.33, y: 0.33, z: 0.33, w: 0),
                    "inputAVector": CIVector(x: 0, y: 0, z: 0, w: CGFloat(opts.grain)),
                    "inputBiasVector": CIVector(x: 0, y: 0, z: 0, w: 0)
                ])
                .cropped(to: extent)

            if let blend = CIFilter(name: "CISoftLightBlendMode") {
                blend.setValue(monoNoise, forKey: kCIInputImageKey)
                blend.setValue(img, forKey: kCIInputBackgroundImageKey)
                if let out = blend.outputImage {
                    img = out.cropped(to: extent)
                }
            }
        }
    }

    return img
}

// MARK: - Metadata Marker (Idempotency)

let ntjMarkerPrefix = "NTJ-Graded:"

func isAlreadyGraded(url: URL) -> String? {
    guard let src = CGImageSourceCreateWithURL(url as CFURL, nil),
          let props = CGImageSourceCopyPropertiesAtIndex(src, 0, nil) as? [CFString: Any] else {
        return nil
    }
    if let exif = props[kCGImagePropertyExifDictionary] as? [CFString: Any],
       let comment = exif[kCGImagePropertyExifUserComment] as? String,
       comment.hasPrefix(ntjMarkerPrefix) {
        return comment
    }
    if let tiff = props[kCGImagePropertyTIFFDictionary] as? [CFString: Any],
       let software = tiff[kCGImagePropertyTIFFSoftware] as? String,
       software.hasPrefix(ntjMarkerPrefix) {
        return software
    }
    return nil
}

// MARK: - File Discovery & Processing

let supportedExts: Set<String> = ["jpg", "jpeg", "png", "heic", "webp", "tif", "tiff"]

func collectFiles(from inputs: [String]) -> [URL] {
    let fm = FileManager.default
    var result: [URL] = []

    for path in inputs {
        let url = URL(fileURLWithPath: path).standardizedFileURL
        var isDir: ObjCBool = false
        guard fm.fileExists(atPath: url.path, isDirectory: &isDir) else {
            fputs("Warning: path not found: \(path)\n", stderr)
            continue
        }
        if isDir.boolValue {
            if let enumerator = fm.enumerator(at: url, includingPropertiesForKeys: [.isRegularFileKey], options: [.skipsHiddenFiles]) {
                for case let fileURL as URL in enumerator {
                    // Never descend into _originals or _graded
                    if fileURL.path.contains("/_originals/") || fileURL.path.contains("/_graded/") {
                        continue
                    }
                    let ext = fileURL.pathExtension.lowercased()
                    if supportedExts.contains(ext) {
                        result.append(fileURL)
                    }
                }
            }
        } else {
            let ext = url.pathExtension.lowercased()
            if supportedExts.contains(ext) {
                result.append(url)
            }
        }
    }
    return result.sorted { $0.path < $1.path }
}

func resolveBackupURL(for fileURL: URL, opts: Options) -> URL? {
    if opts.outputDir != nil { return nil } // No backup needed when writing to separate outputDir

    // Determine project root / assets dir
    let path = fileURL.path
    if let explicitBackup = opts.backupRoot {
        let backupBase = URL(fileURLWithPath: explicitBackup).standardizedFileURL
        if let root = opts.projectRoot {
            let rel = path.replacingOccurrences(of: URL(fileURLWithPath: root).standardizedFileURL.path + "/", with: "")
            return backupBase.appendingPathComponent(rel)
        }
        return backupBase.appendingPathComponent(fileURL.lastPathComponent)
    }

    // Auto-detect "/assets/" in path -> place backups in "<prefix>/assets/_originals/<rel>"
    if let range = path.range(of: "/assets/") {
        let prefix = String(path[..<range.lowerBound])
        let relAfterAssets = String(path[range.upperBound...])
        return URL(fileURLWithPath: prefix)
            .appendingPathComponent("assets")
            .appendingPathComponent("_originals")
            .appendingPathComponent(relAfterAssets)
    }

    // Fallback: sibling _originals folder
    return fileURL.deletingLastPathComponent()
        .appendingPathComponent("_originals")
        .appendingPathComponent(fileURL.lastPathComponent)
}

func resolveOutputURL(for fileURL: URL, opts: Options) -> URL {
    if let outDir = opts.outputDir {
        let base = URL(fileURLWithPath: outDir).standardizedFileURL
        return base.appendingPathComponent(fileURL.lastPathComponent)
    }
    return fileURL
}

func writeGradedImage(
    _ ciImage: CIImage,
    to destURL: URL,
    preset: Preset,
    quality: Float,
    context: CIContext
) throws {
    let fm = FileManager.default
    try fm.createDirectory(at: destURL.deletingLastPathComponent(), withIntermediateDirectories: true)

    let ext = destURL.pathExtension.lowercased()
    let isPNG = (ext == "png")
    let uti: CFString = isPNG ? UTType.png.identifier as CFString : UTType.jpeg.identifier as CFString

    let colorSpace = CGColorSpace(name: CGColorSpace.sRGB)!
    guard let cgImage = context.createCGImage(ciImage, from: ciImage.extent, format: .RGBA8, colorSpace: colorSpace) else {
        throw NSError(domain: "ntj-grade", code: 2, userInfo: [NSLocalizedDescriptionKey: "Failed to render CGImage"])
    }

    guard let dest = CGImageDestinationCreateWithURL(destURL as CFURL, uti, 1, nil) else {
        throw NSError(domain: "ntj-grade", code: 3, userInfo: [NSLocalizedDescriptionKey: "Failed to create image destination"])
    }

    let marker = "\(ntjMarkerPrefix)v1:\(preset.rawValue)"
    var props: [CFString: Any] = [
        kCGImageDestinationLossyCompressionQuality: quality,
        kCGImagePropertyTIFFDictionary: [
            kCGImagePropertyTIFFSoftware: marker
        ],
        kCGImagePropertyExifDictionary: [
            kCGImagePropertyExifUserComment: marker
        ]
    ]
    if isPNG {
        props.removeValue(forKey: kCGImageDestinationLossyCompressionQuality)
    }

    CGImageDestinationAddImage(dest, cgImage, props as CFDictionary)
    if !CGImageDestinationFinalize(dest) {
        throw NSError(domain: "ntj-grade", code: 4, userInfo: [NSLocalizedDescriptionKey: "Failed to write output image"])
    }
}

// MARK: - Main

let opts = parseArgs()
let files = collectFiles(from: opts.inputs)

if files.isEmpty {
    print("No supported image files found.")
    exit(0)
}

let context = CIContext(options: [
    .workingColorSpace: CGColorSpace(name: CGColorSpace.extendedLinearSRGB)!,
    .outputColorSpace: CGColorSpace(name: CGColorSpace.sRGB)!
])

let lutSize = 32
let lutData = buildNhaTrangLUT(size: lutSize, preset: opts.preset, strength: opts.strength)

var gradedCount = 0
var skippedGradedCount = 0
var skippedLogoCount = 0
var errorCount = 0

let fm = FileManager.default

for fileURL in files {
    let name = fileURL.lastPathComponent
    let backupURL = resolveBackupURL(for: fileURL, opts: opts)
    let outputURL = resolveOutputURL(for: fileURL, opts: opts)

    // 1. Check if already graded
    if let marker = isAlreadyGraded(url: fileURL), !opts.regrade {
        print("[SKIP-GRADED]  \(name) (\(marker))")
        skippedGradedCount += 1
        continue
    }

    // 2. If regrading and backup exists, read from original backup to avoid double-grading!
    let sourceURL: URL
    if opts.regrade, let bURL = backupURL, fm.fileExists(atPath: bURL.path) {
        sourceURL = bURL
    } else {
        sourceURL = fileURL
    }

    // Load with EXIF orientation applied
    guard let ciInput = CIImage(contentsOf: sourceURL, options: [.applyOrientationProperty: true]) else {
        fputs("[ERROR]        \(name) — could not load image\n", stderr)
        errorCount += 1
        continue
    }

    let hasAlpha = (sourceURL.pathExtension.lowercased() == "png")
    let metrics = analyzeImage(ciInput, context: context, hasAlpha: hasAlpha)

    if opts.verbose {
        print(String(
            format: "  metrics %-24s | med=%.2f p95=%.2f white=%.0f%% tempShift=%+.0fK tint=%+.1f ev=%+.2f logo=%@",
            (name as NSString).utf8String!,
            metrics.medianLuma, metrics.p95Luma, metrics.whiteFraction * 100,
            metrics.suggestedTempShift, metrics.suggestedTintShift, metrics.suggestedEV,
            metrics.isLikelyLogo ? "YES" : "no"
        ))
    }

    // 3. Skip logos/graphics automatically
    if opts.skipLogos && metrics.isLikelyLogo {
        print("[SKIP-GRAPHIC] \(name) (detected logo/transparent/flat graphic; use --force to override)")
        skippedLogoCount += 1
        continue
    }

    if opts.dryRun {
        print(String(
            format: "[DRY-RUN]      %@ -> preset=%@ temp=%+.0fK ev=%+.2f",
            name, opts.preset.rawValue, metrics.suggestedTempShift * opts.strength, metrics.suggestedEV * opts.strength
        ))
        gradedCount += 1
        continue
    }

    do {
        // 4. Backup original before modifying in-place (only if backup doesn't already exist)
        if let bURL = backupURL, !fm.fileExists(atPath: bURL.path) {
            try fm.createDirectory(at: bURL.deletingLastPathComponent(), withIntermediateDirectories: true)
            try fm.copyItem(at: fileURL, to: bURL)
        }

        // 5. Grade & write
        let graded = gradeImage(ciInput, metrics: metrics, lutData: lutData, lutSize: lutSize, opts: opts, context: context)
        try writeGradedImage(graded, to: outputURL, preset: opts.preset, quality: opts.quality, context: context)

        print(String(
            format: "[GRADED]       %@ (preset=%@, temp=%+.0fK, ev=%+.2f)",
            name, opts.preset.rawValue, metrics.suggestedTempShift * opts.strength, metrics.suggestedEV * opts.strength
        ))
        gradedCount += 1
    } catch {
        fputs("[ERROR]        \(name) — \(error.localizedDescription)\n", stderr)
        errorCount += 1
    }
}

print("\nSummary: graded=\(gradedCount), skipped_already_graded=\(skippedGradedCount), skipped_graphic=\(skippedLogoCount), errors=\(errorCount)")
