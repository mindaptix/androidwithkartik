import Foundation
import Vision
import CoreImage
import ImageIO
import UniformTypeIdentifiers

// usage: swift cutout.swift <input> <output.png>
let args = CommandLine.arguments
guard args.count == 3 else { print("usage: cutout <in> <out.png>"); exit(1) }
let inURL = URL(fileURLWithPath: args[1])
let outURL = URL(fileURLWithPath: args[2])

guard let src = CGImageSourceCreateWithURL(inURL as CFURL, nil),
      let cg = CGImageSourceCreateImageAtIndex(src, 0, nil) else { print("cannot read"); exit(1) }

let props = CGImageSourceCopyPropertiesAtIndex(src, 0, nil) as? [CFString: Any]
let orientRaw = (props?[kCGImagePropertyOrientation] as? UInt32) ?? 1
let orientation = CGImagePropertyOrientation(rawValue: orientRaw) ?? .up

let request = VNGenerateForegroundInstanceMaskRequest()
let handler = VNImageRequestHandler(cgImage: cg, orientation: orientation, options: [:])
do {
    try handler.perform([request])
    guard let result = request.results?.first else { print("no foreground found"); exit(2) }
    let buffer = try result.generateMaskedImage(ofInstances: result.allInstances, from: handler, croppedToInstancesExtent: true)
    let ci = CIImage(cvPixelBuffer: buffer)
    let ctx = CIContext()
    guard let outCG = ctx.createCGImage(ci, from: ci.extent) else { print("render failed"); exit(3) }
    guard let dest = CGImageDestinationCreateWithURL(outURL as CFURL, UTType.png.identifier as CFString, 1, nil) else { exit(4) }
    CGImageDestinationAddImage(dest, outCG, nil)
    CGImageDestinationFinalize(dest)
    print("ok \(outCG.width)x\(outCG.height) instances=\(result.allInstances.count)")
} catch {
    print("error: \(error)"); exit(5)
}
