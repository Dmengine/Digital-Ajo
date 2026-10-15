// Generates the app icon set from the ContriPay logo mark (same geometry as LogoMark):
// indigo rounded square, dashed white circle, marigold dot. 32-unit design grid.
// Run from mobile/:  swift scripts/make_icons.swift
import AppKit

func hex(_ h: String) -> NSColor {
    var v: UInt64 = 0
    Scanner(string: h).scanHexInt64(&v)
    return NSColor(red: CGFloat((v >> 16) & 0xFF) / 255, green: CGFloat((v >> 8) & 0xFF) / 255, blue: CGFloat(v & 0xFF) / 255, alpha: 1)
}

let indigo = hex("1E2A6E")
let gold = hex("F2B33D")

/// Draws the mark's circle + dot. `unit` = pixels per design unit, `origin` = top-left of the 32x32 grid.
func drawMark(unit u: CGFloat, origin o: CGPoint, canvas: CGFloat, background: Bool, cornerUnits: CGFloat = 10) {
    // AppKit is y-up; the design grid is y-down.
    func pt(_ x: CGFloat, _ y: CGFloat) -> CGPoint { CGPoint(x: o.x + x * u, y: canvas - (o.y + y * u)) }
    if background {
        let r = NSRect(x: o.x, y: canvas - (o.y + 32 * u), width: 32 * u, height: 32 * u)
        indigo.setFill()
        NSBezierPath(roundedRect: r, xRadius: cornerUnits * u, yRadius: cornerUnits * u).fill()
    }
    let c = pt(16, 16)
    let ring = NSBezierPath(ovalIn: NSRect(x: c.x - 8.5 * u, y: c.y - 8.5 * u, width: 17 * u, height: 17 * u))
    ring.lineWidth = 2.2 * u
    ring.lineCapStyle = .round
    var dash: [CGFloat] = [4.2 * u, 2.4 * u]
    ring.setLineDash(&dash, count: 2, phase: 0)
    NSColor.white.setStroke()
    ring.stroke()
    let d = pt(16, 7.5)
    gold.setFill()
    NSBezierPath(ovalIn: NSRect(x: d.x - 3.2 * u, y: d.y - 3.2 * u, width: 6.4 * u, height: 6.4 * u)).fill()
}

func render(_ px: CGFloat, _ draw: (CGFloat) -> Void) -> Data {
    let rep = NSBitmapImageRep(bitmapDataPlanes: nil, pixelsWide: Int(px), pixelsHigh: Int(px), bitsPerSample: 8, samplesPerPixel: 4,
                               hasAlpha: true, isPlanar: false, colorSpaceName: .deviceRGB, bytesPerRow: 0, bitsPerPixel: 0)!
    NSGraphicsContext.saveGraphicsState()
    NSGraphicsContext.current = NSGraphicsContext(bitmapImageRep: rep)
    draw(px)
    NSGraphicsContext.restoreGraphicsState()
    return rep.representation(using: .png, properties: [:])!
}

func write(_ data: Data, _ path: String) { try! data.write(to: URL(fileURLWithPath: path)); print("wrote \(path)") }

// iOS / store icon: full-bleed indigo square (the OS applies its own corner mask).
write(render(1024) { s in
    indigo.setFill(); NSRect(x: 0, y: 0, width: s, height: s).fill()
    let u = s / 32 * 0.86
    drawMark(unit: u, origin: CGPoint(x: (s - 32 * u) / 2, y: (s - 32 * u) / 2), canvas: s, background: false)
}, "assets/icon.png")

// Android adaptive foreground: transparent, mark inside the 66% safe zone (background colour in app.json).
write(render(1024) { s in
    let u = s * 0.62 / 32
    drawMark(unit: u, origin: CGPoint(x: (s - 32 * u) / 2, y: (s - 32 * u) / 2), canvas: s, background: false)
}, "assets/adaptive-icon.png")

// Splash: the full rounded-square mark on transparent.
write(render(512) { s in
    drawMark(unit: s / 32, origin: .zero, canvas: s, background: true)
}, "assets/splash-icon.png")

// Web favicon for Expo web.
write(render(48) { s in
    drawMark(unit: s / 32, origin: .zero, canvas: s, background: true)
}, "assets/favicon.png")
